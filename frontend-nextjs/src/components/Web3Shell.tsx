'use client';

import React, { useEffect } from 'react';
import { useAppKit } from '@reown/appkit/react';
import { useAccount, useDisconnect } from 'wagmi';
import { Toaster } from 'sonner';
import { Providers } from '../app/providers';
import { Header } from './Header';
import { Footer } from './Footer';
import { CookieConsent } from './CookieConsent';

function ConnectedWalletButton({
  autoOpen,
  onAutoOpened,
}: {
  autoOpen: boolean;
  onAutoOpened: () => void;
}) {
  const { open } = useAppKit();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    if (autoOpen) {
      open();
      onAutoOpened();
    }
  }, [autoOpen, open, onAutoOpened]);

  if (!isConnected) {
    return (
      <button
        type="button"
        onClick={() => open()}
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
        Connect Wallet
      </button>
    );
  }

  const shortAddress = address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '';

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <button
        type="button"
        onClick={() => open()}
        style={{
          background: '#0D1512',
          border: '1px solid rgba(34, 197, 94, 0.35)',
          color: '#F4F7F5',
          padding: '8px 14px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 700,
          transition: 'all 0.18s ease',
        }}
      >
        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
        {shortAddress}
      </button>

      <button
        type="button"
        onClick={() => disconnect()}
        style={{
          background: '#0D1512',
          border: '1px solid rgba(255, 255, 255, 0.12)',
          color: '#EF4444',
          width: '36px',
          height: '36px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          transition: 'all 0.18s ease',
        }}
        title="Disconnect"
        aria-label="Disconnect wallet"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      </button>
    </div>
  );
}

export function Web3Shell({
  children,
  autoOpen,
  onAutoOpened,
}: {
  children: React.ReactNode;
  autoOpen: boolean;
  onAutoOpened: () => void;
}) {
  return (
    <Providers>
      <Header
        walletSlot={
          <ConnectedWalletButton autoOpen={autoOpen} onAutoOpened={onAutoOpened} />
        }
      />
      {children}
      <Footer />
      <CookieConsent />
      <Toaster theme="dark" position="bottom-right" richColors />
    </Providers>
  );
}
