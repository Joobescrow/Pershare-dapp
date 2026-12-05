import React from 'react';
import { PageShell } from '../../components/PageShell';
import { ImportantNotice } from '../../components/ImportantNotice';

const TERMS_SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing and using the PerShare website and smart contracts, you agree to these Terms of Use. If you do not agree with these terms, please do not use the interface or contracts.',
  },
  {
    title: '2. Decentralized Protocol ("As Is")',
    body: 'We provide a web interface to interact with decentralized smart contracts on BNB Smart Chain. The software is provided "as is" and "as available" without warranties of any kind. Blockchain transactions are irreversible and carry inherent technical risks.',
  },
  {
    title: '3. Software Tool Only',
    body: 'PerShare is a non-custodial software tool for coordinating collective transactions. We do not provide financial, investment, or legal advice, and we are not responsible for the outcome of any external purchase, service, or pool.',
  },
  {
    title: '4. User Responsibilities',
    body: 'You are solely responsible for safeguarding your cryptographic wallets and private keys. If you lose access to your wallet, we cannot recover your funds, deposits, or token claims.',
  },
  {
    title: '5. Eligibility & Restricted Jurisdictions',
    body: 'You confirm that you have the capacity to use this software in your location. PerShare is not intended for persons located in jurisdictions where such use would be illegal or restricted.',
  },
  {
    title: '6. Non-Custodial Architecture',
    body: 'PerShare operates through autonomous smart contracts on BNB Chain. We do not take possession of user assets, do not execute deals on your behalf, and do not guarantee any pool outcome. Protocol fees apply strictly as software usage fees on completed pool transfers.',
  },
  {
    title: '7. Independent Responsibility',
    body: 'You are solely responsible for verifying destinations, evaluating counterparties, and handling any obligations applicable to your own activity.',
  },
  {
    title: '8. Protocol Availability, Upgrades & Pause',
    body: 'To help protect users, our smart contracts include an administrative pause controlled by the JoobEscrow 3/5 Safe multisig that may temporarily halt contract actions if a critical vulnerability is detected. While paused, deposits, validations, transfers, and refunds may be delayed. This mechanism can never redirect or seize user funds.',
  },
];

export default function Terms() {
  return (
    <PageShell
      eyebrow="Documentation"
      title="Terms of Use"
      subtitle="General conditions for accessing the PerShare web interface and interacting with our BNB Chain smart contracts."
    >
      <ImportantNotice />
      {TERMS_SECTIONS.map((sec) => (
        <section key={sec.title} className="ps-card-static">
          <h2 style={{ fontSize: '19px', fontWeight: 700, color: '#F4F7F5', marginBottom: '10px' }}>
            {sec.title}
          </h2>
          <p style={{ color: 'var(--muted)', margin: 0 }}>{sec.body}</p>
        </section>
      ))}
    </PageShell>
  );
}
