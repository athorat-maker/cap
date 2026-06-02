/**
 * Lightweight SVG trend placeholder — polyline + subtle area fill (no chart libs).
 */
export function SprintRiskTrend() {
  return (
    <svg
      viewBox="0 0 640 160"
      className="h-36 w-full max-h-40 text-eng-accent sm:h-40"
      role="img"
      aria-label="Sprint risk score trend (placeholder chart)"
    >
      <defs>
        <linearGradient id="riskFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b3a2b" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#8b3a2b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect
        x="1"
        y="1"
        width="638"
        height="158"
        rx="12"
        fill="#ffffff"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
        className="text-eng-border"
      />
      {/* Area under curve */}
      <path
        fill="url(#riskFill)"
        d="M 32 120 L 120 96 L 208 104 L 296 72 L 384 88 L 472 52 L 560 64 L 608 40 L 608 140 L 32 140 Z"
      />
      {/* Trend line */}
      <polyline
        fill="none"
        stroke="#8b3a2b"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        points="32,120 120,96 208,104 296,72 384,88 472,52 560,64 608,40"
      />
    </svg>
  );
}
