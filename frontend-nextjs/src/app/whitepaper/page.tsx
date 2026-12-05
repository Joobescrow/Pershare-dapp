import React from 'react';
import { PageShell } from '../../components/PageShell';
import { CoFundedEscrowDiagram } from '../../components/CoFundedEscrowDiagram';
import { PoolFlowDiagram } from '../../components/PoolFlowDiagram';

export default function Whitepaper() {
  return (
    <PageShell
      eyebrow="Technical specification"
      title="PerShare Whitepaper"
      subtitle="Version 1.0: Non-custodial collective pooling and pro-rata distribution protocol on BNB Chain, part of the Joob ecosystem."
    >
      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '14px', color: '#22C55E' }}>
          1. Introduction
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
          PerShare is a non-custodial smart contract protocol deployed on BNB Chain. We built it so communities, DAOs, and groups of up to 50 members can pool USDT for a shared objective, validate before funds leave the contract, and automatically split returned tokens pro-rata.
        </p>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Coordinating a group payment usually forces participants to trust one wallet holder to collect funds, pay the counterparty, and manually return allocations. PerShare replaces that single point of trust with audited on-chain rules.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '14px', color: '#A3E635' }}>
          2. Phase 1: Capital Collection &amp; Consensus (N-to-1)
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
          A pool creator initializes a SHARE with a USDT target, an expiration deadline, a destination address, a validation threshold, and a fixed list of up to 50 member wallets. Members deposit USDT directly into the contract.
        </p>
        <ul style={{ color: 'var(--muted)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', margin: 0 }}>
          <li><strong style={{ color: '#F4F7F5' }}>Target reached and validated:</strong> once the target is met and the required threshold of members validates the transfer, the contract releases pooled USDT to the destination (minus the tier success fee: 0.5% Social, 1% Standard, or 2% Premium).</li>
          <li><strong style={{ color: '#F4F7F5' }}>Target missed or unvalidated:</strong> if the deadline passes without release, the pool enters refund mode. Every contributor pulls 100% of their initial deposit with zero protocol fee.</li>
        </ul>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '14px', color: '#BEF264' }}>
          3. Phase 2: Token Reception &amp; Pro-Rata Split (N-to-N)
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
          When a pool finances a presale purchase or shared token allocation, returned tokens are deposited into the PerShare contract. Whatever comes back is shared pro-rata according to each member's recorded deposit:
        </p>
        <pre className="ps-code-block" style={{ marginBottom: '16px' }}>
          <code>totalOwed = (totalTokensReceived * userContribution) / poolTotal</code>
        </pre>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Members call the claimDistribution function to pull their exact share directly. Multiple vesting tranches are supported automatically by the same accounting formula.
        </p>
      </section>

      <section>
        <PoolFlowDiagram />
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '14px', color: '#22C55E' }}>
          4. Security &amp; Edge Cases
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
          <strong style={{ color: '#F4F7F5' }}>Hermetic Token Registry:</strong> to prevent cross-pool token overlap, an expected token contract can only be bound to a single SHARE through the immutable expectedToken registry.
        </p>
        <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
          <strong style={{ color: '#F4F7F5' }}>Dust Sweeping:</strong> integer division in Solidity can leave microscopic remainders. The pool creator can sweep strictly defined dust (totalTokens minus the sum of theoretical claims) so no residual fraction stays locked.
        </p>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          <strong style={{ color: '#F4F7F5' }}>Audit &amp; Multisig Ownership:</strong> contracts are audited by SpyWolf (
          <a href="https://spywolf.co/audits/PerShare_Audit.pdf" target="_blank" rel="noreferrer" className="ps-link">
            view PDF report
          </a>
          ) and owned by the JoobEscrow Safe 3/5 multisig (
          <a href="https://bscscan.com/address/0x872F979aa868145bE3c3A6EA787614BE2A18C7f7" target="_blank" rel="noreferrer" className="ps-mono ps-link">
            0x872F979aa868145bE3c3A6EA787614BE2A18C7f7
          </a>
          ).
        </p>
      </section>

      <section className="ps-card-accent">
        <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '14px', color: '#A3E635' }}>
          5. Part of the Joob Ecosystem
        </h2>
        <p style={{ color: 'var(--muted)', marginBottom: '14px' }}>
          PerShare is the collective pooling layer of the{' '}
          <a href="https://www.joobescrow.com" target="_blank" rel="noreferrer" className="ps-link">
            Joob ecosystem
          </a>
          . JoobEscrow secures 1-to-1 deals between two parties, while PerShare enables groups of up to 50 members to fund one goal together.
        </p>
        <ul style={{ color: 'var(--muted)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px' }}>
          <li>
            <strong style={{ color: '#F4F7F5' }}>One ecosystem token (JOOB):</strong> there is no separate PerShare token. JOOB will serve as the utility token for fee reductions across JoobEscrow and PerShare, governance, and staking.
          </li>
          <li>
            <strong style={{ color: '#F4F7F5' }}>Co-funded escrow (planned):</strong> several sponsors pool funds on PerShare and open a single JoobEscrow escrow as one collective client. Funds stay locked until delivery is approved by the group; if cancelled or disputed, refunds return pro-rata in the same currency. Planned with PerShare V2 and JoobEscrow V5, audited before launch.
          </li>
        </ul>

        <div style={{ background: '#05080A', border: '1px solid var(--border)', borderRadius: '12px', padding: '14px' }}>
          <CoFundedEscrowDiagram />
        </div>
      </section>
    </PageShell>
  );
}
