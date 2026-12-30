import React from 'react';
import { Link } from 'react-router-dom';
import LegalLayout, { ContactLink } from '../components/LegalLayout';

const ext = 'font-medium text-primary-deep underline underline-offset-4';

const sections = [
  {
    title: 'Agreeing to these terms',
    body: <p>By using junglans.in or a Junglans product, you agree to these terms. If you sign a separate agreement with us, that agreement comes first wherever the two differ.</p>
  },
  {
    title: 'Custom projects',
    body: <p>Work we do for you is covered by a written agreement that sets out the scope, price, ownership and support. Nothing on this website is a fixed offer or quote.</p>
  },
  {
    title: 'Our products',
    body: (
      <ul>
        <li>Unless we say otherwise, Junglans products belong to Junglans Solutions and need a licence from us.</li>
        <li>A licence is for one organisation and can’t be passed to another.</li>
        <li>You may not reverse engineer the encryption parts of our products without our written permission, except where the law allows it.</li>
      </ul>
    )
  },
  {
    title: 'Our open-source packages',
    body: <p>The <Link className={ext} to="/packages">packages on npm and PyPI</Link> are published under the MIT licence. That licence applies to them instead of the product terms above.</p>
  },
  {
    title: 'Using them fairly',
    body: (
      <ul>
        <li>Don’t use our products to break the law or handle unlawful content.</li>
        <li>Don’t try to get around licence checks or audit logs.</li>
      </ul>
    )
  },
  {
    title: 'No guarantee',
    body: (
      <>
        <p>This website, its articles and its documentation are provided as they are, without a warranty. Some products are in beta, in development or research projects, and their pages say so.</p>
        <p>Nothing on this site is financial, legal or medical advice. Any service level we promise will be in a signed agreement.</p>
      </>
    )
  },
  {
    title: 'Law and disputes',
    body: <p>These terms follow the laws of India. Disputes are handled by the courts in Chennai, Tamil Nadu.</p>
  },
  { title: 'Contact', body: <p>Questions about these terms? Email <ContactLink />.</p> }
];

export default function TermsPage() {
  return (
    <LegalLayout
      path="/terms"
      title="Terms of service"
      description="The terms for using the Junglans Solutions website, products and open-source packages, including licensing, fair use and governing law."
      updated="30 December 2026"
      intro="The rules for using our website, products and packages, in plain language."
      sections={sections}
    />
  );
}
