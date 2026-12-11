// Thin HUD-style arc under the homepage header: a very shallow bow with short
// end caps and a small centre notch. Drawn in a 1000x16 box that stretches to
// the page width; strokes stay hairline via non-scaling-stroke.

const W = 1000
const EDGE_Y = 12
const CTRL_Y = 4
const APEX_Y = (EDGE_Y + CTRL_Y) / 2
const ARC_PATH = `M0 ${EDGE_Y} Q${W / 2} ${CTRL_Y} ${W} ${EDGE_Y}`

export default function HeaderArc() {
  return (
    <svg
      className="cards-header-arc"
      viewBox={`0 0 ${W} 16`}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path className="cards-header-arc-glow" d={ARC_PATH} pathLength={1} />
      <path className="cards-header-arc-line" d={ARC_PATH} pathLength={1} />
      <g className="cards-header-arc-ticks">
        <line x1={0.5} y1={EDGE_Y - 2.5} x2={0.5} y2={EDGE_Y + 2.5} />
        <line x1={W - 0.5} y1={EDGE_Y - 2.5} x2={W - 0.5} y2={EDGE_Y + 2.5} />
      </g>
      <line
        className="cards-header-arc-notch"
        x1={W / 2}
        y1={APEX_Y + 1.5}
        x2={W / 2}
        y2={APEX_Y + 5.5}
      />
    </svg>
  )
}
