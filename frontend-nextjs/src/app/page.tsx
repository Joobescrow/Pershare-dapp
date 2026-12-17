import React from 'react';
import Link from 'next/link';
import { PoolFlowDiagram } from '../components/PoolFlowDiagram';

const CONTRACTS = [
  {
    name: 'Social Tier (0.5% fee)',
    address: '0x646D044703a80E424E20fe78d10ED624383Fa303',
  },
  {
    name: 'Standard Tier (1% fee)',
    address: '0x35B4BAf4Af02151A76e4e00eA3411EDe495f463a',
  },
  {
    name: 'Premium Tier (2% fee)',
    address: '0xCA962143652fC02476501f5d32901E5aaaC9F1aD',
  },
  {
    name: 'Safe 3/5 Owner & Fee Recipient',
    address: '0x872F979aa868145bE3c3A6EA787614BE2A18C7f7',
  },
];

const SHORT_FAQ = [
  {
    q: 'Who controls the pooled funds?',
    a: 'No single person holds custody. Funds remain locked inside our audited smart contract on BNB Chain until the group reaches its validation threshold. If consensus is not met before the deadline, every member withdraws their exact deposit independently.',
  },
  {
    q: 'What happens if the pool fails or expires?',
    a: 'If the target is not reached or the group does not validate before the deadline, the pool switches to refund mode. Every contributor claims a 100% refund of their USDT with zero protocol fee.',
  },
  {
    q: 'What fees does PerShare charge?',
    a: 'Creating a pool and contributing are free beyond standard BNB Chain network gas. A success fee (0.5% Social, 1% Standard, or 2% Premium) is deducted only when the group approves and releases funds to the destination.',
  },
  {
    q: 'Is there a PerShare token?',
    a: 'No. PerShare is part of the Joob ecosystem, which uses one single token: JOOB. JOOB will serve as the utility token for fee reductions across JoobEscrow and PerShare, governance, and staking.',
  },
  {
    q: 'How are returned tokens distributed?',
    a: 'When tokens are returned to the pool contract, our smart contract calculates each member share automatically using the formula totalReceived * yourDeposit / poolTotal. Members pull their share directly, including across multiple vesting tranches.',
  },
];

