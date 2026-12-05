import React from 'react';
import { PageShell } from '../../components/PageShell';

type Milestone = {
  title: string;
  status: 'done' | 'now' | 'planned';
  text: React.ReactNode;
};

const MILESTONES: Milestone[] = [
  {
    title: 'Mainnet deployment & SpyWolf audit',
    status: 'done',
    text: 'PerShare V1 is live on BNB Chain across three fee tiers (0.5% Social, 1% Standard, 2% Premium), owned by the JoobEscrow 3/5 Safe multisig and independently audited by SpyWolf.',
  },
  {
    title: 'Production group pooling & redistribution',
    status: 'now',
    text: 'Collective pools for up to 50 members in production: on-chain deposits, collective validation before release, automatic 100% refunds on failure, and pro-rata redistribution of returned tokens.',
  },
  {
    title: 'Joob ecosystem: unified JOOB utility',
    status: 'planned',
    text: (
      <>
        One token across the{' '}
        <a href="https://www.joobescrow.com" target="_blank" rel="noreferrer" className="ps-link">
          Joob ecosystem
        </a>{' '}
        with no separate PerShare token. JOOB will serve as the utility token for fee reductions across JoobEscrow and PerShare, governance, and staking.
      </>
    ),
  },
  {
    title: 'PerShare V2: co-funded escrow (planned)',
    status: 'planned',
    text: 'A group pools funds on PerShare V2 and opens a single JoobEscrow V5 escrow paid only on delivery. If cancelled or disputed, refunds flow back to every contributor pro-rata in the same currency. Planned alongside JoobEscrow V5, with a full security audit before launch.',
  },
  {
    title: 'NFT group purchases',
    status: 'planned',
    text: 'Extending collective acquisition and distribution flows to ERC-721 and ERC-1155 assets so groups can coordinate shared digital collectibles transparently.',
  },
  {
    title: 'Multi-chain EVM expansion',
    status: 'planned',
    text: 'Deploying audited PerShare contracts onto additional EVM networks such as Arbitrum, Base, and Polygon to serve more communities.',
  },
];

const STATUS_META = {
  done: { label: 'Live', color: '#22C55E', bg: 'rgba(34, 197, 94, 0.12)', border: 'rgba(34, 197, 94, 0.35)' },
  now: { label: 'In progress', color: '#A3E635', bg: 'rgba(163, 230, 53, 0.12)', border: 'rgba(163, 230, 53, 0.35)' },
  planned: { label: 'Planned', color: '#FACC15', bg: 'rgba(250, 204, 21, 0.1)', border: 'rgba(250, 204, 21, 0.32)' },
} as const;

export default function Roadmap() {
  return (
    <PageShell
      eyebrow="Protocol evolution"
      title="Roadmap"
      subtitle="We ship milestones when the code is ready and audited, without artificial deadlines."
    >
      <div style={{ position: 'relative', paddingLeft: '28px', borderLeft: '2px solid rgba(34, 197, 94, 0.25)', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {MILESTONES.map((m) => {
          const meta = STATUS_META[m.status];
          return (
            <article key={m.title} className="ps-card-static" style={{ position: 'relative' }}>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '-39px',
                  top: '28px',
                  width: '18px',
                  height: '18px',
                  borderRadius: '50%',
                  background: meta.color,
                  border: '4px solid var(--bg)',
                }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    color: meta.color,
                    background: meta.bg,
                    border: `1px solid ${meta.border}`,
                  }}
                >
                  {meta.label}
                </span>
                <h2 style={{ fontSize: '20px', fontWeight: 700, margin: 0 }}>{m.title}</h2>
              </div>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0 }}>{m.text}</p>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
