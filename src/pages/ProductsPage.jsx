import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import Seo from '../components/Seo';
import DotFigure from '../components/DotFigure';
import { wrap, h1Class, pillClass } from '../components/ServiceLayout';
import { SITE_URL } from '../config';

const categories = [
  { id: 'all', label: 'All' },
  { id: 'ai-tools', label: 'AI tools' },
  { id: 'dev-tools', label: 'Developer tools' },
  { id: 'finance', label: 'Business and finance' },
  { id: 'productivity', label: 'Productivity' },
  { id: 'leisure', label: 'Games and social' }
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Junglans Solutions products',
  itemListElement: projectsData.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.name,
    url: `${SITE_URL}/product/${p.slug}`
  }))
};

export default function ProductsPage() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState('project-5');

  const q = query.trim().toLowerCase();
  const visible = projectsData.filter(
    (p) =>
      (category === 'all' || p.category === category) &&
      (!q || [p.name, p.tagline, p.platform, p.summary, ...p.highlights].some((t) => t.toLowerCase().includes(q)))
  );

  const active = visible.find((p) => p.id === activeId) || visible[0];

  return (
    <div className="bg-white text-ink">
      <Seo
        path="/products"
        title="AI, Developer and Business Software"
        description={`Browse ${projectsData.length} software products designed by Junglans Solutions, including AI tools, developer tools, finance apps and team productivity software.`}
        keywords="Junglans products, AI tools, developer tools, TalkToDB, JunglansChat, Junglans IDE"
        jsonLd={jsonLd}
      />

      <div className={`${wrap} pt-10 sm:pt-16 pb-20 sm:pb-32`}>
        <h1 className={h1Class}>AI and business software, made here.</h1>
        <p className="mt-7 text-lg sm:text-xl text-body leading-relaxed max-w-lg">
          {projectsData.length} products designed by Junglans Solutions for developers, teams and everyday use. Pick one to see what it does.
        </p>

        <div id="showcase" className="mt-10 sm:mt-14 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {categories.map((c) => (
              <button key={c.id} type="button" aria-pressed={category === c.id} onClick={() => setCategory(c.id)} className={pillClass(category === c.id)}>{c.label}</button>
            ))}
          </div>
          <input
            type="search"
            aria-label="Search products"
            placeholder="Search products"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="editorial-input !rounded-full h-12 px-5 text-base w-full sm:w-80"
          />
        </div>

        <p className="sr-only" role="status">{visible.length} products shown</p>

        {!active ? (
          <div className="mt-14">
            <p className="text-2xl text-ink">No products match that search.</p>
            <button type="button" onClick={() => { setQuery(''); setCategory('all'); }} className="btn btn-secondary mt-6">Show all products</button>
          </div>
        ) : (
          <div className="mt-10 sm:mt-14 grid lg:grid-cols-12 gap-12">
            <ul className="lg:col-span-7 min-w-0 grid grid-cols-2 sm:grid-cols-3 lg:block gap-3 content-start">
              {visible.map((p) => (
                <li key={p.id} className="min-w-0">
                  <Link
                    to={`/product/${p.slug}`}
                    onPointerEnter={() => setActiveId(p.id)}
                    onFocus={() => setActiveId(p.id)}
                    className="press group flex flex-col h-full rounded-3xl bg-surface-card p-4 sm:p-6 lg:block lg:rounded-none lg:bg-transparent lg:p-0 lg:py-2.5"
                  >
                    <span aria-hidden="true" className="lg:hidden text-primary-deep mb-8 [&>svg]:w-12 [&>svg]:h-12" dangerouslySetInnerHTML={{ __html: p.iconSvg }} />
                    <h2 className={`text-lg sm:text-xl lg:text-4xl xl:text-5xl leading-[1.12] break-words transition-colors ${p.id === active.id ? 'lg:text-primary-deep' : 'text-ink'}`}>{p.name}</h2>
                    <p className="mt-1.5 text-sm sm:text-base text-body leading-snug lg:sr-only">{p.tagline}</p>
                    {p.status && <p className="mt-2 text-sm font-semibold text-primary-deep lg:sr-only">{p.status}</p>}
                  </Link>
                </li>
              ))}
            </ul>

            <div aria-hidden="true" className="hidden lg:block lg:col-span-5 min-w-0">
              <div className="sticky top-24">
                <DotFigure shape={active.iconSvg} className="aspect-square max-h-[calc(100svh-22rem)] min-h-64 cursor-pointer" />
                <div className="mt-6 min-h-44">
                  <p className="font-heading text-2xl xl:text-3xl leading-[1.12] text-ink text-balance">{active.tagline}</p>
                  <p className="mt-3 text-base text-body leading-relaxed">{active.summary}</p>
                  {active.status && <p className="mt-3 text-base font-semibold text-primary-deep">{active.status}</p>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
