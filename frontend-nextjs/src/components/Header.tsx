'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const NAV_LINKS = [
  { href: '/how-pools-work', label: 'How it works' },
  { href: '/security', label: 'Security' },
  { href: '/whitepaper', label: 'Whitepaper' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/faq', label: 'FAQ' },
];

interface HeaderProps {
  walletSlot?: React.ReactNode;
  onConnectClick?: () => void;
  connecting?: boolean;
}

export function Header({ walletSlot, onConnectClick, connecting }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(5, 8, 10, 0.96)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div
        className="ps-container"
        style={{
          height: '76px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        {/* Left: Brand + Ecosystem Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', minWidth: 0 }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none', flexShrink: 0 }}>
            <img src="/pershare_logo.svg" alt="PerShare logo" width={36} height={36} style={{ width: '36px', height: '36px', display: 'block' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '21px', fontWeight: 700, color: '#F4F7F5', letterSpacing: '-0.02em' }}>
              Per<span style={{ color: '#22C55E' }}>Share</span>
            </span>
          </Link>

          <a
            href="https://www.joobescrow.com"
            target="_blank"
            rel="noreferrer"
            className="ps-eco-badge-desktop"
            style={{
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#BEF264',
              background: 'rgba(34, 197, 94, 0.08)',
              border: '1px solid rgba(34, 197, 94, 0.24)',
              borderRadius: '999px',
              padding: '4px 11px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
            Part of the Joob ecosystem
          </a>
        </div>

        {/* Center: Desktop Nav */}
        <nav className="ps-desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="ps-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Launch App + Wallet + Mobile Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <Link
            href="/app"
            prefetch={false}
            className="ps-desktop-nav ps-btn-primary"
            style={{ padding: '9px 18px', fontSize: '13px', borderRadius: '10px' }}
          >
            Launch App
          </Link>

          {walletSlot ? (
            walletSlot
          ) : (
            <button
              type="button"
              onClick={onConnectClick}
              style={{
                background: 'rgba(34, 197, 94, 0.14)',
                color: '#BEF264',
                border: '1px solid rgba(34, 197, 94, 0.42)',
                padding: '9px 16px',
                borderRadius: '10px',
                cursor: 'pointer',
                fontSize: '13px',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                transition: 'all 0.18s ease',
              }}
            >
              {connecting ? 'Loading...' : 'Connect Wallet'}
            </button>
          )}

          <button
            type="button"
            className="ps-mobile-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              background: '#0D1512',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              borderRadius: '10px',
              color: '#F4F7F5',
              cursor: 'pointer',
            }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 6h18" />
                  <path d="M3 12h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            background: '#070C09',
            padding: '16px 20px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                color: '#E4ECE7',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: 500,
                padding: '10px 8px',
                borderRadius: '8px',
              }}
            >
              {item.label}
            </Link>
          ))}

          <a
            href="https://www.joobescrow.com"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            style={{
              color: '#A3E635',
              textDecoration: 'none',
              fontSize: '14px',
              fontWeight: 600,
              padding: '10px 8px',
            }}
          >
            Part of the Joob ecosystem (joobescrow.com)
          </a>

          <Link
            href="/app"
            prefetch={false}
            onClick={() => setMenuOpen(false)}
            className="ps-btn-primary"
            style={{ marginTop: '8px', width: '100%' }}
          >
            Launch App
          </Link>
        </div>
      )}
    </header>
  );
}
