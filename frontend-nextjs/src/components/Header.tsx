'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LEARN_LINKS = [
  { href: '/how-pools-work', label: 'How it works' },
  { href: '/whitepaper', label: 'Whitepaper' },
  { href: '/security', label: 'Security' },
  { href: '/roadmap', label: 'Roadmap' },
  { href: '/faq', label: 'FAQ' },
  { href: '/risks', label: 'Risks' },
];

const JOOB_ECOSYSTEM_URL = 'https://www.joobescrow.com';
const TELEGRAM_GROUP_URL = 'https://t.me/joobescrow_group';
const X_URL = 'https://x.com/JoobEscrow';

function usePageMenu(): [boolean, (value: boolean) => void] {
  const pathname = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const setOpen = useCallback((v: boolean) => setOpenOn(v ? pathname : null), [pathname]);
  return [openOn === pathname, setOpen];
}

function useDismiss(
  open: boolean,
  setOpen: (value: boolean) => void,
  ref: React.RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!open) return undefined;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, setOpen, ref]);
}

function LearnMenu() {
  const [open, setOpen] = usePageMenu();
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(open, setOpen, ref);

  return (
    <div className="ps-learn" ref={ref}>
      <button
        type="button"
        className="ps-nav-link ps-learn-btn"
        aria-expanded={open}
        aria-controls="learn-menu"
        onClick={() => setOpen(!open)}
      >
        Learn <span aria-hidden="true">&#9662;</span>
      </button>
      {open && (
        <div id="learn-menu" className="ps-learn-menu">
          {LEARN_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="ps-learn-item"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

interface HeaderProps {
  walletSlot?: React.ReactNode;
  onConnectClick?: () => void;
  connecting?: boolean;
}

export function Header({ walletSlot, onConnectClick, connecting }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = usePageMenu();
  const headerRef = useRef<HTMLElement>(null);
  useDismiss(mobileOpen, setMobileOpen, headerRef);
  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="ps-header-bar">
      <header className="ps-header" ref={headerRef}>
        <Link href="/" className="ps-logo-link">
          <img
            src="/pershare_logo.svg"
            alt="PerShare logo"
            width={38}
            height={38}
            className="ps-logo-img"
          />
          <span className="ps-logo-text">
            Per<span style={{ color: '#22C55E' }}>Share</span>
          </span>
        </Link>

        <nav className="ps-nav-center" aria-label="Main">
          <LearnMenu />
          <a
            href={JOOB_ECOSYSTEM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ps-nav-link"
          >
            Joob ecosystem
          </a>
        </nav>

        <div className="ps-nav-right">
          <Link href="/app" prefetch={false} className="ps-launch-app">
            Launch App
            <span className="ps-launch-arrow" aria-hidden="true">&rarr;</span>
          </Link>

          {walletSlot ? (
            walletSlot
          ) : (
            <button type="button" onClick={onConnectClick} className="ps-wallet-btn">
              {connecting ? 'Loading...' : 'Connect Wallet'}
            </button>
          )}

          <button
            type="button"
            className="ps-burger"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <span aria-hidden="true">{mobileOpen ? '✕' : '☰'}</span>
          </button>
        </div>

        {mobileOpen && (
          <nav id="mobile-menu" className="ps-mobile-menu" aria-label="Mobile">
            <Link
              href="/app"
              prefetch={false}
              className="ps-mobile-link ps-mobile-link-hot"
              onClick={closeMobile}
            >
              Launch App
            </Link>
            <a
              href={JOOB_ECOSYSTEM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ps-mobile-link"
              onClick={closeMobile}
            >
              Joob ecosystem
            </a>

            <span className="ps-mobile-group">Learn</span>
            {LEARN_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="ps-mobile-link"
                onClick={closeMobile}
              >
                {item.label}
              </Link>
            ))}

            <div className="ps-mobile-socials">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ps-mobile-link"
                onClick={closeMobile}
              >
                Telegram
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ps-mobile-link"
                onClick={closeMobile}
              >
                X
              </a>
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