export default function Home() {
  return (
    <main>
      {/* 1. HERO */}
      <section
        style={{
          position: 'relative',
          padding: '76px 0 64px',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(ellipse 75% 55% at 50% -10%, rgba(34, 197, 94, 0.16), transparent 70%), radial-gradient(ellipse 40% 30% at 80% 10%, rgba(163, 230, 53, 0.08), transparent 65%)',
            pointerEvents: 'none',
          }}
        />

        <div className="ps-container" style={{ position: 'relative', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="ps-eyebrow-pill" style={{ marginBottom: '24px' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
            BNB Chain · Non-Custodial Group Pooling · Joob Ecosystem
          </div>

          <h1
            style={{
              fontSize: 'clamp(36px, 6vw, 66px)',
              fontWeight: 700,
              lineHeight: 1.07,
              maxWidth: '860px',
              marginBottom: '22px',
            }}
          >
            Pool funds as a group.{' '}
            <span className="ps-text-gradient">Pay only when the group agrees.</span>
          </h1>

          <p className="ps-lead" style={{ margin: '0 auto 36px', maxWidth: '670px' }}>
            We built PerShare on BNB Chain so up to 50 members can fund a shared goal together. The group validates before funds move; otherwise everyone receives an automatic full refund. If the goal returns tokens, our contract redistributes them pro-rata.
          </p>

          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '18px' }}>
            <Link href="/app" prefetch={false} className="ps-btn-primary" style={{ padding: '14px 30px', fontSize: '16px' }}>
              Launch App
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            <a href="#how-it-works" className="ps-btn-secondary" style={{ padding: '14px 28px', fontSize: '16px' }}>
              How it works
            </a>
          </div>
          <p style={{ margin: '0 0 40px', fontSize: '14px', color: 'var(--muted)' }}>
            New here? <a href="/app/?test=1" style={{ color: 'var(--lime)', fontWeight: 700 }}>Try the full flow with 0.5 USDT</a>, paid back to you minus the 1% fee.
          </p>

          {/* Trust & Metrics Strip */}
          <div className="ps-grid-4" style={{ width: '100%', maxWidth: '960px' }}>
            <div className="ps-card-static" style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '6px' }}>
                Group Size
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: '#F4F7F5' }}>
                Up to 50
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>members per pool</div>
            </div>

            <div className="ps-card-static" style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '6px' }}>
                Refund Protection
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: '#A3E635' }}>
                100%
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>automatic on failure</div>
            </div>

            <div className="ps-card-static" style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '6px' }}>
                Success Fee Only
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: '#F4F7F5' }}>
                0.5% - 2%
              </div>
              <div style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>zero fee on refunds</div>
            </div>

            <div className="ps-card-static" style={{ padding: '20px 16px', textAlign: 'center' }}>
              <div style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: '6px' }}>
                Security Audit
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700, color: '#22C55E' }}>
                SpyWolf
              </div>
              <a
                href="https://spywolf.co/audits/PerShare_Audit.pdf"
                target="_blank"
                rel="noreferrer"
                className="ps-link"
                style={{ fontSize: '12px', display: 'inline-block', marginTop: '2px' }}
              >
                Read PDF report
              </a>
            </div>
          </div>
          <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '13px', color: 'var(--muted)' }}>
            Featured on BSC News:{' '}
            <a
              href="https://bsc.news/sponsored/pershare-live-bnb-chain-group-pools"
              target="_blank"
              rel="noreferrer"
              className="ps-link"
            >
              Pool Money as a Group, Pay Only When the Group Agrees ↗
            </a>
          </p>
        </div>
      </section>

      {/* 2. THREE STEPS + N-TO-1 & N-TO-N FLOW DIAGRAMS */}
      <section id="how-it-works" className="ps-section ps-section-alt">
        <div className="ps-container">
          <div style={{ maxWidth: '680px', marginBottom: '44px' }}>
            <div className="ps-eyebrow">How PerShare works</div>
            <h2 className="ps-heading">Three steps from pooling to settlement</h2>
            <p className="ps-lead">
              Every rule is enforced on-chain on BNB Chain. No central treasurer, no manual spreadsheets, and no funds released without group consent.
            </p>
          </div>

          <div className="ps-grid-3">
            {/* Step 1 */}
            <div className="ps-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="ps-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </div>
                <span className="ps-mono" style={{ color: '#22C55E', fontWeight: 700 }}>STEP 01</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 700 }}>Create the pool</h3>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0 }}>
                Set the USDT target, expiration deadline, destination address, validation threshold, and the fixed list of up to 50 member wallets.
              </p>
            </div>

            {/* Step 2 */}
            <div className="ps-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="ps-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <span className="ps-mono" style={{ color: '#A3E635', fontWeight: 700 }}>STEP 02</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 700 }}>Fund together</h3>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0 }}>
                Members deposit USDT directly into our smart contract. Every contribution is recorded on-chain and stays locked until the group decides.
              </p>
            </div>

            {/* Step 3 */}
            <div className="ps-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div className="ps-icon-box">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <span className="ps-mono" style={{ color: '#BEF264', fontWeight: 700 }}>STEP 03</span>
              </div>
              <h3 style={{ fontSize: '21px', fontWeight: 700 }}>Validate or refund</h3>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0 }}>
                Once funded, members validate to send USDT to the destination. If the group disagrees or the deadline passes, everyone claims a 100% refund. If tokens return, each member pulls their pro-rata share.
              </p>
            </div>
          </div>

          {/* N-to-1 and N-to-N Visual Diagram */}
          <PoolFlowDiagram />

          <div style={{ marginTop: '28px' }}>
            <Link href="/how-pools-work" className="ps-link" style={{ fontSize: '15px' }}>
              Explore the full mechanics and Safe multisig workflow &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 3. USE CASES */}
      <section className="ps-section">
        <div className="ps-container">
          <div style={{ maxWidth: '680px', marginBottom: '44px' }}>
            <div className="ps-eyebrow">Use cases</div>
            <h2 className="ps-heading">Built for real collective coordination</h2>
            <p className="ps-lead">
              Whether a group is splitting a single invoice or coordinating a shared allocation, the same audited contract handles collection, validation, refunds, and redistribution.
            </p>
          </div>

          <div className="ps-grid-3">
            {/* Presale Purchase */}
            <div className="ps-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="ps-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Co-fund a presale purchase</h3>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0, flexGrow: 1 }}>
                Pool USDT across up to 50 wallets to meet a presale ticket threshold together. When the acquired tokens return to the contract, every contributor claims their exact pro-rata share across all vesting tranches.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '8px' }}>
                <span className="ps-tag">N-to-1 + N-to-N</span>
                <span className="ps-tag">Vesting-ready</span>
              </div>
            </div>

            {/* Shared Investment */}
            <div className="ps-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="ps-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Co-fund a group investment</h3>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0, flexGrow: 1 }}>
                Coordinate an OTC token lot or collective position without handing funds to a single wallet owner. Every contribution is fixed on-chain, and whatever comes back is shared pro-rata.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '8px' }}>
                <span className="ps-tag">Pro-rata split</span>
                <span className="ps-tag">No single custodian</span>
              </div>
            </div>

            {/* Service Payment */}
            <div className="ps-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="ps-icon-box">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
              <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Shared service payment</h3>
              <p style={{ color: 'var(--muted)', fontSize: '15px', margin: 0, flexGrow: 1 }}>
                Split the cost of an audit, contractor, marketing campaign, or bulk vendor order. The group validates and releases one clean USDT transfer with no token redistribution step required.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', paddingTop: '8px' }}>
                <span className="ps-tag">N-to-1 only</span>
                <span className="ps-tag">Direct payout</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SECURITY */}
      <section id="security" className="ps-section ps-section-alt">
        <div className="ps-container">
          <div style={{ maxWidth: '680px', marginBottom: '44px' }}>
            <div className="ps-eyebrow">Security &amp; transparency</div>
            <h2 className="ps-heading">Audited code, multisig governance, zero custody</h2>
            <p className="ps-lead">
              We designed PerShare so members rely on verifiable on-chain logic rather than promises. Every contract is deployed and verifiable on BNB Chain.
            </p>
          </div>

          <div className="ps-grid-3" style={{ marginBottom: '32px' }}>
            <div className="ps-card">
              <div className="ps-icon-box" style={{ marginBottom: '18px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px' }}>Audited by SpyWolf</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '14px' }}>
                Our BNB Chain smart contracts passed an independent SpyWolf audit with no critical vulnerabilities outstanding.
              </p>
              <a
                href="https://spywolf.co/audits/PerShare_Audit.pdf"
                target="_blank"
                rel="noreferrer"
                className="ps-link"
                style={{ fontSize: '14px' }}
              >
                View SpyWolf Audit (PDF) &rarr;
              </a>
            </div>

            <div className="ps-card">
              <div className="ps-icon-box" style={{ marginBottom: '18px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </div>
              <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px' }}>JoobEscrow Safe 3/5</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '14px' }}>
                Contract ownership and fee reception belong to the JoobEscrow 3/5 Safe multisig, eliminating single-key admin control.
              </p>
              <a
                href="https://bscscan.com/address/0x872F979aa868145bE3c3A6EA787614BE2A18C7f7"
                target="_blank"
                rel="noreferrer"
                className="ps-link"
                style={{ fontSize: '14px' }}
              >
                Inspect Safe on BscScan &rarr;
              </a>
            </div>

            <div className="ps-card">
              <div className="ps-icon-box" style={{ marginBottom: '18px' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px' }}>Non-custodial architecture</h3>
              <p style={{ color: 'var(--muted)', fontSize: '14px', marginBottom: '14px' }}>
                We never hold member funds. Fixed member lists, pull-based token claims, and a hermetic token registry isolate every pool.
              </p>
              <Link href="/security" className="ps-link" style={{ fontSize: '14px' }}>
                Security details &amp; risks &rarr;
              </Link>
            </div>
          </div>

          {/* Live Verified Contracts List */}
          <div className="ps-card-static">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '20px' }}>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>Live BNB Chain contracts</h3>
                <p style={{ color: 'var(--muted)', fontSize: '13px', margin: 0 }}>
                  Every deployed instance and the Safe 3/5 owner address can be verified directly on BscScan.
                </p>
              </div>
              <Link href="/risks" className="ps-link" style={{ fontSize: '13px' }}>
                Read Risks &amp; Disclaimers
              </Link>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {CONTRACTS.map((c) => (
                <div key={c.address} className="ps-contract-row">
                  <span style={{ fontWeight: 600, fontSize: '14px', color: '#F4F7F5' }}>{c.name}</span>
                  <a
                    href={`https://bscscan.com/address/${c.address}`}
                    target="_blank"
                    rel="noreferrer"
                    className="ps-mono ps-link"
                    style={{ fontSize: '13px' }}
                  >
                    {c.address}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. JOOB ECOSYSTEM */}
      <section className="ps-section">
        <div className="ps-container">
          <div className="ps-card-accent">
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '12px', marginBottom: '18px' }}>
              <div className="ps-eyebrow" style={{ marginBottom: 0 }}>The Joob ecosystem</div>
              <a
                href="https://www.joobescrow.com"
                target="_blank"
                rel="noreferrer"
                className="ps-link"
                style={{ fontSize: '14px' }}
              >
                Visit joobescrow.com &rarr;
              </a>
            </div>

            <h2 className="ps-heading" style={{ maxWidth: '720px' }}>
              Two complementary protocols. One ecosystem token.
            </h2>
            <p className="ps-lead" style={{ marginBottom: '32px', maxWidth: '760px' }}>
              PerShare and JoobEscrow are built together on BNB Chain to cover both individual and collective on-chain agreements under one unified utility token.
            </p>

            <div className="ps-grid-3" style={{ marginBottom: '28px' }}>
              <div style={{ background: 'rgba(5, 8, 10, 0.6)', border: '1px solid var(--border)', borderRadius: '14px', padding: '22px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#22C55E', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  1-to-1 Deals
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '8px' }}>JoobEscrow</h3>
                <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
                  Secures bilateral agreements between a client and a provider with funds locked on-chain until delivery and dispute protection.
                </p>
              </div>

              <div style={{ background: 'rgba(5, 8, 10, 0.6)', border: '1px solid rgba(34, 197, 94, 0.35)', borderRadius: '14px', padding: '22px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#A3E635', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  Group Payments
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '8px' }}>PerShare</h3>
                <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
                  Enables up to 50 members to pool funds, validate transfers together, claim full refunds on expiry, and split returned tokens pro-rata.
                </p>
              </div>

              <div style={{ background: 'rgba(5, 8, 10, 0.6)', border: '1px solid var(--border)', borderRadius: '14px', padding: '22px' }}>
                <div style={{ fontSize: '12px', fontWeight: 700, color: '#BEF264', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                  Single Token
                </div>
                <h3 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '8px' }}>JOOB Utility Token</h3>
                <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0 }}>
                  There is no separate PerShare token. JOOB will serve as the utility token for fee reductions across JoobEscrow and PerShare, governance, and staking.
                </p>
              </div>
            </div>

            {/* Planned Co-Funded Escrow Callout */}
            <div
              style={{
                background: 'rgba(5, 8, 10, 0.72)',
                border: '1px solid rgba(250, 204, 21, 0.28)',
                borderRadius: '14px',
                padding: '20px 22px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
              }}
            >
              <div style={{ maxWidth: '680px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <span className="ps-tag ps-tag-planned">Planned</span>
                  <strong style={{ fontSize: '16px', color: '#F4F7F5' }}>Co-funded Escrow (PerShare V2 + JoobEscrow V5)</strong>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0, lineHeight: 1.6 }}>
                  We are designing a direct bridge where a PerShare pool funds a JoobEscrow contract as one collective client, paying providers only on delivery and returning pro-rata refunds if cancelled or disputed. Planned for PerShare V2 and JoobEscrow V5, with a dedicated audit before launch.
                </p>
              </div>
              <Link href="/roadmap" className="ps-link" style={{ fontSize: '14px', whiteSpace: 'nowrap' }}>
                View Roadmap &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SHORT FAQ */}
      <section className="ps-section ps-section-alt">
        <div className="ps-container-narrow">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div className="ps-eyebrow">Quick answers</div>
            <h2 className="ps-heading">Frequently asked questions</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {SHORT_FAQ.map((item) => (
              <details key={item.q} className="ps-faq-item">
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

          <div style={{ textAlign: 'center', marginTop: '28px' }}>
            <Link href="/faq" className="ps-link" style={{ fontSize: '15px' }}>
              Read the full FAQ &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 7. FINAL CTA */}
      <section className="ps-section">
        <div className="ps-container">
          <div
            className="ps-card-accent"
            style={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '52px 24px',
            }}
          >
            <div className="ps-eyebrow">Ready on BNB Chain</div>
            <h2 className="ps-heading" style={{ maxWidth: '640px' }}>
              Launch a group pool in minutes
            </h2>
            <p className="ps-lead" style={{ marginBottom: '32px', maxWidth: '580px' }}>
              Connect your wallet, invite up to 50 members, and let audited smart contracts handle deposits, validation, refunds, and pro-rata distribution.
            </p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link href="/app" prefetch={false} className="ps-btn-primary" style={{ padding: '14px 32px', fontSize: '16px' }}>
                Launch App
              </Link>
              <Link href="/whitepaper" className="ps-btn-secondary" style={{ padding: '14px 28px', fontSize: '16px' }}>
                Read Whitepaper
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
