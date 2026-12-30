import React from 'react';
import Seo from '../components/Seo';
import ProjectInquiryForm from '../components/ProjectInquiryForm';
import { SITE_URL, CONTACT_EMAIL } from '../config';

const next = [
  { title: 'We read your message', text: 'If something isn’t clear, we’ll reply with a few questions.' },
  { title: 'We talk it through', text: 'You explain the problem and we suggest ways to approach it.' },
  { title: 'We agree the scope', text: 'You see what we’d build, and discuss budget and timing, before any work starts.' }
];

const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Junglans Solutions',
    url: `${SITE_URL}/contact`,
    mainEntity: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'Junglans Solutions',
      url: SITE_URL,
      email: CONTACT_EMAIL,
      address: { '@type': 'PostalAddress', addressLocality: 'Coimbatore', addressRegion: 'Tamil Nadu', addressCountry: 'IN' }
    }
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` }
    ]
  }
];

const mailLink = 'text-lg font-medium text-primary-deep underline underline-offset-4 break-all';

export default function ContactPage() {
  return (
    <div className="bg-white text-ink">
      <Seo
        path="/contact"
        title="Contact Us About Your Software or AI Project"
        description="Tell Junglans Solutions about your AI, web or software project. Send us an email or use the short form. We’re based in Coimbatore, Tamil Nadu, India."
        keywords="contact Junglans Solutions, software company Coimbatore, AI development enquiry"
        jsonLd={jsonLd}
      />

      <section className="bg-canvas-subtle">
        <div className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-20 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <h1 className="text-[2.6rem] sm:text-6xl leading-[1.04] text-balance">Tell us about your project</h1>
            <p className="mt-6 text-lg sm:text-xl text-body leading-relaxed max-w-md">
              A few lines about the problem are enough to start. You don’t need a full specification.
            </p>
            <dl className="mt-10 space-y-6">
              <div>
                <dt className="text-base text-muted">Projects and products</dt>
                <dd className="mt-1"><a href={`mailto:${CONTACT_EMAIL}`} className={mailLink}>{CONTACT_EMAIL}</a></dd>
              </div>
              <div>
                <dt className="text-base text-muted">Report a security problem</dt>
                <dd className="mt-1"><a href="mailto:security@junglans.io" className={mailLink}>security@junglans.io</a></dd>
              </div>
              <div>
                <dt className="text-base text-muted">Where we are</dt>
                <dd className="mt-1 text-lg text-ink">Coimbatore, Tamil Nadu, India</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7 self-start bg-white border border-hairline rounded-xl p-6 sm:p-10">
            <ProjectInquiryForm />
          </div>
        </div>
      </section>

      <section className="max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <h2 className="text-3xl sm:text-4xl leading-[1.1]">What happens next</h2>
        <ol className="mt-10 grid md:grid-cols-3 gap-10">
          {next.map((s, i) => (
            <li key={s.title} className="border-t-2 border-primary-deep pt-5">
              <h3 className="text-xl">{i + 1}. {s.title}</h3>
              <p className="mt-2 text-base text-body leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
