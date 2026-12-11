// One continuous, responsive stroke. CSS reveals it from the midpoint.
export default function HeaderArc() {
  return (
    <svg
      className="cards-header-arc"
      viewBox="0 0 1000 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M0 13 Q500 -7 1000 13" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
