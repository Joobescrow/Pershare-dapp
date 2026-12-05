'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('FATAL REACT ERROR CAUGHT:', error);
  }, [error]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '75vh', padding: '24px', textAlign: 'center', background: 'var(--bg)', color: 'var(--text)' }}>
      <h2 style={{ fontSize: '26px', marginBottom: '16px', color: 'var(--red)' }}>Something went wrong</h2>
      <p style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.35)', padding: '16px', borderRadius: '12px', maxWidth: '600px', wordBreak: 'break-all', fontFamily: 'monospace', fontSize: '14px', marginBottom: '24px', color: 'var(--text)' }}>
        {error.message || JSON.stringify(error)}
      </p>
      <button onClick={() => reset()} className="ps-btn-primary">
        Try again
      </button>
    </div>
  );
}
