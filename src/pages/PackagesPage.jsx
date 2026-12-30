import React from 'react';
import { Link } from 'react-router-dom';
import { packagesData } from '../data/packagesData';
import Seo from '../components/Seo';
import FaqSection from '../components/FaqSection';
import ArrowIcon from '../components/ArrowIcon';
import { wrap, h2Class } from '../components/ServiceLayout';
import { SITE_URL } from '../config';

const groups = [
  {
    id: 'analytics',
    title: 'Trail: website analytics',
    text: 'See how people use your site without sending their data to an analytics company. Events are saved in a database file on your own server.'
  },
  {
    id: 'ai',
    title: 'jung: a history of AI-written code',
    text: 'Keep a record of what your AI coding assistant changed, why it changed it and what it cost.'
  }
];

const faqs = [
  { q: 'Which Trail package should I install?', a: 'For React with Express or Next.js, install @junglans/trail. It includes both parts. For React with a Python server, install @junglans/trail-react and junglans-trail.' },
  { q: 'Are the packages free for commercial use?', a: 'Yes. All five are published under the MIT licence, which allows commercial use.' },
  { q: 'Do they send any data to Junglans?', a: 'Trail sends events only to the server address you set. jung keeps its history in your project folder unless you set up a remote.' },
  { q: 'Where can I get help?', a: 'Email us with the package name, its version and what went wrong. If you’d like us to set it up for you, tell us about your project.' }
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ItemList',
      name: 'Junglans packages',
      itemListElement: packagesData.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: `${SITE_URL}/packages/${p.slug}` }))
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    }
  ]
};

export default function PackagesPage() {
  return (
    <div className="bg-white text-ink overflow-x-clip">
      <Seo
        path="/packages"
        title="Free Packages for Developers on npm and PyPI"
        description="Free, MIT-licensed packages from Junglans Solutions: self-hosted website analytics for React, Node.js and Python, and a history of AI-written code."
        keywords="self-hosted analytics, React heatmap, FastAPI analytics, AI code attribution, npm, PyPI"
        jsonLd={jsonLd}
      />

      <section className="bg-canvas-subtle">
        <div className={`${wrap} py-14 sm:py-20`}>
          <h1 className="text-4xl sm:text-6xl leading-[1.04] max-w-3xl text-balance">Free packages for developers</h1>
          <p className="mt-5 text-lg sm:text-xl text-body leading-relaxed max-w-2xl">
            Five packages on npm and PyPI. They’re published under the MIT licence, so you can use them in your own projects at no cost.
          </p>
        </div>
      </section>

      {groups.map((g) => (
        <section key={g.id} className={`${wrap} pt-16 sm:pt-24 grid lg:grid-cols-12 gap-8 lg:gap-12`}>
          <div className="lg:col-span-4 min-w-0">
            <h2 className="text-3xl sm:text-4xl leading-[1.1]">{g.title}</h2>
            <p className="mt-4 text-base sm:text-lg text-body leading-relaxed">{g.text}</p>
          </div>
          <div className="lg:col-span-8 min-w-0 border-t border-hairline">
            {packagesData.filter((p) => p.group === g.id).map((p) => (
              <Link key={p.slug} to={`/packages/${p.slug}`} className="group flex items-center justify-between gap-6 border-b border-hairline py-7">
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl break-words group-hover:text-primary-deep transition-colors">{p.name}</h3>
                  <p className="mt-1.5 text-base sm:text-lg text-body leading-relaxed">{p.tagline}</p>
                  <p className="mt-2 text-sm text-muted">{p.registry}, version {p.version}. {p.runtime}.</p>
                </div>
                <ArrowIcon className="flex-shrink-0 text-primary-deep transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </section>
      ))}

      <div className={`${wrap} pt-10 sm:pt-16`}>
        <FaqSection heading="Common questions" items={faqs} />
      </div>

      <section className="bg-surface-card mt-8">
        <div className={`${wrap} py-16 sm:py-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8`}>
          <div>
            <h2 className={h2Class}>Want us to set it up?</h2>
            <p className="mt-4 text-lg text-body leading-relaxed max-w-xl">We can add these packages to your site or build something around them.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Discuss your project</Link>
        </div>
      </section>
    </div>
  );
}
