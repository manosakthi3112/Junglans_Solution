import React from 'react';
import { Link } from 'react-router-dom';
import Seo from './Seo';
import FaqSection from './FaqSection';
import ContactBand from './ContactBand';
import DotFigure from './DotFigure';
import { SITE_URL } from '../config';

export const wrap = 'max-w-[88rem] mx-auto px-5 sm:px-8 lg:px-12';
export const h1Class = 'text-[2.9rem] min-[400px]:text-6xl sm:text-7xl xl:text-[6.5rem] leading-[0.94] tracking-[-0.045em] text-ink';
export const h2Class = 'text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-ink text-balance';
export const textLink = 'font-semibold text-primary-deep underline underline-offset-[6px] decoration-2 decoration-hairline hover:decoration-primary-deep transition-colors';
export const pillClass = (on) => `press min-h-12 px-5 rounded-full text-base font-medium cursor-pointer ${on ? 'bg-primary-deep text-white' : 'bg-surface-card text-primary-deep hover:bg-surface-strong'}`;

const allServices = [
  { to: '/ai-software-development', title: 'AI software development', text: 'Assistants, agents and automations for your team.' },
  { to: '/enterprise-ai', title: 'Private AI', text: 'Models and document search on your own servers.' },
  { to: '/local-first-software', title: 'Local-first apps', text: 'Software that keeps working offline.' }
];

function buildJsonLd({ path, name, description, faqs }) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${SITE_URL}${path}#service`,
        name,
        serviceType: name,
        description,
        provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Junglans Solutions', url: SITE_URL },
        areaServed: ['India', 'Worldwide']
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}${path}#breadcrumbs`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}${path}#faq`,
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      }
    ]
  };
}

export function DetailList({ items }) {
  return (
    <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-24 gap-y-12 sm:gap-y-16">
      {items.map((item) => (
        <div key={item.title}>
          <h3 className="text-2xl sm:text-3xl leading-[1.12] text-ink text-balance">{item.title}</h3>
          <p className="mt-3 text-base sm:text-lg text-body leading-relaxed max-w-lg">{item.text}</p>
        </div>
      ))}
    </div>
  );
}

export default function ServiceLayout({ path, name, seo, heading, intro, shape, shapeLabel, demo, faqs, contact, children }) {
  return (
    <div className="bg-white text-ink overflow-x-clip">
      <Seo {...seo} path={path} jsonLd={buildJsonLd({ path, name, description: seo.description, faqs })} />

      <section className={`${wrap} grid lg:grid-cols-12 lg:gap-6 items-center pt-10 sm:pt-14 lg:pt-4 pb-16 lg:min-h-[calc(100svh-5rem)]`}>
        <div className="lg:col-span-7 min-w-0 relative z-10 pointer-events-none [&_a]:pointer-events-auto">
          <h1 className={h1Class}>{heading}</h1>
          <p className="mt-7 lg:mt-9 text-lg sm:text-xl text-body leading-relaxed max-w-md">{intro}</p>
          <Link to={`${path}#enquiry`} className="btn btn-primary mt-8">Discuss your project</Link>
        </div>
        <div className="lg:col-span-5 min-w-0 mt-10 lg:mt-0">
          <DotFigure shape={shape} label={shapeLabel} className="aspect-square max-h-[56svh] lg:max-h-none cursor-pointer" />
        </div>
      </section>

      <section className="bg-surface-card py-20 sm:py-32">
        <div className={`${wrap} grid lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-5 min-w-0">
            <h2 className={h2Class}>{demo.heading}</h2>
            <p className="mt-6 text-lg sm:text-xl text-body leading-relaxed max-w-md">{demo.text}</p>
          </div>
          <div className="lg:col-span-7 min-w-0">{demo.view}</div>
        </div>
      </section>

      {children}

      <div className={`${wrap} pb-12 sm:pb-20`}>
        <FaqSection heading="Common questions" items={faqs} />
      </div>

      <section className="bg-canvas-subtle">
        <div className={`${wrap} py-16 sm:py-24`}>
          <h2 className="sr-only">Other services</h2>
          <div className="grid md:grid-cols-2 gap-12">
            {allServices.filter((s) => s.to !== path).map((s) => (
              <Link key={s.to} to={s.to} className="group block">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl leading-[1.05] text-ink group-hover:text-primary-deep transition-colors text-balance">{s.title}</h3>
                <p className="mt-3 text-lg text-body">{s.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactBand key={path} id="enquiry" {...contact} />
    </div>
  );
}
