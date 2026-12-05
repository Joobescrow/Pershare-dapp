import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { useCreateShare } from '../hooks/useShare';
import { ADDRESSES, PERSHARE_CONTRACTS, PerShareTier } from '../lib/contract';
import { toast } from 'sonner';

// Refonte du formulaire (05/12/2026) : meme appel createShare, memes regles de paliers, nouvelle presentation.

// Liste des adresses autorisées à créer un pool "Social" (en minuscules)
const VIP_WALLETS = [
  '0xVotreAdresseAdminIci'
].map(a => a.toLowerCase());

const MAX_MEMBERS = 50;

const TIERS: { id: PerShareTier; label: string; fee: string; feePct: number; note?: string }[] = [
  { id: 'social', label: 'Social', fee: '0.5%', feePct: 0.5, note: 'Partners only' },
  { id: 'standard', label: 'Standard', fee: '1%', feePct: 1 },
  { id: 'premium', label: 'Premium', fee: '2%', feePct: 2, note: 'Coming soon' },
];

// Preremplissage optionnel (circuit test 0,5 USDT : /app/?test=1).
export type CreatePreset = { name?: string; target?: string; threshold?: string; members?: string[]; destination?: string; deadlineHours?: number };

export function CreateShareModal({ onClose, preset }: { onClose: () => void; preset?: CreatePreset }) {
  const { address } = useAccount();
  const isVIP = address ? VIP_WALLETS.includes(address.toLowerCase()) : false;

  const { createShare, isPending, isConfirming, isSuccess } = useCreateShare();
  const [name, setName] = useState(preset?.name ?? '');
  const [targetAmount, setTargetAmount] = useState(preset?.target ?? '1000');
  const [threshold, setThreshold] = useState(preset?.threshold ?? '2');
  const [members, setMembers] = useState<string[]>(preset?.members ?? ['', '']);
  const [destination, setDestination] = useState(preset?.destination ?? '');
  const [deadlineDate, setDeadlineDate] = useState(() => {
    const d = new Date();
    if (preset?.deadlineHours) d.setHours(d.getHours() + preset.deadlineHours);
    else d.setDate(d.getDate() + 7); // Default: 7 days
    // Heure locale du navigateur (datetime-local attend l'heure locale, pas l'UTC).
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
  });
  const [tier, setTier] = useState<PerShareTier>('standard');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [showPremiumInfo, setShowPremiumInfo] = useState(false);

  useEffect(() => {
    if (isSuccess) {
      toast.success('Pool created on BNB Chain.');
      onClose();
    }
  }, [isSuccess, onClose]);

  // Echap ferme la fenetre (sauf pendant la signature).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending && !isConfirming) onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, isPending, isConfirming]);

  const addMemberField = () => {
    if (members.length >= MAX_MEMBERS) {
      toast.error(`A pool can have up to ${MAX_MEMBERS} members.`);
      return;
    }
    setMembers([...members, '']);
  };
  const updateMember = (index: number, value: string) => {
    const newMembers = [...members];
    newMembers[index] = value.trim();
    setMembers(newMembers);
  };
  const removeMemberField = (index: number) => {
    if (members.length > 1) {
      setMembers(members.filter((_, i) => i !== index));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const addresses = content.split(/[\n,;]+/).map(a => a.trim()).filter(a => a.startsWith('0x'));
      if (addresses.length > 0) {
        setMembers(addresses);
        toast.success(`${addresses.length} addresses imported.`);
      } else {
        toast.error('No valid 0x addresses found in the file.');
      }
    };
    reader.readAsText(file);
  };

  const filledMembers = members.filter(m => m !== '').length;
  const tierInfo = TIERS.find(t => t.id === tier)!;
  const targetNum = Number(targetAmount) || 0;
  const feeAtPayout = (targetNum * tierInfo.feePct) / 100;
  const busy = isPending || isConfirming;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (tier === 'social' && !isVIP) {
      toast.error('The Social tier is strictly reserved for verified partners.');
      return;
    }

    const cleanedMembers = members.filter(m => m !== '');

    const isValidAddress = (a: string) => /^0x[0-9a-fA-F]{40}$/.test(a);
    if (!cleanedMembers.every(isValidAddress)) {
      toast.error('One or more member addresses are invalid. Make sure they start with 0x and are 42 characters long.');
      return;
    }
    // Le contrat exige au moins 2 membres (PerShareV1.sol : "min 2 members") et refuse les doublons.
    if (cleanedMembers.length < 2) {
      toast.error('A pool needs at least 2 members. Add a second wallet address.');
      return;
    }
    if (new Set(cleanedMembers.map(m => m.toLowerCase())).size !== cleanedMembers.length) {
      toast.error('The same address appears twice in the member list.');
      return;
    }
    if (cleanedMembers.length > MAX_MEMBERS) {
      toast.error(`A pool can have up to ${MAX_MEMBERS} members.`);
      return;
    }
    if (parseInt(threshold) > cleanedMembers.length) {
      toast.error('The number of approvals cannot be higher than the number of members.');
      return;
    }
    if (!isValidAddress(destination)) {
      toast.error('The destination address is invalid.');
      return;
    }

    const deadline = Math.floor(new Date(deadlineDate).getTime() / 1000);
    if (deadline <= Math.floor(Date.now() / 1000)) {
      toast.error('The deadline must be in the future.');
      return;
    }

    const usdtAddress = ADDRESSES.bsc.usdt;
    const contractAddress = PERSHARE_CONTRACTS[tier];

    createShare(
      contractAddress,
      name,
      cleanedMembers as `0x${string}`[],
      usdtAddress as `0x${string}`,
      destination as `0x${string}`,
      targetAmount,
      deadline,
      parseInt(threshold)
    );
  };

  return (
    <div className="pm-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget && !busy) onClose(); }}>
      <div className="pm-dialog" role="dialog" aria-modal="true" aria-labelledby="pm-title">
        <div className="pm-head">
          <div>
            <span className="pa-kicker">New pool</span>
            <h2 id="pm-title">{preset ? 'Test PerShare with 0.5 USDT' : 'Create a group pool'}</h2>
            <p>USDT on BNB Chain. Funds move only when the group approves, or everyone is refunded.</p>
          </div>
          <button type="button" className="pm-close" onClick={onClose} disabled={busy} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="pm-form">
          {preset && (
            <div className="pm-tip">
              <strong>Pre-filled test.</strong> Target 0.5 USDT, you are member 1 and the destination, 1 approval. Paste a second wallet address as member 2 (it does not need to sign), then: create, approve and contribute 0.5 USDT, validate. The payout goes back to you, minus the 1% fee.
            </div>
          )}

          {/* Palier */}
          <fieldset className="pm-section">
            <legend>Tier</legend>
            <div className="pm-tiers">
              {TIERS.map(t => {
                const isLocked = t.id === 'social' || t.id === 'premium'; // Temporarily locked for Option B go-live
                const selected = tier === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={selected}
                    className={`pm-tier${selected ? ' is-selected' : ''}${isLocked ? ' is-locked' : ''}`}
                    onClick={() => {
                      if (t.id === 'premium') {
                        setShowPremiumInfo(!showPremiumInfo);
                        return;
                      }
                      if (isLocked) {
                        toast.error('Social tier is reserved. Contact admin.');
                        return;
                      }
                      setShowPremiumInfo(false);
                      setTier(t.id);
                    }}
                  >
                    <strong>{t.label}</strong>
                    <span className="pm-tier-fee">{t.fee} at payout</span>
                    {t.note && <span className="pm-tier-note">{t.note}</span>}
                  </button>
                );
              })}
            </div>
            {showPremiumInfo && (
              <div className="pm-premium">
                <div className="pm-premium-head">
                  <span>Premium Services (Coming Soon)</span>
                  <span>15k+ USDT pools</span>
                </div>
                <ul>
                  <li><strong>Verified Destination:</strong> Flash-audit of the destination contract (admin, mint, pause, return mechanism).</li>
                  <li><strong>Safe Escrow Setup:</strong> 3/5 or 4/5 Multisig as destination (when the deal structure allows an intermediary wallet).</li>
                  <li><strong>Official Channel Verification:</strong> Confirms genuine project account and public address (not a substitute for project legitimacy assessment).</li>
                  <li><strong>Accompanied Execution:</strong> Live support for Phase 2/3 (Set Token, Deposit, Validate, Claim).</li>
                  <li><strong>Gas Fund:</strong> Small BNB allowance for members to claim/validate.</li>
                  <li><strong>Side-letter:</strong> Rules memo co-signed by the pool creator and PerShare in case of seller default.</li>
                </ul>
              </div>
            )}
          </fieldset>

          {/* Details */}
          <fieldset className="pm-section">
            <legend>Pool details</legend>
            <label className="pm-field">
              <span>Pool name</span>
              <input required value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Lisbon Trip" />
            </label>
            <div className="pm-row">
              <label className="pm-field">
                <span>Target amount</span>
                <div className="pm-suffix">
                  <input required type="number" min="0.01" step="any" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} />
                  <em>USDT</em>
                </div>
              </label>
              <label className="pm-field">
                <span>Deadline</span>
                <input required type="datetime-local" value={deadlineDate} onChange={e => setDeadlineDate(e.target.value)} />
              </label>
            </div>
            <p className="pm-hint">If the group has not approved the payout by the deadline, every member can claim a 100% refund.</p>
          </fieldset>

          {/* Membres */}
          <fieldset className="pm-section">
            <legend>
              Members <span className="pm-count">{filledMembers} / {MAX_MEMBERS}</span>
            </legend>
            <div className="pm-tip">
              <strong>Building a large pool?</strong> Collect your community&apos;s wallet addresses beforehand (Google Forms, Telegram…), save them in a .csv or .txt file and import them all at once.
              <input type="file" id="csv-upload" accept=".csv,.txt" hidden onChange={handleFileUpload} />
              <label htmlFor="csv-upload" className="pm-link-btn">Import CSV</label>
            </div>
            <div className="pm-members">
              {members.map((member, index) => (
                <div key={index} className="pm-member">
                  <span className="pm-member-n">{index + 1}</span>
                  <input
                    value={member}
                    onChange={(e) => updateMember(index, e.target.value)}
                    placeholder="0x..."
                    aria-label={`Member ${index + 1} address`}
                  />
                  {members.length > 1 && (
                    <button type="button" className="pm-remove" onClick={() => removeMemberField(index)} aria-label={`Remove member ${index + 1}`}>✕</button>
                  )}
                </div>
              ))}
            </div>
            <button type="button" className="pm-add" onClick={addMemberField}>+ Add member</button>
          </fieldset>

          {/* Regles de versement */}
          <fieldset className="pm-section">
            <legend>Payout rules</legend>
            <label className="pm-field">
              <span>Destination (presale wallet or third party)</span>
              <input required value={destination} onChange={e => setDestination(e.target.value)} placeholder="0x..." />
            </label>
            <label className="pm-field">
              <span>Approvals required</span>
              <div className="pm-suffix">
                <input required type="number" min="1" value={threshold} onChange={e => setThreshold(e.target.value)} />
                <em>of {filledMembers || '—'} members</em>
              </div>
            </label>
          </fieldset>

          {/* Recapitulatif */}
          <div className="pm-summary">
            <div><span>Tier</span><strong>{tierInfo.label} · {tierInfo.fee}</strong></div>
            <div><span>Fee if the target is paid out</span><strong>{feeAtPayout.toLocaleString('en-US', { maximumFractionDigits: 4 })} USDT</strong></div>
            <div><span>Fee on refunds</span><strong>0 USDT</strong></div>
          </div>

          <label className="pm-terms">
            <input type="checkbox" checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} />
            <span>
              I understand that PerShare is a non-custodial software, that I am solely responsible for my legal/tax compliance, that I can lose my funds, and I accept the <a href="/terms/" target="_blank" rel="noreferrer">Terms</a> &amp; <a href="/risks/" target="_blank" rel="noreferrer">Risks</a>.
            </span>
          </label>

          <div className="pm-actions">
            <button type="button" className="pa-btn pa-btn-ghost" onClick={onClose} disabled={busy}>Cancel</button>
            <button type="submit" className="pa-btn pa-btn-primary" disabled={busy || !termsAccepted}>
              {isPending ? 'Confirm in your wallet…' : isConfirming ? 'Creating the pool…' : 'Create pool'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
