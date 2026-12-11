'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * A field of grass drawn in ASCII strokes that sway with the wind.
 *
 * Each character cell reads a wind angle and rotates its glyph to follow
 * the blade, so up close it is text and from afar it reads as moving grass.
 * Written from scratch on raw WebGL (no three.js) so the homepage pays a few
 * kilobytes instead of a 3D runtime. Idea after yusen-dev/living-ascii (MIT).
 *
 * variant "field": a dim full-page background, darkened behind the copy.
 * variant "strip": a thin band of grass along the bottom edge, like a horizon.
 */
export type AsciiGrassVariant = 'field' | 'strip'

const GLYPHS = ['.', ',', "'", ':', 'i', '!', 'l', '|']
const GLYPH_PX = 48

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`

const FRAG = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uCell;
uniform float uMode;      // 0 field, 1 strip
uniform float uStripH;    // strip height in px
uniform sampler2D uAtlas;
const float GLYPHS = ${GLYPHS.length}.0;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

void main() {
  vec2 px = gl_FragCoord.xy;              // origin bottom-left
  vec2 cell = floor(px / uCell);
  vec2 local = fract(px / uCell) - 0.5;
  vec2 c = (cell + 0.5) * uCell;          // cell centre in px

  // Wind: a slow travelling wave plus gusts that roll across the field.
  float gust = noise(vec2(c.x * 0.0022 - uTime * 0.18, uTime * 0.05));
  float wave = sin(c.x * 0.006 - uTime * 0.9 + gust * 3.0);
  float wind = (wave * 0.45 + (gust - 0.5) * 1.1);

  float lum;
  float bend;
  if (uMode < 0.5) {
    // Field: tall streaks of grass, sheared sideways by the wind with height.
    float h = c.y / uRes.y;
    float sx = c.x + wind * 60.0 * (0.4 + h);
    float blades = noise(vec2(sx * 0.045, c.y * 0.006));
    float clumps = noise(vec2(sx * 0.008, c.y * 0.002 + 3.0));
    lum = smoothstep(0.12, 0.9, blades * 0.6 + clumps * 0.55);
    lum *= 0.55 + 0.45 * (1.0 - h);       // denser toward the ground
    bend = wind * (0.35 + 0.5 * h);
    // Keep the copy readable: quiet ellipse in the middle of the screen.
    vec2 q = (c - uRes * vec2(0.5, 0.5)) / (uRes * vec2(0.42, 0.34));
    lum *= mix(0.25, 1.0, smoothstep(0.55, 1.25, length(q)));
  } else {
    // Strip: discrete blades rising from the bottom edge.
    float col = cell.x;
    float bladeH = uStripH * (0.35 + 0.65 * noise(vec2(col * 0.35, 1.7)))
                 * (0.75 + 0.25 * noise(vec2(col * 0.05, 9.0)));
    float y = c.y;
    float t = clamp(y / max(bladeH, 1.0), 0.0, 1.0);
    float inside = 1.0 - smoothstep(bladeH - uCell * 0.5, bladeH + uCell * 0.5, y);
    lum = inside * (0.55 + 0.45 * noise(vec2(col * 0.8, y * 0.05)));
    lum *= 0.45 + 0.55 * (1.0 - t * t);
    bend = wind * (0.2 + 1.2 * t * t);
  }

  // Pick a glyph by brightness, then rotate it to follow the blade.
  float g = clamp(floor(lum * GLYPHS), 0.0, GLYPHS - 1.0);
  float a = -bend;
  mat2 r = mat2(cos(a), -sin(a), sin(a), cos(a));
  vec2 uv = r * local + 0.5;
  float ink = 0.0;
  if (uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0) {
    ink = texture2D(uAtlas, vec2((g + uv.x) / GLYPHS, 1.0 - uv.y)).a;
  }
  float alpha = ink * smoothstep(0.04, 0.2, lum) * (0.35 + 0.65 * lum);

  // Sage from the cards palette, a touch lighter at the tips.
  vec3 sage = mix(vec3(0.42, 0.52, 0.36), vec3(0.64, 0.74, 0.56), lum);
  gl_FragColor = vec4(sage * alpha, alpha);
}
`

function buildAtlas(): HTMLCanvasElement {
  const canvas = document.createElement('canvas')
  canvas.width = GLYPH_PX * GLYPHS.length
  canvas.height = GLYPH_PX
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `500 ${Math.round(GLYPH_PX * 0.78)}px ui-monospace, SFMono-Regular, Menlo, monospace`
  GLYPHS.forEach((glyph, i) => {
    ctx.fillText(glyph, i * GLYPH_PX + GLYPH_PX / 2, GLYPH_PX / 2 + 2)
  })
  return canvas
}

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.warn('[AsciiGrass]', gl.getShaderInfoLog(shader))
    return null
  }
  return shader
}

export default function AsciiGrass({ variant = 'field' }: { variant?: AsciiGrassVariant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true })
    if (!gl) return

    const vs = compile(gl, gl.VERTEX_SHADER, VERT)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG)
    if (!vs || !fs) return
    const program = gl.createProgram()!
    gl.attachShader(program, vs)
    gl.attachShader(program, fs)
    gl.linkProgram(program)
    gl.useProgram(program)

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const aPos = gl.getAttribLocation(program, 'aPos')
    gl.enableVertexAttribArray(aPos)
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)

    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, buildAtlas())
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    const u = (name: string) => gl.getUniformLocation(program, name)
    const uRes = u('uRes')
    const uTime = u('uTime')
    const uCell = u('uCell')
    const uMode = u('uMode')
    const uStripH = u('uStripH')
    gl.uniform1i(u('uAtlas'), 0)
    gl.uniform1f(uMode, variant === 'strip' ? 1 : 0)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Phones get fewer pixels and a lower frame rate.
    const small = window.matchMedia('(max-width: 640px)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2)
    const frameMs = small ? 1000 / 24 : 1000 / 30

    const resize = () => {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uCell, (small ? 10 : 12) * dpr)
      gl.uniform1f(uStripH, canvas.height * 0.92)
    }

    let raf = 0
    let last = -Infinity
    const start = performance.now()
    const draw = (now: number) => {
      gl.uniform1f(uTime, (now - start) / 1000 + 12)
      gl.clearColor(0, 0, 0, 0)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (now - last < frameMs) return
      last = now
      draw(now)
    }
    const run = () => {
      cancelAnimationFrame(raf)
      if (reduceMotion.matches) {
        draw(start) // one still frame
      } else {
        raf = requestAnimationFrame(loop)
      }
    }

    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (reduceMotion.matches) draw(start)
    })
    ro.observe(canvas)
    reduceMotion.addEventListener('change', run)

    // Start after the page settles so the grass never competes with first paint.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200))
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout
    const idleId = idle(() => {
      run()
      setReady(true)
    })

    return () => {
      cancelIdle(idleId as number)
      cancelAnimationFrame(raf)
      ro.disconnect()
      reduceMotion.removeEventListener('change', run)
      gl.deleteProgram(program)
      gl.deleteTexture(tex)
      gl.deleteBuffer(buf)
    }
  }, [variant])

  return (
    <canvas
      ref={canvasRef}
      className={`cards-grass cards-grass--${variant}`}
      data-ready={ready ? 'true' : 'false'}
      aria-hidden="true"
    />
  )
}
