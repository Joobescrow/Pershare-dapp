import React from 'react';
import Link from 'next/link';
import { PageShell } from '../../components/PageShell';
import { PoolFlowDiagram } from '../../components/PoolFlowDiagram';

export default function HowPoolsWork() {
  return (
    <PageShell
      eyebrow="Protocol mechanics"
      title="How Pools Work"
      subtitle="A clear breakdown of how up to 50 members pool USDT on BNB Chain, validate transfers together, claim automatic refunds on failure, and split returned tokens pro-rata."
    >
      {/* Core Lifecycle */}
      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', color: '#A3E635' }}>
          Pool lifecycle
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ borderLeft: '2px solid #22C55E', paddingLeft: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>1. Create</h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              The pool creator defines the USDT target amount, expiration deadline, destination address, validation threshold, and the fixed list of up to 50 member wallets.
            </p>
          </div>

          <div style={{ borderLeft: '2px solid #A3E635', paddingLeft: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>2. Fund</h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              Members deposit USDT directly into the non-custodial smart contract. Every deposit is recorded on-chain and remains locked until the group reaches consensus.
            </p>
          </div>

          <div style={{ borderLeft: '2px solid #BEF264', paddingLeft: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>3. Validate or Refund</h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              Once the target is met, members validate the transfer. Reaching the threshold releases USDT to the destination. If the target is missed or consensus is not reached before the deadline, every member claims a 100% refund with zero fee.
            </p>
          </div>

          <div style={{ borderLeft: '2px solid #22C55E', paddingLeft: '16px' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>4. Pro-Rata Redistribution (when tokens return)</h3>
            <p style={{ color: 'var(--muted)', margin: 0 }}>
              For presale purchases or shared allocations, tokens sent back to the PerShare contract are automatically split pro-rata based on each member deposit. Whatever comes back is shared pro-rata, and every member pulls their share independently.
            </p>
          </div>
        </div>
      </section>

      {/* Flow Diagrams */}
      <section>
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '6px' }}>N-to-1 and N-to-N flows</h2>
        <p style={{ color: 'var(--muted)', fontSize: '15px', marginBottom: '0' }}>
          Service and vendor payments finish after the N-to-1 release. Token purchases continue into N-to-N redistribution.
        </p>
        <PoolFlowDiagram />
      </section>

      {/* Pool & Pay */}
      <section className="ps-card-accent">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>
          Pool &amp; Pay for shared services and vendors
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '16px' }}>
          When a group coordinates a single payment to a contractor, audit firm, or supplier, the flow completes once the group validates the transfer. There is no token redistribution phase required.
        </p>
        <ul style={{ color: 'var(--muted)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <li><strong style={{ color: '#F4F7F5' }}>Same refund protection:</strong> if the group does not approve before the deadline, every member claims a 100% refund.</li>
          <li><strong style={{ color: '#F4F7F5' }}>Single transparent transfer:</strong> the vendor receives one verifiable on-chain payment in USDT on BNB Chain.</li>
          <li><strong style={{ color: '#F4F7F5' }}>Counterparty responsibility:</strong> our contract enforces the pooling and release rules, not off-chain delivery. Review our <Link href="/risks" className="ps-link">Risks &amp; Disclaimers</Link> before participating.</li>
        </ul>
      </section>

      {/* Worked Example */}
      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>
          Pro-rata math example
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '16px' }}>
          Three members pool <strong style={{ color: '#F4F7F5' }}>10,000 USDT</strong> for a shared presale allocation. The counterparty returns <strong style={{ color: '#F4F7F5' }}>1,000,000 TOKEN</strong> into the PerShare contract. Each share is calculated strictly from on-chain deposits:
        </p>
        <pre className="ps-code-block" style={{ marginBottom: '20px' }}>
          <code>yourTokens = totalTokensReceived * yourDeposit / poolTotal</code>
        </pre>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[
            { name: 'Member A', dep: '5,000 USDT', pct: '50%', tok: '500,000 TOKEN', color: '#22C55E' },
            { name: 'Member B', dep: '3,000 USDT', pct: '30%', tok: '300,000 TOKEN', color: '#A3E635' },
            { name: 'Member C', dep: '2,000 USDT', pct: '20%', tok: '200,000 TOKEN', color: '#BEF264' },
          ].map((m) => (
            <div
              key={m.name}
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                padding: '12px 16px',
                background: '#05080A',
                border: '1px solid var(--border)',
                borderRadius: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: m.color, display: 'inline-block' }} />
                <strong style={{ fontSize: '14px' }}>{m.name}</strong>
                <span style={{ color: 'var(--muted)', fontSize: '13px' }}>{m.dep} ({m.pct})</span>
              </div>
              <span style={{ fontWeight: 700, fontSize: '14px', color: m.color }}>{m.tok}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Safe Multisig Proxy Best Practice */}
      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>
          Best practice for presales: use a Safe multisig proxy
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '18px' }}>
          When joining an external presale or claim portal, never set an external smart contract directly as the destination address. Combine PerShare with a community-controlled Safe multisig wallet:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: '#05080A', border: '1px solid var(--border)', borderRadius: '12px', padding: '18px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#22C55E', marginBottom: '6px' }}>1. External claim portals require a wallet</h3>
            <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
              Many presales require connecting a wallet to sign claims across vesting dates. Sending funds directly to an external contract could lock tokens if that contract expects an interactive caller.
            </p>
          </div>

          <div style={{ background: '#05080A', border: '1px solid var(--border)', borderRadius: '12px', padding: '18px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#A3E635', marginBottom: '6px' }}>2. Safe multisig acts as your shared operator</h3>
            <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
              Set a group Safe multisig as the pool destination. Signers execute the presale purchase and claim tranches together, then deposit returned tokens into PerShare for automated pro-rata claims.
            </p>
          </div>
        </div>
      </section>

      {/* Extra Mechanics */}
      <section className="ps-grid-2">
        <div className="ps-card-static">
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#22C55E', marginBottom: '8px' }}>Vesting &amp; multiple tranches</h3>
          <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
            When later token tranches are deposited into the same pool, our contract updates the total received and tops up every member claim proportionally across unlimited tranches.
          </p>
        </div>
        <div className="ps-card-static">
          <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#A3E635', marginBottom: '8px' }}>Pull pattern &amp; dust handling</h3>
          <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
            Each member pulls their own tokens directly, avoiding batch-transfer bottlenecks. Microscopic rounding remainders (dust) can be swept cleanly by the creator so nothing stays stranded.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
