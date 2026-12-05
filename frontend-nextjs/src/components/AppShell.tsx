'use client';

import React, { useState, useCallback } from 'react';
import { usePathname } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Header } from './Header';
import { Footer } from './Footer';
import { CookieConsent } from './CookieConsent';

const Web3Shell = dynamic(
  () => import('./Web3Shell').then((mod) => mod.Web3Shell),
  { ssr: false }
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || '/';
  const isAppRoute = pathname.startsWith('/app') || pathname.startsWith('/share');

  const [web3Requested, setWeb3Requested] = useState(false);
  const [autoOpen, setAutoOpen] = useState(false);

  const handleConnectClick = useCallback(() => {
    setWeb3Requested(true);
    setAutoOpen(true);
  }, []);

  const handleAutoOpened = useCallback(() => {
    setAutoOpen(false);
  }, []);

  if (isAppRoute || web3Requested) {
    return (
      <Web3Shell autoOpen={autoOpen} onAutoOpened={handleAutoOpened}>
        {children}
      </Web3Shell>
    );
  }

  return (
    <>
      <Header onConnectClick={handleConnectClick} />
      {children}
      <Footer />
      <CookieConsent />
    </>
  );
}
