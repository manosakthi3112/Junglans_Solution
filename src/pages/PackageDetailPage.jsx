import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { packagesData } from '../data/packagesData';
import Seo from '../components/Seo';
import FaqSection from '../components/FaqSection';
import PackageCodeSnippet from '../components/PackageCodeSnippet';
import ArrowIcon from '../components/ArrowIcon';
import { DetailList, wrap, h2Class } from '../components/ServiceLayout';
import { SITE_URL } from '../config';

const code = 'font-mono text-sm sm:text-base text-ink break-words';

function buildJsonLd(pkg, path) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareSourceCode',
        name: pkg.name,
        description: pkg.summary,
        url: `${SITE_URL}${path}`,
        sameAs: pkg.registryUrl,
        version: pkg.version,
        license: 'https://opensource.org/license/mit',
        programmingLanguage: pkg.registry === 'npm' ? 'JavaScript' : 'Python',
        author: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Junglans Solutions', url: SITE_URL }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Packages', item: `${SITE_URL}/packages` },
          { '@type': 'ListItem', position: 3, name: pkg.name, item: `${SITE_URL}${path}` }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: pkg.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
      }
    ]
  };
}

function Reference({ title, children }) {
  return (
    <section className={`${wrap} pb-16 sm:pb-20`}>
      <h2 className="text-2xl sm:text-3xl mb-6">{title}</h2>
      <dl className="border-t border-hairline">{children}</dl>
    </section>
  );
}

export default function PackageDetailPage() {
  const { slug } = useParams();
  const pkg = packagesData.find((p) => p.slug === slug);
  const path = `/packages/${slug}`;

  if (!pkg) {
    return (
      <div className={`${wrap} min-h-[60vh] py-20 sm:py-28`}>
        <Seo path={path} title="Package Not Found" description="We couldn’t find that package. See all Junglans Solutions packages." noIndex />
        <h1 className="text-4xl sm:text-5xl">We couldn’t find that package</h1>
        <p className="mt-4 text-lg text-body">The link may be old or mistyped.</p>
        <Link to="/packages" className="btn btn-primary mt-8">See all packages</Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-ink overflow-x-clip">
      <Seo path={path} title={pkg.seoTitle || `${pkg.name}: ${pkg.tagline}`} description={pkg.seoDescription || pkg.summary} keywords={`${pkg.name}, ${pkg.registry} package, Junglans`} jsonLd={buildJsonLd(pkg, path)} />

      <section className="bg-canvas-subtle">
        <div className={`${wrap} pt-8 pb-14 sm:pb-20`}>
          <Link to="/packages" className="inline-flex items-center gap-2 py-2 text-base font-medium text-primary-deep hover:underline underline-offset-4">
            <ArrowIcon className="rotate-180" /> All packages
          </Link>
          <div className="mt-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="min-w-0">
              <h1 className="text-[2rem] sm:text-5xl leading-[1.06] break-words">{pkg.name}</h1>
              <p className="mt-4 text-xl sm:text-2xl font-medium text-primary-deep leading-snug">{pkg.tagline}</p>
              <p className="mt-5 text-lg text-body leading-relaxed max-w-xl">{pkg.summary}</p>
              <p className="mt-5 text-base text-muted">Version {pkg.version}. {pkg.runtime}. MIT licence.</p>
            </div>
            <div className="min-w-0">
              <PackageCodeSnippet key={`${slug}-install`} tabs={pkg.install} label="Package manager" />
              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a href={pkg.registryUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">View on {pkg.registry}</a>
                {pkg.productLink && <Link to={pkg.productLink} className="btn btn-secondary">About the product</Link>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 sm:py-24 grid lg:grid-cols-12 gap-8 lg:gap-12`}>
        <div className="lg:col-span-4 min-w-0">
          <h2 className="text-3xl sm:text-4xl leading-[1.1]">Get started</h2>
          <p className="mt-4 text-base sm:text-lg text-body leading-relaxed">Install the package, then use these examples as a starting point.</p>
        </div>
        <div className="lg:col-span-8 min-w-0">
          <PackageCodeSnippet key={`${slug}-examples`} tabs={pkg.examples} label="Example" />
        </div>
      </section>

      <section className="bg-surface-card">
        <div className={`${wrap} py-16 sm:py-20 grid lg:grid-cols-12 gap-6 lg:gap-12`}>
          <h2 className="lg:col-span-4 text-3xl sm:text-4xl leading-[1.1]">Before you use it</h2>
          <ul className="lg:col-span-8 space-y-4 list-disc pl-5 marker:text-primary-deep">
            {pkg.notes.map((n) => <li key={n} className="text-lg text-ink leading-relaxed">{n}</li>)}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-16 sm:py-24`}>
        <h2 className={`${h2Class} mb-10 sm:mb-12`}>What it does</h2>
        <DetailList items={pkg.features} />
      </section>

      {pkg.commands && (
        <Reference title="Commands">
          {pkg.commands.map((c) => (
            <div key={c.name} className="grid md:grid-cols-12 gap-1 md:gap-8 border-b border-hairline py-4">
              <dt className={`md:col-span-5 ${code}`}>{c.name}</dt>
              <dd className="md:col-span-7 text-base text-body">{c.desc}</dd>
            </div>
          ))}
        </Reference>
      )}

      {pkg.options && (
        <Reference title={pkg.optionsTitle || 'Settings'}>
          {pkg.options.map((o) => (
            <div key={o.name} className="grid md:grid-cols-12 gap-1 md:gap-8 border-b border-hairline py-4">
              <dt className={`md:col-span-5 ${code}`}>{o.name}</dt>
              <dd className="md:col-span-7 text-base text-body">{o.desc} <span className="text-muted">Default: {o.def}.</span></dd>
            </div>
          ))}
        </Reference>
      )}

      {pkg.endpoints && (
        <Reference title="Addresses it adds">
          {pkg.endpoints.map((e) => (
            <div key={e.path} className="grid md:grid-cols-12 gap-1 md:gap-8 border-b border-hairline py-4">
              <dt className={`md:col-span-5 min-w-0 ${code}`}><span className="text-primary-deep font-medium">{e.method}</span> {e.path}</dt>
              <dd className="md:col-span-7 text-base text-body">{e.desc}. <span className="text-muted">{e.key === 'Yes' ? 'Needs the admin key.' : 'Open to everyone.'}</span></dd>
            </div>
          ))}
        </Reference>
      )}

      <div className={`${wrap} pb-8 sm:pb-12`}>
        <FaqSection heading="Common questions" items={pkg.faq} />
      </div>

      <section className="bg-canvas-subtle">
        <div className={`${wrap} py-14 sm:py-16`}>
          <h2 className="text-2xl sm:text-3xl">Other packages</h2>
          <div className="mt-6 grid md:grid-cols-2 gap-x-12 border-t border-hairline">
            {packagesData.filter((p) => p.slug !== slug).map((p) => (
              <Link key={p.slug} to={`/packages/${p.slug}`} className="group block border-b border-hairline py-6 min-w-0">
                <h3 className="text-xl break-words group-hover:text-primary-deep transition-colors">{p.name}</h3>
                <p className="mt-1 text-base text-body">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
