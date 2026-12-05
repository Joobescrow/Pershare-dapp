import React from 'react';
import Link from 'next/link';

interface PageShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export function PageShell({ eyebrow, title, subtitle, children }: PageShellProps) {
  return (
    <main className="ps-page-main">
      <div className="ps-container-narrow">
        <header style={{ marginBottom: '44px' }}>
          <div className="ps-eyebrow">{eyebrow}</div>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 700, lineHeight: 1.12, marginBottom: '16px' }}>
            {title}
          </h1>
          <p className="ps-lead" style={{ maxWidth: '680px' }}>
            {subtitle}
          </p>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {children}
        </div>

        <div
          style={{
            marginTop: '56px',
            paddingTop: '28px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <Link href="/" className="ps-link" style={{ fontSize: '14px' }}>
            &larr; Back to Home
          </Link>
          <Link href="/app" prefetch={false} className="ps-btn-primary" style={{ padding: '10px 20px', fontSize: '14px' }}>
            Launch App
          </Link>
        </div>
      </div>
    </main>
  );
}
