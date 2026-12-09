/** Four ornamental corner brackets for framed panels. Decorative; the parent must be position: relative. */
const Bracket = ({ className, transform }) => (
  <svg aria-hidden="true" focusable="false" className={`corner ${className}`} viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
    <g transform={transform}>
      <path d="M2 20V9C2 5 5 2 9 2h11" />
      <path d="M6 20V11C6 8.5 8.5 6 11 6h9" opacity="0.55" />
      <circle cx="12.5" cy="12.5" r="1.1" fill="currentColor" stroke="none" />
    </g>
  </svg>
);

const Corners = () => (
  <>
    <Bracket className="left-1.5 top-1.5" transform="" />
    <Bracket className="right-1.5 top-1.5" transform="translate(22 0) scale(-1 1)" />
    <Bracket className="bottom-1.5 left-1.5" transform="translate(0 22) scale(1 -1)" />
    <Bracket className="bottom-1.5 right-1.5" transform="translate(22 22) scale(-1 -1)" />
  </>
);

export default Corners;
