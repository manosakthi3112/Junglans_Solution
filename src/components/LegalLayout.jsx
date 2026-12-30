import React from 'react';
import Seo from './Seo';
import { wrap } from './ServiceLayout';
import { CONTACT_EMAIL, SITE_URL } from '../config';

export function ContactLink() {
  return <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-primary-deep underline underline-offset-4 break-all">{CONTACT_EMAIL}</a>;
}

export default function LegalLayout({ path, title, description, updated, intro, sections }) {
  return (
    <div className="bg-white text-ink">
      <Seo path={path} title={title} description={description} jsonLd={{ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url: `${SITE_URL}${path}` }} />
      <header className="bg-canvas-subtle">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="text-4xl sm:text-6xl leading-[1.04]">{title}</h1>
          <p className="mt-5 text-lg sm:text-xl text-body leading-relaxed max-w-2xl">{intro}</p>
          <p className="mt-5 text-base text-muted">Last updated {updated}</p>
        </div>
      </header>
      <div className={`${wrap} py-10 sm:py-14`}>
        {sections.map((s) => (
          <section key={s.title} className="grid lg:grid-cols-12 gap-3 lg:gap-12 border-b border-hairline last:border-b-0 py-9">
            <h2 className="lg:col-span-4 text-2xl leading-tight">{s.title}</h2>
            <div className="lg:col-span-8 max-w-2xl space-y-4 text-lg text-body leading-relaxed [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_li]:marker:text-primary-deep">{s.body}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
