import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="ps-footer">
      <div className="ps-footer-grid">
        <div className="ps-footer-brand">
          <Link href="/" className="ps-footer-logo">
            <img src="/pershare_logo.svg" alt="" width={32} height={32} />
            <span>
              Per<span style={{ color: '#22C55E' }}>Share</span>
            </span>
          </Link>
          <p className="ps-footer-tagline">
            Pool funds as a group. Funds move only when the group agrees, or everyone is refunded.
          </p>
        </div>

        <div className="ps-footer-col">
          <h3>Product</h3>
          <Link href="/app" prefetch={false}>Launch App</Link>
          <Link href="/how-pools-work">How Pools Work</Link>
          <Link href="/security">Security &amp; contracts</Link>
          <a href="https://spywolf.co/audits/PerShare_Audit.pdf" target="_blank" rel="noopener noreferrer">
            SpyWolf audit (PDF)
          </a>
        </div>

        <div className="ps-footer-col">
          <h3>Learn</h3>
          <Link href="/whitepaper">Whitepaper</Link>
          <Link href="/roadmap">Roadmap</Link>
          <Link href="/faq">FAQ</Link>
          <a href="https://www.joobescrow.com" target="_blank" rel="noopener noreferrer">
            Joob ecosystem
          </a>
        </div>

        <div className="ps-footer-col">
          <h3>Community</h3>
          <a href="https://t.me/joobescrow_channel" target="_blank" rel="noopener noreferrer">
            Telegram announcements
          </a>
          <a href="https://t.me/joobescrow_group" target="_blank" rel="noopener noreferrer">
            Telegram group
          </a>
          <a href="https://x.com/JoobEscrow" target="_blank" rel="noopener noreferrer">
            X
          </a>
          <a href="mailto:contact@pershare.org" title="contact@pershare.org">
            Email
          </a>
        </div>
      </div>

      <div className="ps-footer-bottom">
        <nav className="ps-footer-legal" aria-label="Legal">
          <Link href="/terms">Terms</Link>
          <Link href="/risks">Risks</Link>
          <Link href="/privacy">Privacy</Link>
        </nav>
        <span>&copy; {new Date().getFullYear()} PerShare &middot; Part of the Joob ecosystem &middot; Built on BNB Chain</span>
      </div>
    </footer>
  );
}
