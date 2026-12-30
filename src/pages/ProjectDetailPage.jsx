import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import Seo from '../components/Seo';
import FaqSection from '../components/FaqSection';
import ContactBand from '../components/ContactBand';
import WorkShot from '../components/WorkShot';
import DotFigure from '../components/DotFigure';
import ArrowIcon from '../components/ArrowIcon';
import { DetailList, wrap, h2Class } from '../components/ServiceLayout';
import { SITE_URL } from '../config';

function buildJsonLd(product, path) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: product.name,
      applicationCategory: product.category === 'dev-tools' ? 'DeveloperApplication' : 'BusinessApplication',
      description: product.summary,
      url: product.liveUrl || `${SITE_URL}${path}`,
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Junglans Solutions', url: SITE_URL },
      featureList: product.features.map((f) => f.title)
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Products', item: `${SITE_URL}/products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: `${SITE_URL}${path}` }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: product.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    }
  ];
}

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const product = projectsData.find((p) => p.slug === slug);
  const path = `/product/${slug}`;

  if (!product) {
    return (
      <div className={`${wrap} min-h-[60vh] py-20 sm:py-28`}>
        <Seo path={path} title="Product Not Found" description="We couldn’t find that product. Browse all Junglans Solutions products." noIndex />
        <h1 className="text-4xl sm:text-5xl text-ink">We couldn’t find that product</h1>
        <p className="mt-4 text-lg text-body">The link may be old or mistyped.</p>
        <Link to="/products" className="btn btn-primary mt-8">See all products</Link>
      </div>
    );
  }

  const others = projectsData.filter((p) => p.id !== product.id && p.category === product.category);
  const related = [...others, ...projectsData.filter((p) => p.id !== product.id && !others.includes(p))].slice(0, 3);

  return (
    <div className="bg-white text-ink overflow-x-clip">
      <Seo
        title={product.seoTitle || `${product.name}: ${product.tagline}`}
        description={product.summary}
        path={path}
        keywords={product.seoKeywords}
        jsonLd={buildJsonLd(product, path)}
      />

      <section>
        <div className={`${wrap} pt-6 pb-16 sm:pb-24`}>
          <Link to="/products" className="inline-flex items-center gap-2 py-2 text-base font-medium text-primary-deep hover:underline underline-offset-4">
            <ArrowIcon className="rotate-180" /> All products
          </Link>
          <div className="mt-8 sm:mt-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="min-w-0">
              <h1 className="text-[2.5rem] min-[400px]:text-5xl sm:text-7xl xl:text-[5.5rem] leading-[0.96] tracking-[-0.04em] break-words text-balance">{product.name}</h1>
              <p className="mt-6 text-xl sm:text-2xl font-medium text-primary-deep leading-snug">{product.tagline}</p>
              <p className="mt-5 text-lg text-body leading-relaxed max-w-xl">{product.summary}</p>
              <p className="mt-5 text-base text-muted">
                {product.platform}{product.status && ". "}
                {product.status && <span className="font-semibold text-ink">{product.status}</span>}
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                {product.liveUrl && (
                  <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Open it in your browser</a>
                )}
                {product.packageLink && <Link to={product.packageLink} className="btn btn-primary">Install and read the docs</Link>}
                <Link to={`${path}#enquiry`} className={`btn ${product.liveUrl || product.packageLink ? 'btn-secondary' : 'btn-primary'}`}>Ask about this product</Link>
              </div>
            </div>
            <div className="min-w-0">
              {product.image ? (
                <div className="overflow-hidden rounded-3xl bg-surface-card">
                  <WorkShot image={product.image} eager sizes="(min-width: 1024px) 45vw, 100vw" alt={`${product.name} open in a browser`} />
                </div>
              ) : (
                <DotFigure shape={product.iconSvg} label={`The ${product.name} icon made of green dots`} className="aspect-square max-h-[48svh] lg:max-h-[36rem] cursor-pointer" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={`${wrap} py-16 sm:py-28`}>
        <h2 className={`${h2Class} mb-10 sm:mb-14`}>What it does</h2>
        <DetailList items={product.features.map((f) => ({ title: f.title, text: f.desc }))} />
      </section>

      <section className="bg-surface-card">
        <div className={`${wrap} py-20 sm:py-24`}>
          <h2 className={h2Class}>How it works</h2>
          <ol className="mt-10 sm:mt-14 grid md:grid-cols-3 gap-12">
            {product.howItWorks.map((s, i) => (
              <li key={s.step}>
                <span aria-hidden="true" className="font-heading text-6xl sm:text-7xl leading-none text-primary-deep">{i + 1}</span>
                <h3 className="mt-5 text-2xl leading-snug">{s.step}</h3>
                <p className="mt-2 text-base text-body leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${wrap} pt-20 sm:pt-24 pb-6 grid lg:grid-cols-12 gap-4 lg:gap-12`}>
        <h2 className="lg:col-span-4 text-3xl sm:text-4xl leading-[1.1]">Good to know</h2>
        <p className="lg:col-span-8 text-lg sm:text-xl text-ink leading-relaxed max-w-2xl">{product.note}</p>
      </section>

      <div className={`${wrap} pb-8 sm:pb-12`}>
        <FaqSection heading="Common questions" items={product.faq} />
      </div>

      <section className="bg-canvas-subtle">
        <div className={`${wrap} py-14 sm:py-16`}>
          <h2 className="sr-only">Other products</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="group block">
                <h3 className="text-2xl sm:text-3xl leading-[1.1] group-hover:text-primary-deep transition-colors">{p.name}</h3>
                <p className="mt-1.5 text-base text-body leading-relaxed">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactBand
        key={product.id}
        id="enquiry"
        heading={`Ask about ${product.name}`}
        text="Tell us how you’d like to use it. We’ll explain what it can do today and what would need to change for you."
        initialType="One of your products"
        initialDetails={`I’d like to know more about ${product.name}.\n`}
      />
    </div>
  );
}
