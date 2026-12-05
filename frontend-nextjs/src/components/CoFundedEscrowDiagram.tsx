import React from 'react';

// Public diagram of the planned co-funded escrow (PerShare V2 + JoobEscrow V5, audited before launch).
const W = 152, H = 62, ROW = 126;
const C1 = 100, C2 = 290, C3 = 480, C4 = 670;
const EDGE = '#5F7168', ACCENT = '#A3E635', GOOD = '#22C55E', INK = '#F4F7F5', QUIET = '#9AA8A0';

function Box({ cx, title, sub, color }: { cx: number; title: string; sub: string; color?: string }) {
  return (
    <g>
      <rect
        x={cx - W / 2}
        y={ROW - H / 2}
        width={W}
        height={H}
        rx="10"
        fill={color ? color : '#0D1512'}
        fillOpacity={color ? 0.14 : 1}
        stroke={color || EDGE}
        strokeWidth={color ? 2 : 1.25}
      />
      <text x={cx} y={ROW - 4} textAnchor="middle" fontSize="13" fontWeight="700" fill={INK}>
        {title}
      </text>
      <text x={cx} y={ROW + 14} textAnchor="middle" fontSize="11.5" fill={color ? '#ECFCCB' : QUIET}>
        {sub}
      </text>
    </g>
  );
}

export function CoFundedEscrowDiagram() {
  return (
    <svg
      viewBox="0 0 760 250"
      role="img"
      aria-label="Planned co-funded escrow: sponsors pool funds via PerShare into JoobEscrow and pay only on delivery"
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        <marker id="cofund-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" fill={EDGE} />
        </marker>
      </defs>
      <text x="24" y="30" fontSize="15" fontWeight="700" fill={INK}>
        Sponsors co-fund one deal and pay only on delivery
      </text>
      <text x="24" y="52" fontSize="12" fill="#FACC15">
        Planned: PerShare V2 + JoobEscrow V5, audited before launch
      </text>
      <g fill="none" stroke={EDGE} strokeWidth="1.4">
        <path d={`M${C1 + W / 2} ${ROW}H${C2 - W / 2 - 3}`} markerEnd="url(#cofund-arrow)" />
        <path d={`M${C2 + W / 2} ${ROW}H${C3 - W / 2 - 3}`} markerEnd="url(#cofund-arrow)" />
        <path d={`M${C3 + W / 2} ${ROW}H${C4 - W / 2 - 3}`} markerEnd="url(#cofund-arrow)" />
        <path d={`M${C3} ${ROW + H / 2}V214H${C1}V${ROW + H / 2 + 3}`} strokeDasharray="5 4" markerEnd="url(#cofund-arrow)" />
      </g>
      <Box cx={C1} title="Sponsors" sub="fund together" />
      <Box cx={C2} title="PerShare V2" sub="collects and votes" color={ACCENT} />
      <Box cx={C3} title="JoobEscrow V5" sub="locks the funds" />
      <Box cx={C4} title="Provider" sub="paid on delivery" color={GOOD} />
      <text x={(C1 + C3) / 2} y="204" textAnchor="middle" fontSize="11.5" fill={QUIET}>
        cancelled or disputed: refunded pro-rata, same currency
      </text>
    </svg>
  );
}
