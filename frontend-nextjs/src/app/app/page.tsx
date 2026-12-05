'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAccount } from 'wagmi';
import { useAppKit } from '@reown/appkit/react';
import { ShareCard } from '../../components/ShareCard';
import { CreateShareModal } from '../../components/CreateShareModal';
import { useShareCount, useShare, useUserTotalContribution, formatUSDT } from '../../hooks/useShare';

// Refonte /app (05/12/2026) : meme logique on-chain (hooks inchanges), nouvelle presentation.
const LATEST = 12;

function MyContributionValue({ shareIds, userAddress }: { shareIds: bigint[]; userAddress: string }) {
  const result = useUserTotalContribution(shareIds, userAddress as `0x${string}`);
  const total = (result.data || []).reduce(
    (acc, curr) => (curr.result ? acc + (curr.result as bigint) : acc),
    BigInt(0)
  );
  return (
    <>
      {formatUSDT(total)} <small>USDT</small>
    </>
  );
}

function ShareListItem({ id, userAddress, showOnlyMyShares }: { id: bigint; userAddress: string; showOnlyMyShares: boolean }) {
  const { data: share } = useShare(id);
  if (!share) return <div className="pa-card pa-card-skeleton" aria-hidden="true" />;
  const isMember = userAddress && share.members.map((m: string) => m.toLowerCase()).includes(userAddress.toLowerCase());
  if (showOnlyMyShares && !isMember) return null;
  return <ShareCard id={id} share={share} userAddress={userAddress} />;
}

function ConnectGate() {
  const { open } = useAppKit();
  return (
    <main className="pa-page">
      <section className="pa-gate">
        <span className="pa-kicker">PerShare App</span>
        <h1>Your group pools, in one place.</h1>
        <p className="pa-lead">
          Connect your wallet to create a pool, fund it with USDT on BNB Chain, approve the payout with your group, or claim
          your refund and your pro-rata share.
        </p>
        <div className="pa-gate-actions">
          <button type="button" className="pa-btn pa-btn-primary" onClick={() => open()}>
            Connect Wallet
          </button>
          <Link href="/how-pools-work/" className="pa-btn pa-btn-ghost">
            How pools work
          </Link>
        </div>

        <ol className="pa-steps">
          <li>
            <span>01</span>
            <strong>Create</strong>
            <p>Set the USDT target, the deadline, the destination and up to 50 member wallets.</p>
          </li>
          <li>
            <span>02</span>
            <strong>Fund</strong>
            <p>Members deposit USDT into the contract. Nothing moves without the group.</p>
          </li>
          <li>
            <span>03</span>
            <strong>Approve or refund</strong>
            <p>The group approves the payout, or everyone claims a 100% refund after the deadline.</p>
          </li>
        </ol>

        <ul className="pa-trust" aria-label="Security">
          <li>Audited by SpyWolf</li>
          <li>Owned by a 3/5 Safe multisig</li>
          <li>Non-custodial</li>
          <li>USDT on BNB Chain</li>
        </ul>
      </section>
    </main>
  );
}

export default function Dashboard() {
  const { address, isConnected } = useAccount();
  const [showCreate, setShowCreate] = useState(false);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'myShares'>('dashboard');

  const { data: shareCount } = useShareCount();
  const count = shareCount ? Number(shareCount) : 0;

  // Pagination : seulement les 12 derniers pools, pour ne pas saturer le RPC.
  const maxToFetch = Math.min(count, LATEST);
  const shareIds = Array.from({ length: maxToFetch }, (_, i) => BigInt(count - i - 1));

  if (!isConnected) return <ConnectGate />;

  return (
    <main className="pa-page">
      <div className="pa-top">
        <div>
          <span className="pa-kicker">Dashboard</span>
          <h1>Group pools</h1>
          <p className="pa-sub">Fund together, approve together, or get refunded automatically.</p>
        </div>
        <button type="button" className="pa-btn pa-btn-primary" onClick={() => setShowCreate(true)}>
          + New pool
        </button>
      </div>

      <div className="pa-stats">
        <div className="pa-stat">
          <span>Pools created</span>
          <strong>{count}</strong>
        </div>
        <div className="pa-stat">
          <span>Shown here</span>
          <strong>{maxToFetch}</strong>
          <em>latest pools</em>
        </div>
        <div className="pa-stat pa-stat-accent">
          <span>My contribution</span>
          <strong>
            {address && count > 0 ? <MyContributionValue shareIds={shareIds} userAddress={address} /> : <>0.00 <small>USDT</small></>}
          </strong>
          <em>across the pools shown</em>
        </div>
      </div>

      <div className="pa-tabs" role="tablist" aria-label="Pools">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'dashboard'}
          className={activeTab === 'dashboard' ? 'is-active' : ''}
          onClick={() => setActiveTab('dashboard')}
        >
          Latest pools
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'myShares'}
          className={activeTab === 'myShares' ? 'is-active' : ''}
          onClick={() => setActiveTab('myShares')}
        >
          My pools
        </button>
      </div>

      {count === 0 ? (
        <div className="pa-empty">
          <h2>No pool yet</h2>
          <p>Be the first to create a group pool on BNB Chain. Funds only move when the group agrees.</p>
          <button type="button" className="pa-btn pa-btn-primary" onClick={() => setShowCreate(true)}>
            Create the first pool
          </button>
        </div>
      ) : (
        <>
          <div className="pa-grid">
            {shareIds.map((id) => (
              <ShareListItem key={id.toString()} id={id} userAddress={address as string} showOnlyMyShares={activeTab === 'myShares'} />
            ))}
          </div>
          {activeTab === 'myShares' && (
            <p className="pa-note">Only pools where your wallet is a member are listed, among the {maxToFetch} latest.</p>
          )}
          {activeTab === 'dashboard' && count > LATEST && (
            <p className="pa-note">Showing the {LATEST} most recent pools. Older pools stay on-chain and open from their direct link.</p>
          )}
        </>
      )}

      {showCreate && <CreateShareModal onClose={() => setShowCreate(false)} />}
    </main>
  );
}
