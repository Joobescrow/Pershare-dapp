import React from 'react';
import Link from 'next/link';
import { PageShell } from '../../components/PageShell';

const FAQ_ITEMS = [
  {
    q: 'Are pooled funds safe?',
    a: 'Your deposits are locked inside non-custodial smart contracts deployed on BNB Chain and independently audited by SpyWolf. Funds can only move to the predefined destination when the group validates, or return 100% to each member if the deadline passes. Contract ownership sits with the JoobEscrow 3/5 Safe multisig, and an emergency pause exists solely to halt interactions without ever seizing or redirecting funds.',
  },
  {
    q: 'Who controls the pool?',
    a: 'No single wallet controls the pool. Releasing USDT to the destination requires collective validation from the members according to the threshold defined at creation. If the group does not reach consensus before expiration, every contributor autonomously withdraws their full contribution.',
  },
  {
    q: 'What fees do we charge?',
    a: 'Creating a pool or depositing USDT has zero protocol fee (only standard BNB Chain gas applies). A success fee is deducted only when the group approves the payout: 0.5% on Social, 1% on Standard, or 2% on Premium. If a pool is cancelled or expires, 100% of every deposit is refunded with zero fee.',
  },
  {
    q: 'Can someone remove me from a pool after creation?',
    a: 'No. Once a SHARE is deployed on-chain, its list of up to 50 members is fixed and cannot be altered. Neither other members nor our team can remove a participant or modify anyone’s allocation.',
  },
  {
    q: 'What are the main use cases for PerShare?',
    a: 'Groups use PerShare to co-fund presale purchases, coordinate shared investments or OTC allocations (where whatever comes back is shared pro-rata), and split payments to a single service provider, auditor, or vendor.',
  },
  {
    q: 'Is there a PerShare token?',
    a: 'No. PerShare is part of the Joob ecosystem alongside JoobEscrow. Both protocols share one single ecosystem token: JOOB. JOOB will serve as the utility token for fee reductions across JoobEscrow and PerShare, governance, and staking.',
  },
  {
    q: 'Is co-funded escrow with JoobEscrow live right now?',
    a: 'Not yet. Co-funded escrow is planned for PerShare V2 and JoobEscrow V5, with a dedicated security audit before launch. Follow our Roadmap and official Joob channels for release updates.',
  },
];

export default function FAQ() {
  return (
    <PageShell
      eyebrow="Help center"
      title="Frequently Asked Questions"
      subtitle="Clear answers on how PerShare handles collective pooling, refunds, fees, security, and the Joob ecosystem."
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {FAQ_ITEMS.map((item) => (
          <details key={item.q} className="ps-faq-item" open>
            <summary className="ps-faq-summary">
              <span>{item.q}</span>
              <svg className="ps-faq-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </summary>
            <div className="ps-faq-body">{item.a}</div>
          </details>
        ))}
      </div>

      <section className="ps-card-accent" style={{ marginTop: '12px' }}>
        <h2 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px' }}>Official Joob community channels</h2>
        <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '16px' }}>
          Have a question about PerShare or the Joob ecosystem? Reach us only through our verified channels:
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '14px' }}>
          <a href="https://x.com/JoobEscrow" target="_blank" rel="noreferrer" className="ps-link">
            X (@JoobEscrow)
          </a>
          <a href="https://t.me/joobescrow_group" target="_blank" rel="noreferrer" className="ps-link">
            Telegram Group
          </a>
          <a href="https://t.me/joobescrow_channel" target="_blank" rel="noreferrer" className="ps-link">
            Telegram Announcements
          </a>
          <Link href="/security" className="ps-link">
            Verify Contracts
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
