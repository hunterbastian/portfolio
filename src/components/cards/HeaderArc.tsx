// Thin HUD-style arc under the homepage header: a shallow bow with end caps,
// fading tick marks and a small centre notch. Drawn in a 1000x24 box that
// stretches to the page width; strokes stay hairline via non-scaling-stroke.

const W = 1000
const EDGE_Y = 19
const CTRL_Y = -5

function pointAt(t: number) {
  const u = 1 - t
  return {
    x: W * t,
    y: u * u * EDGE_Y + 2 * t * u * CTRL_Y + t * t * EDGE_Y,
  }
}

const TICKS = [0.1, 0.2, 0.3, 0.4, 0.6, 0.7, 0.8, 0.9].map((t) => {
  const p = pointAt(t)
  return { ...p, opacity: 0.25 + 0.5 * (1 - Math.abs(t - 0.5) * 2) }
})

const APEX = pointAt(0.5)
const ARC_PATH = `M0 ${EDGE_Y} Q${W / 2} ${CTRL_Y} ${W} ${EDGE_Y}`

export default function HeaderArc() {
  return (
    <svg
      className="cards-header-arc"
      viewBox={`0 0 ${W} 24`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="cards-header-arc-glow" d={ARC_PATH} pathLength={1} />
      <path className="cards-header-arc-line" d={ARC_PATH} pathLength={1} />
      <g className="cards-header-arc-ticks">
        {TICKS.map((tick) => (
          <line
            key={tick.x}
            x1={tick.x}
            y1={tick.y + 2}
            x2={tick.x}
            y2={tick.y + 5}
            style={{ opacity: tick.opacity }}
          />
        ))}
        <line x1={0.5} y1={EDGE_Y - 4} x2={0.5} y2={EDGE_Y + 4} />
        <line x1={W - 0.5} y1={EDGE_Y - 4} x2={W - 0.5} y2={EDGE_Y + 4} />
      </g>
      <line
        className="cards-header-arc-notch"
        x1={APEX.x}
        y1={APEX.y + 2}
        x2={APEX.x}
        y2={APEX.y + 9}
      />
    </svg>
  )
}
