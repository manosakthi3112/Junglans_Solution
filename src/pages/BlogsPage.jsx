import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import Seo from '../components/Seo';
import { wrap } from '../components/ServiceLayout';
import { topicOf, readMinutes, byNewest, displayDate, isoDate, authorName } from '../utils/blog';
import { SITE_URL } from '../config';

const posts = byNewest(blogsData);
const topics = ['All', ...new Set(posts.map(topicOf))];
const PAGE_SIZE = 12;

export default function BlogsPage() {
  const [topic, setTopic] = useState('All');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE_SIZE);

  const q = query.trim().toLowerCase();
  const matches = posts.filter(
    (p) =>
      (topic === 'All' || topicOf(p) === topic) &&
      (!q || [p.title, p.summary, authorName(p), ...(p.tags || [])].some((t) => t.toLowerCase().includes(q)))
  );
  const isFiltered = Boolean(q) || topic !== 'All';

  return (
    <div className="bg-white text-ink">
      <Seo
        path="/blogs"
        title="AI, Robotics and Software Guides"
        description="Technical articles from the Junglans Solutions team on machine learning, language models, robotics, security, and AR and VR."
        keywords="AI blog, machine learning guide, LLM evaluation, RAG, ROS 2, robotics blog"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Junglans Solutions blog',
          url: `${SITE_URL}/blogs`,
          publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Junglans Solutions', url: SITE_URL }
        }}
      />

      <div className={`${wrap} py-14 sm:py-20`}>
        <h1 className="text-4xl sm:text-6xl leading-[1.04]">AI, robotics and software guides</h1>
        <p className="mt-5 text-lg text-body leading-relaxed max-w-2xl">
          Written by the Junglans Solutions team. Most articles are technical and take a few minutes to read.
        </p>

        <div className="mt-10 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by topic">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={topic === t}
                onClick={() => { setTopic(t); setLimit(PAGE_SIZE); }}
                className={`h-11 px-4 rounded-lg border text-base font-medium cursor-pointer transition-colors ${
                  topic === t ? 'bg-primary-deep border-primary-deep text-white' : 'bg-white border-hairline text-body hover:bg-surface-card'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            type="search"
            aria-label="Search articles"
            placeholder="Search articles"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setLimit(PAGE_SIZE); }}
            className="editorial-input h-11 px-4 text-base w-full xl:w-72"
          />
        </div>

        <p className="sr-only" role="status">{matches.length} articles found</p>

        {matches.length === 0 ? (
          <div className="mt-10 border-t border-hairline py-12">
            <p className="text-lg text-body">No articles match that search.</p>
            <button type="button" onClick={() => { setQuery(''); setTopic('All'); }} className="btn btn-secondary mt-5">Show all articles</button>
          </div>
        ) : (
          <div className="mt-10 border-t border-hairline">
            {/* Every article stays in the page so search engines can find its link. */}
            {matches.map((p, i) => (
              <Link key={p.id} to={`/blog/${p.slug}`} hidden={i >= limit} className={`group border-b border-hairline py-7 md:grid-cols-12 gap-2 md:gap-8 ${i >= limit ? '' : 'grid'}`}>
                <p className="md:col-span-3 text-sm text-muted md:pt-1.5">
                  <span className="font-semibold text-primary-deep">{topicOf(p)}</span><br className="hidden md:block" />
                  <span className="md:hidden">, </span>
                  <time dateTime={isoDate(p)}>{displayDate(p)}</time>
                </p>
                <div className="md:col-span-9 min-w-0">
                  <h2 className="text-xl sm:text-2xl leading-snug break-words group-hover:text-primary-deep transition-colors">{p.title}</h2>
                  <p className="mt-2 text-base text-body leading-relaxed max-w-3xl">{p.summary}</p>
                  <p className="mt-3 text-sm text-muted">{authorName(p)}, {readMinutes(p)} min read</p>
                </div>
              </Link>
            ))}
          </div>
        )}

        {matches.length > limit && (
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setLimit(limit + PAGE_SIZE)} className="btn btn-secondary">Show more articles</button>
            <p className="text-base text-muted">Showing {limit} of {matches.length}{isFiltered ? ' matching' : ''} articles</p>
          </div>
        )}
      </div>
    </div>
  );
}
