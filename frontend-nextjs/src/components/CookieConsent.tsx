'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('pershare_cookie_consent');
    if (!consent) {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('pershare_cookie_consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('pershare_cookie_consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        right: '20px',
        maxWidth: '760px',
        margin: '0 auto',
        background: '#0D1512',
        border: '1px solid rgba(34, 197, 94, 0.28)',
        padding: '22px 24px',
        borderRadius: '16px',
        boxShadow: '0 16px 48px rgba(0, 0, 0, 0.65)',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        zIndex: 9999,
      }}
    >
      <div>
        <h3 style={{ color: '#F4F7F5', fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>We value your privacy</h3>
        <p style={{ color: 'var(--muted)', fontSize: '14px', margin: 0, lineHeight: 1.55 }}>
          We use strictly necessary cookies and local storage to keep your wallet session active and save your interface preferences. We do not use tracking or advertising cookies. Read our{' '}
          <Link href="/privacy" className="ps-link">Privacy Policy</Link>.
        </p>
      </div>
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
        <button
          onClick={handleDecline}
          style={{
            background: 'transparent',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            color: 'var(--muted)',
            padding: '8px 16px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 600,
            fontSize: '13px',
          }}
        >
          Decline
        </button>
        <button
          onClick={handleAccept}
          style={{
            background: 'linear-gradient(135deg, #22C55E, #A3E635)',
            border: 'none',
            color: '#05080A',
            padding: '8px 18px',
            borderRadius: '10px',
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '13px',
          }}
        >
          Accept
        </button>
      </div>
    </div>
  );
}
