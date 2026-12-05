import React from 'react';
import { PageShell } from '../../components/PageShell';

export default function Privacy() {
  return (
    <PageShell
      eyebrow="Privacy"
      title="Privacy Policy"
      subtitle="How we handle browser preferences and public blockchain data when you visit pershare.org."
    >
      <section className="ps-card-static">
        <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          1. Data We Collect
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          We do not require you to create an account, provide a name, or submit an email address to use our smart contracts. The only identifier associated with on-chain usage is your public BNB Smart Chain wallet address.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          2. Cookies and Local Storage
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Our website uses strictly necessary local storage and session preferences to remember your consent choice and maintain your Reown AppKit / WalletConnect wallet connection. We do not use third-party advertising trackers or sell user data.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          3. Public Blockchain Data
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          Any transaction signed through PerShare is broadcast to the public BNB Smart Chain. Wallet addresses, amounts, pool actions, and timestamps remain permanently visible on public block explorers and cannot be altered or deleted by us.
        </p>
      </section>

      <section className="ps-card-static">
        <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
          4. Contact Us
        </h2>
        <p style={{ color: 'var(--muted)', margin: 0 }}>
          If you have any questions about this Privacy Policy, contact us at{' '}
          <a href="mailto:contact@pershare.org" className="ps-link">
            contact@pershare.org
          </a>
          .
        </p>
      </section>
    </PageShell>
  );
}
