import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#040706',
        padding: '56px 0 40px',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        fontFamily: 'var(--font-body)',
        color: 'var(--text)',
      }}
    >
      <div className="ps-container" style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
        {/* Top Row: Brand + Navigation + Community */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '32px',
            alignItems: 'start',
          }}
        >
          {/* Brand Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
              <img src="/pershare_logo.svg" alt="PerShare logo" width={32} height={32} style={{ width: '32px', height: '32px' }} />
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '20px', fontWeight: 700, color: '#F4F7F5' }}>
                Per<span style={{ color: '#22C55E' }}>Share</span>
              </span>
            </Link>
            <p style={{ color: 'var(--muted)', fontSize: '14px', lineHeight: 1.6, maxWidth: '280px' }}>
              Non-custodial group pooling on BNB Chain. Pool funds together and release only on collective agreement.
            </p>
            <a
              href="https://www.joobescrow.com"
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#A3E635',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
                width: 'fit-content',
              }}
            >
              Part of the Joob ecosystem
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </a>
          </div>

          {/* Protocol Links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#F4F7F5', marginBottom: '4px' }}>
              Protocol
            </div>
            <Link href="/how-pools-work" className="ps-nav-link">How Pools Work</Link>
            <Link href="/whitepaper" className="ps-nav-link">Whitepaper</Link>
            <Link href="/roadmap" className="ps-nav-link">Roadmap</Link>
            <Link href="/faq" className="ps-nav-link">FAQ</Link>
          </div>

          {/* Security & Resources */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#F4F7F5', marginBottom: '4px' }}>
              Security &amp; Docs
            </div>
            <Link href="/security" className="ps-nav-link">Security &amp; Contracts</Link>
            <a href="https://spywolf.co/audits/PerShare_Audit.pdf" target="_blank" rel="noreferrer" className="ps-nav-link">
              SpyWolf Audit Report (PDF)
            </a>
            <Link href="/risks" className="ps-nav-link">Risks &amp; Disclaimers</Link>
            <Link href="/terms" className="ps-nav-link">Terms of Use</Link>
            <Link href="/privacy" className="ps-nav-link">Privacy Policy</Link>
          </div>

          {/* Joob Ecosystem Community */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#F4F7F5', marginBottom: '4px' }}>
              Joob Community
            </div>
            <a href="https://x.com/JoobEscrow" target="_blank" rel="noreferrer" className="ps-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 22.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              X (@JoobEscrow)
            </a>
            <a href="https://t.me/joobescrow_group" target="_blank" rel="noreferrer" className="ps-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4 20-7z" />
              </svg>
              Telegram Group
            </a>
            <a href="https://t.me/joobescrow_channel" target="_blank" rel="noreferrer" className="ps-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              Telegram Announcements
            </a>
            <a href="mailto:contact@pershare.org" className="ps-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              contact@pershare.org
            </a>
          </div>
        </div>

        {/* Existing Legal Disclaimer (kept verbatim) */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.07)',
            paddingTop: '24px',
            textAlign: 'center',
            maxWidth: '820px',
            margin: '0 auto',
          }}
        >
          <p style={{ color: 'var(--muted)', fontSize: '12px', lineHeight: 1.65, margin: 0 }}>
            PerShare is a free-to-use non-custodial software, not a regulated financial service or CASP. Nothing herein constitutes an offer, solicitation, or investment advice. Crypto-assets are volatile: you can lose everything. Use at your own risk.<br />
            <span style={{ opacity: 0.85 }}>Not intended for persons located in jurisdictions where such use would be illegal or restricted.</span>
          </p>
        </div>

        {/* Bottom Copyright */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            paddingTop: '20px',
            fontSize: '13px',
            color: 'var(--muted)',
          }}
        >
          <span>&copy; {new Date().getFullYear()} PerShare. All rights reserved.</span>
          <span>
            Part of the{' '}
            <a href="https://www.joobescrow.com" target="_blank" rel="noreferrer" className="ps-link">
              Joob ecosystem
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
