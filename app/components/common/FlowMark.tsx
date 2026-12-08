export default function FlowMark({ large = false }: { large?: boolean }) {
  return (
    <svg className={large ? "flow-mark flow-mark-large" : "flow-mark"} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <g className="flow-mark-geometry" stroke="currentColor" strokeWidth="2.7" strokeLinejoin="round">
        <path d="M50 11 83 30v40L50 89 17 70V30L50 11Z" />
        <path d="M50 11v27M83 30 60 44M83 70 60 56M50 89V62M17 70l23-14M17 30l23 14" />
        <path d="m50 36 13 8v13l-13 8-13-8V44l13-8Z" />
      </g>
      <circle cx="50" cy="50" r="6" className="flow-mark-pulse" fill="#9ce8da" />
      <g fill="#c7d7ff"><circle cx="50" cy="11" r="3"/><circle cx="83" cy="70" r="3"/><circle cx="17" cy="70" r="3"/></g>
    </svg>
  );
}
