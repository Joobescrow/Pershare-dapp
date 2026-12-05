import React from 'react';
import { PageShell } from '../../components/PageShell';
import { ImportantNotice } from '../../components/ImportantNotice';

export default function Risks() {
  return (
    <PageShell
      eyebrow="Risk disclosure"
      title="Risks & Disclaimers"
      subtitle="Please review these technical and operational risks carefully before creating or joining any PerShare pool."
    >
      <ImportantNotice />

      <section className="ps-card-static">
        <h2 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px', color: '#F4F7F5' }}>
          Non-Custodial Software Notice
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0 }}>
          PerShare does not offer, endorse, verify, or guarantee any token, asset, counterparty, or pool. Every participant is solely responsible for evaluating destinations and deciding whether to contribute or validate.
        </p>
      </section>

      <section
        style={{
          background: 'rgba(239, 68, 68, 0.08)',
          border: '1px solid rgba(239, 68, 68, 0.28)',
          borderRadius: '16px',
          padding: '26px',
        }}
      >
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#F87171', marginBottom: '10px' }}>
          1. Counterparty Risk
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          PerShare enforces the collection of funds, collective validation, refunds on failure, and pro-rata redistribution once tokens arrive in the contract. However, our smart contract cannot compel an external destination (such as a seller or service provider) to deliver off-chain goods or return tokens. Always verify the destination address before validating a transfer.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          2. Smart Contract Risk
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          While our smart contracts were audited by SpyWolf (
          <a href="https://spywolf.co/audits/PerShare_Audit.pdf" target="_blank" rel="noreferrer" className="ps-link">
            view report
          </a>
          ), interacting with any on-chain protocol carries inherent risks, including undiscovered bugs or network disruptions. Use the protocol at your own risk.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          3. Asset Volatility Risk
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Digital assets are volatile and can lose their entire value. Whatever comes back into a pool is shared pro-rata by code; PerShare never guarantees any outcome, value, or delivery.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '20px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          4. Emergency Pause
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          In the event of a critical vulnerability, the JoobEscrow 3/5 Safe multisig can temporarily pause the contract to halt deposits or transfers. This safeguard can never redirect or seize user funds, but it may temporarily delay actions while an issue is investigated.
        </p>
      </section>
    </PageShell>
  );
}
