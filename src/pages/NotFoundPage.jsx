import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { wrap } from '../components/ServiceLayout';

export default function NotFoundPage() {
  return (
    <div className={`${wrap} min-h-[60vh] py-20 sm:py-28`}>
      <Seo path="/404" title="Page Not Found" description="We couldn’t find that page. Go to the Junglans Solutions homepage or browse our products." noIndex />
      <h1 className="text-4xl sm:text-6xl leading-[1.04] text-ink">We couldn’t find that page</h1>
      <p className="mt-5 text-lg text-body max-w-xl leading-relaxed">The link may be old or mistyped. These pages should help you find your way.</p>
      <div className="mt-9 flex flex-col sm:flex-row gap-3">
        <Link to="/" className="btn btn-primary">Go to the homepage</Link>
        <Link to="/products" className="btn btn-secondary">See our products</Link>
        <Link to="/contact" className="btn btn-secondary">Contact us</Link>
      </div>
    </div>
  );
}
