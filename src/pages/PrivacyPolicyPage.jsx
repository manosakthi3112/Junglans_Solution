import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout, { ContactLink } from '../components/LegalLayout';

const ext = 'font-medium text-primary-deep underline underline-offset-4';

// This page must match what the site really does. If analytics, fonts, hosting or the form change, update it.
const sections = [
  {
    title: 'When you contact us',
    body: (
      <>
        <p>Our enquiry form opens a draft in your own email app. Nothing reaches us until you press send.</p>
        <p>We then have your email address and whatever you wrote, such as your name, company and project details. We use it to reply to you and to discuss the work.</p>
      </>
    )
  },
  {
    title: 'When you visit the site',
    body: (
      <>
        <p>We use Google Analytics to see which pages people visit. It starts when a page opens and sets cookies in your browser. Google receives details such as the pages you view, your type of device and your approximate location.</p>
        <p>
          You can block it with your browser’s cookie settings or with Google’s{' '}
          <a className={ext} href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">opt-out add-on</a>. The site works without it.
        </p>
      </>
    )
  },
  {
    title: 'Other companies involved',
    body: (
      <ul>
        <li>Vercel hosts this site and handles technical details such as your IP address in order to deliver it.</li>
        <li>Google Fonts supplies the typefaces, so your browser contacts Google to download them.</li>
        <li>Google provides the analytics described above.</li>
      </ul>
    )
  },
  {
    title: 'What we don’t do',
    body: (
      <ul>
        <li>We don’t sell your information.</li>
        <li>We don’t show adverts on this site.</li>
        <li>We don’t record your screen or what you type.</li>
      </ul>
    )
  },
  {
    title: 'Our products',
    body: (
      <>
        <p>This policy covers the website. Our products handle data in different ways: some keep everything on your device, and others use a server or an AI service that you choose.</p>
        <p>Our <Link className={ext} to="/products">product pages</Link> cover the main points. Ask us if you want to know exactly where a product keeps data.</p>
      </>
    )
  },
  {
    title: 'How long we keep emails',
    body: <p>We keep emails for as long as we need them to work with you or to meet a legal duty.</p>
  },
  {
    title: 'Your choices',
    body: (
      <>
        <p>You can ask to see, correct, delete or get a copy of the information we hold about you. Email <ContactLink /> and we’ll reply within 30 days.</p>
      </>
    )
  },
  {
    title: 'Contact',
    body: <p>For any question about privacy, write to Junglans Solutions, Coimbatore, Tamil Nadu, India, at <ContactLink />.</p>
  }
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      path="/privacy"
      title="Privacy policy"
      description="What information the Junglans Solutions website collects, why we use it, which other companies are involved and how to ask us to delete it."
      updated="30 December 2026"
      intro="What this website collects, why, and what you can ask us to do with it."
      sections={sections}
    />
  );
}
