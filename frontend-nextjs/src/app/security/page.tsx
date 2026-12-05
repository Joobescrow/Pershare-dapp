import React from 'react';
import Link from 'next/link';
import { PageShell } from '../../components/PageShell';

const LIVE_CONTRACTS = [
  {
    label: 'PerShare Social (0.5% success fee)',
    address: '0x646D044703a80E424E20fe78d10ED624383Fa303',
  },
  {
    label: 'PerShare Standard (1% success fee)',
    address: '0x35B4BAf4Af02151A76e4e00eA3411EDe495f463a',
  },
  {
    label: 'PerShare Premium (2% success fee)',
    address: '0xCA962143652fC02476501f5d32901E5aaaC9F1aD',
  },
  {
    label: 'Owner & Fee Recipient (JoobEscrow Safe 3/5)',
    address: '0x872F979aa868145bE3c3A6EA787614BE2A18C7f7',
  },
];

export default function Security() {
  return (
    <PageShell
      eyebrow="Security & verification"
      title="Security & Contracts"
      subtitle="How we structure non-custodial group pooling on BNB Chain, backed by an independent SpyWolf audit and JoobEscrow Safe 3/5 multisig governance."
    >
      <section className="ps-grid-2">
        <div className="ps-card-static">
          <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#22C55E', marginBottom: '10px' }}>
            Non-custodial by design
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
            We never take custody of user deposits. Contributions, collective validations, refunds, and pro-rata distributions are enforced strictly by our smart contracts on BNB Chain. Nobody on our team can redirect or withdraw pooled funds.
          </p>
        </div>

        <div className="ps-card-static">
          <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#A3E635', marginBottom: '10px' }}>
            Audited by SpyWolf
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '12px' }}>
            Our deployed contracts were audited by SpyWolf, with no critical vulnerabilities outstanding in the report. An audit lowers risk but never removes it completely; we invite every user to read the report directly.
          </p>
          <a
            href="https://spywolf.co/audits/PerShare_Audit.pdf"
            target="_blank"
            rel="noreferrer"
            className="ps-link"
            style={{ fontSize: '14px' }}
          >
            Read SpyWolf Audit Report (PDF) &rarr;
          </a>
        </div>

        <div className="ps-card-static">
          <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#BEF264', marginBottom: '10px' }}>
            JoobEscrow Safe 3/5 Multisig
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '12px' }}>
            Contract ownership and protocol fee reception are controlled by the JoobEscrow 3/5 Safe multisig rather than a single private key. For emergencies, an admin pause can temporarily halt contract actions, but it can never seize or divert deposits.
          </p>
          <a
            href="https://bscscan.com/address/0x872F979aa868145bE3c3A6EA787614BE2A18C7f7"
            target="_blank"
            rel="noreferrer"
            className="ps-link"
            style={{ fontSize: '14px' }}
          >
            Inspect Safe 3/5 on BscScan &rarr;
          </a>
        </div>

        <div className="ps-card-static">
          <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#22C55E', marginBottom: '10px' }}>
            Automatic Refunds &amp; Hermetic Registry
          </h2>
          <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
            Failed or expired pools return 100% of deposited USDT with zero fee. Once an expected token is assigned to a pool via the immutable expectedToken registry, it stays isolated to that pool to prevent cross-pool overlap.
          </p>
        </div>
      </section>

      {/* Verified Contracts */}
      <section className="ps-card-static">
        <h2 style={{ fontSize: '21px', fontWeight: 700, marginBottom: '8px' }}>
          Deployed BNB Chain contracts
        </h2>
        <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '20px' }}>
          Always verify contract addresses directly on BscScan before signing any transaction.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {LIVE_CONTRACTS.map((item) => (
            <div key={item.address} className="ps-contract-row">
              <span style={{ fontWeight: 600, fontSize: '14px', color: '#F4F7F5' }}>{item.label}</span>
              <a
                href={`https://bscscan.com/address/${item.address}`}
                target="_blank"
                rel="noreferrer"
                className="ps-mono ps-link"
                style={{ fontSize: '13px' }}
              >
                {item.address}
              </a>
            </div>
          ))}
        </div>

        <p style={{ color: 'var(--muted)', fontSize: '13px', marginTop: '20px', marginBottom: 0 }}>
          Before joining any pool, also review our <Link href="/risks" className="ps-link">Risks &amp; Disclaimers</Link>.
        </p>
      </section>
    </PageShell>
  );
}
