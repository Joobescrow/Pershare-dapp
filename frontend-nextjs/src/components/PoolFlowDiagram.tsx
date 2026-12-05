import React from 'react';

export function PoolFlowDiagram() {
  return (
    <div className="ps-grid-2" style={{ marginTop: '36px' }}>
      {/* N-to-1 Flow: Group to One Destination */}
      <div className="ps-card-static" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <span className="ps-tag ps-tag-green">N-to-1 Flow</span>
          <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600 }}>Collective payment</span>
        </div>
        <h3 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>Group to one destination</h3>
        <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0, lineHeight: 1.6 }}>
          Up to 50 members deposit USDT into one contract. Funds move to the destination only after the group reaches consensus; otherwise every member claims a full refund.
        </p>

        <div style={{ background: '#05080A', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 10px' }}>
          <svg
            viewBox="0 0 460 190"
            role="img"
            aria-label="N-to-1 flow diagram: up to 50 members pool USDT into the PerShare contract, which releases to one destination upon group validation or refunds automatically"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          >
            <defs>
              <marker id="n1-arrow-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0L10 5L0 10z" fill="#22C55E" />
              </marker>
              <marker id="n1-arrow-muted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0L10 5L0 10z" fill="#6F8077" />
              </marker>
            </defs>

            {/* Left: N Members */}
            {[
              { y: 26, label: 'Member 1' },
              { y: 74, label: 'Member 2' },
              { y: 122, label: 'Member N (up to 50)' },
            ].map((m) => (
              <g key={m.label}>
                <rect x="10" y={m.y} width="128" height="34" rx="8" fill="#0D1512" stroke="#2A3B32" strokeWidth="1.2" />
                <text x="74" y={m.y + 21} textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#F4F7F5">
                  {m.label}
                </text>
                <path d={`M138 ${m.y + 17} L174 91`} stroke="#22C55E" strokeWidth="1.4" fill="none" markerEnd="url(#n1-arrow-green)" />
              </g>
            ))}

            {/* Center: PerShare Contract */}
            <rect x="178" y="48" width="126" height="86" rx="12" fill="rgba(34,197,94,0.12)" stroke="#22C55E" strokeWidth="1.8" />
            <text x="241" y="79" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F4F7F5">
              PerShare Pool
            </text>
            <text x="241" y="98" textAnchor="middle" fontSize="11" fill="#BEF264">
              USDT locked
            </text>
            <text x="241" y="114" textAnchor="middle" fontSize="10.5" fill="#9AA8A0">
              Group validates
            </text>

            {/* Right: 1 Destination */}
            <path d="M304 91 L338 91" stroke="#A3E635" strokeWidth="1.8" fill="none" markerEnd="url(#n1-arrow-green)" />
            <rect x="342" y="56" width="108" height="70" rx="12" fill="#0D1512" stroke="#A3E635" strokeWidth="1.6" />
            <text x="396" y="86" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#F4F7F5">
              1 Destination
            </text>
            <text x="396" y="104" textAnchor="middle" fontSize="10.5" fill="#9AA8A0">
              Vendor / Presale
            </text>

            {/* Bottom Refund Path */}
            <path d="M241 134 V170 H74 V158" stroke="#6F8077" strokeWidth="1.3" strokeDasharray="4 4" fill="none" markerEnd="url(#n1-arrow-muted)" />
            <text x="158" y="182" textAnchor="middle" fontSize="10.5" fill="#9AA8A0">
              No consensus or deadline passed: 100% auto-refund
            </text>
          </svg>
        </div>
      </div>

      {/* N-to-N Flow: Pro-rata Redistribution */}
      <div className="ps-card-static" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
          <span className="ps-tag ps-tag-green">N-to-N Flow</span>
          <span style={{ fontSize: '12px', color: 'var(--muted)', fontWeight: 600 }}>Pro-rata redistribution</span>
        </div>
        <h3 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>Automatic pro-rata token split</h3>
        <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0, lineHeight: 1.6 }}>
          When a goal returns tokens to the contract, every contributor pulls their exact share directly based on their original deposit, including across multiple vesting tranches.
        </p>

        <div style={{ background: '#05080A', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px 10px' }}>
          <svg
            viewBox="0 0 460 190"
            role="img"
            aria-label="N-to-N flow diagram: returned tokens enter the PerShare contract and are split pro-rata so each member claims their exact share"
            style={{ width: '100%', height: 'auto', display: 'block' }}
          >
            <defs>
              <marker id="nn-arrow-lime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0 0L10 5L0 10z" fill="#A3E635" />
              </marker>
            </defs>

            {/* Left: Returned Tokens */}
            <rect x="10" y="56" width="114" height="70" rx="12" fill="#0D1512" stroke="#22C55E" strokeWidth="1.5" />
            <text x="67" y="85" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F4F7F5">
              Returned
            </text>
            <text x="67" y="102" textAnchor="middle" fontSize="12" fontWeight="700" fill="#BEF264">
              Tokens
            </text>
            <path d="M124 91 L156 91" stroke="#A3E635" strokeWidth="1.8" fill="none" markerEnd="url(#nn-arrow-lime)" />

            {/* Center: Pro-rata Contract */}
            <rect x="160" y="48" width="130" height="86" rx="12" fill="rgba(163,230,53,0.1)" stroke="#A3E635" strokeWidth="1.8" />
            <text x="225" y="78" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F4F7F5">
              Pro-Rata Math
            </text>
            <text x="225" y="97" textAnchor="middle" fontSize="10.5" fill="#ECFCCB">
              total * deposit / pool
            </text>
            <text x="225" y="114" textAnchor="middle" fontSize="10.5" fill="#9AA8A0">
              Pull claim per member
            </text>

            {/* Right: N Members Receive */}
            {[
              { y: 26, label: 'Member 1: 50% share' },
              { y: 74, label: 'Member 2: 30% share' },
              { y: 122, label: 'Member N: 20% share' },
            ].map((m) => (
              <g key={m.label}>
                <path d={`M290 91 L322 ${m.y + 17}`} stroke="#A3E635" strokeWidth="1.4" fill="none" markerEnd="url(#nn-arrow-lime)" />
                <rect x="326" y={m.y} width="124" height="34" rx="8" fill="#0D1512" stroke="#2A3B32" strokeWidth="1.2" />
                <text x="388" y={m.y + 21} textAnchor="middle" fontSize="11" fontWeight="600" fill="#ECFCCB">
                  {m.label}
                </text>
              </g>
            ))}

            {/* Bottom Caption */}
            <text x="230" y="180" textAnchor="middle" fontSize="10.5" fill="#9AA8A0">
              Whatever comes back is shared pro-rata, across one or many tranches
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}
