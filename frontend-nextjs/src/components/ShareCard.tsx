import Link from 'next/link';
import { getShareProgress, getShareStatus, formatUSDT, useContribution } from '../hooks/useShare';

const STATUS_LABEL: Record<string, string> = {
  active: 'Open',
  sent: 'Paid out',
  refunded: 'Refunded',
  expired: 'Expired',
};

function formatDeadline(deadline: bigint, status: string) {
  const d = new Date(Number(deadline) * 1000);
  const date = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  return status === 'active' ? `Ends ${date}` : `Ended ${date}`;
}

export function ShareCard({ id, share, userAddress }: { id: bigint; share: any; userAddress?: string }) {
  const { data: myContribution } = useContribution(id, (userAddress as `0x${string}`) || '0x0000000000000000000000000000000000000000');
  if (!share) return null;

  const status = getShareStatus(share);
  const progress = Math.min(getShareProgress(share), 100);

  return (
    <Link href={`/share?id=${id.toString()}`} className="pa-card">
      <div className="pa-card-head">
        <h3>{share.name}</h3>
        <span className={`pa-chip pa-chip-${status}`}>{STATUS_LABEL[status] || status}</span>
      </div>

      <div className="pa-amounts">
        <strong>{formatUSDT(share.totalReceived)}</strong>
        <span>/ {formatUSDT(share.targetAmount)} USDT</span>
      </div>
      <div className="pa-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100} aria-label="Funding progress">
        <div style={{ width: `${progress}%` }} />
      </div>
      <div className="pa-progress-label">{progress}% funded</div>

      <dl className="pa-meta">
        <div>
          <dt>Members</dt>
          <dd>{share.members.length}</dd>
        </div>
        <div>
          <dt>Approvals</dt>
          <dd>
            {Number(share.currentValidations)} / {Number(share.threshold)}
          </dd>
        </div>
        <div className="pa-meta-wide">
          <dt>Deadline</dt>
          <dd>{formatDeadline(share.deadline, status)}</dd>
        </div>
      </dl>

      {userAddress && (
        <div className="pa-mine">
          <span>My contribution</span>
          <strong>{formatUSDT(myContribution || BigInt(0))} USDT</strong>
        </div>
      )}
      <span className="pa-open">Open pool →</span>
    </Link>
  );
}
