/**
 * SVG-only dependency “graph” with circular service nodes and a dashed critical path overlay.
 */
export function DependencyGraphSvg() {
  return (
    <svg
      viewBox="0 0 520 240"
      className="mx-auto h-auto w-full max-w-[520px]"
      role="img"
      aria-label="Dependency graph with critical path from Auth to Frontend"
    >
      <defs>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="0.5" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Edges (standard) */}
      <g stroke="#9a9388" strokeWidth="1.25" fill="none" opacity="0.9">
        <line x1="86" y1="86" x2="168" y2="86" />
        <line x1="168" y1="86" x2="252" y2="132" />
        <line x1="252" y1="132" x2="352" y2="86" />
        <line x1="86" y1="86" x2="132" y2="178" />
        <line x1="252" y1="132" x2="196" y2="188" />
        <line x1="352" y1="86" x2="312" y2="188" />
        <line x1="132" y1="178" x2="252" y2="132" />
      </g>

      {/* Critical path overlay */}
      <polyline
        points="86,86 168,86 252,132 352,86"
        fill="none"
        stroke="#8b3a2b"
        strokeWidth="3.5"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.95"
      />

      {/* Nodes */}
      <Node cx={86} cy={86} r={26} stroke="#8b3a2b" fill="#efe8dc" label="Auth" />
      <Node cx={168} cy={86} r={26} stroke="#2d6073" fill="#e4edf1" label="Users" />
      <Node cx={252} cy={132} r={28} stroke="#8b3a2b" fill="#efe8dc" label="Gateway" />
      <Node cx={352} cy={86} r={28} stroke="#c69320" fill="#f3ead4" label="Frontend" />
      <Node cx={132} cy={178} r={26} stroke="#5f6b50" fill="#e6ebe0" label="Billing" />
      <Node cx={312} cy={188} r={26} stroke="#7a756c" fill="#e8e6e1" label="Notify" />
    </svg>
  );
}

type NodeProps = {
  cx: number;
  cy: number;
  r: number;
  stroke: string;
  fill: string;
  label: string;
};

function Node({ cx, cy, r, stroke, fill, label }: NodeProps) {
  return (
    <g filter="url(#soft)">
      <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth="1.5" />
      <text
        x={cx}
        y={cy}
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-eng-text"
        style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif', fontSize: '11px', fontWeight: 600 }}
      >
        {label}
      </text>
    </g>
  );
}
