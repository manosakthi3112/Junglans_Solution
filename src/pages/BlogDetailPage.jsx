import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import Seo from '../components/Seo';
import ArrowIcon from '../components/ArrowIcon';
import { wrap } from '../components/ServiceLayout';
import { parseMarkdown, headingsOf, MarkdownBlocks } from '../utils/markdown';
import { topicOf, readMinutes, byNewest, displayDate, isoDate, authorName } from '../utils/blog';
import { SITE_URL, SITE_OG_IMAGE } from '../config';
import { blogSeo } from '../data/blogSeo';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = blogsData.find((p) => p.slug === slug || p.id === slug);
  const blocks = useMemo(() => (post ? parseMarkdown(post.content) : []), [post]);

  if (!post) {
    return (
      <div className={`${wrap} min-h-[60vh] py-20 sm:py-28`}>
        <Seo path={`/blog/${slug}`} title="Article Not Found" description="We couldn’t find that article. Browse all articles from Junglans Solutions." noIndex />
        <h1 className="text-4xl sm:text-5xl text-ink">We couldn’t find that article</h1>
        <p className="mt-4 text-lg text-body">It may have moved, or the link may be mistyped.</p>
        <Link to="/blogs" className="btn btn-primary mt-8">See all articles</Link>
      </div>
    );
  }

  const path = `/blog/${post.slug}`;
  const headings = headingsOf(blocks);
  const related = byNewest(blogsData.filter((p) => p.id !== post.id && topicOf(p) === topicOf(post))).slice(0, 3);
  const [seoTitle, seoDescription] = blogSeo[post.slug] || [post.title, post.subtitle];
  const publisher = { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Junglans Solutions', url: SITE_URL };

  const contents = (
    <ul className="space-y-1">
      {headings.map((h) => (
        <li key={h.id}>
          <a href={`#${h.id}`} className="block py-1.5 text-base text-body leading-snug hover:text-primary-deep hover:underline underline-offset-4">{h.text}</a>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="bg-white text-ink">
      <Seo
        title={seoTitle}
        description={seoDescription}
        path={path}
        type="article"
        keywords={(post.tags || []).slice(0, 5).join(', ')}
        jsonLd={[{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: seoTitle,
          alternativeHeadline: post.title,
          description: seoDescription,
          image: SITE_OG_IMAGE,
          articleSection: topicOf(post),
          keywords: (post.tags || []).join(', '),
          url: `${SITE_URL}${path}`,
          mainEntityOfPage: `${SITE_URL}${path}`,
          datePublished: isoDate(post),
          inLanguage: 'en',
          author: post.author ? { '@type': 'Person', name: post.author.name, url: `${SITE_URL}/team`, worksFor: { '@id': `${SITE_URL}/#organization` } } : publisher,
          publisher
        }, {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blogs` },
            { '@type': 'ListItem', position: 3, name: seoTitle, item: `${SITE_URL}${path}` }
          ]
        }]}
      />

      <header className="bg-canvas-subtle">
        <div className={`${wrap} pt-8 pb-12 sm:pb-16`}>
          <Link to="/blogs" className="inline-flex items-center gap-2 py-2 text-base font-medium text-primary-deep hover:underline underline-offset-4">
            <ArrowIcon className="rotate-180" /> All articles
          </Link>
          <h1 className="mt-8 max-w-4xl text-[1.9rem] sm:text-5xl leading-[1.1] break-words text-balance">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-lg sm:text-xl text-body leading-relaxed">{post.subtitle}</p>
          <p className="mt-6 text-base text-muted">
            {authorName(post)}. <time dateTime={isoDate(post)}>{displayDate(post)}</time>. {readMinutes(post)} min read.
          </p>
        </div>
      </header>

      <div className={`${wrap} py-10 sm:py-14 grid lg:grid-cols-12 gap-8 lg:gap-12 items-start`}>
        {headings.length > 1 && (
          <nav aria-label="In this article" className="lg:col-span-4 lg:order-2 lg:sticky lg:top-28 min-w-0">
            <details className="lg:hidden border-y border-hairline py-3">
              <summary className="cursor-pointer py-1 text-base font-semibold text-ink">In this article</summary>
              <div className="mt-2">{contents}</div>
            </details>
            <div className="hidden lg:block border-t border-hairline pt-5">
              <p className="mb-2 text-base font-semibold text-ink">In this article</p>
              {contents}
            </div>
          </nav>
        )}
        <article className="lg:col-span-8 min-w-0 max-w-[44rem] [&>*:first-child]:mt-0">
          <MarkdownBlocks blocks={blocks} />
        </article>
      </div>

      {related.length > 0 && (
        <section className="bg-canvas-subtle">
          <div className={`${wrap} py-14 sm:py-16`}>
            <h2 className="text-2xl sm:text-3xl">Read next</h2>
            <div className="mt-6 grid md:grid-cols-3 gap-x-10 border-t border-hairline">
              {related.map((p) => (
                <Link key={p.id} to={`/blog/${p.slug}`} className="group block min-w-0 border-b border-hairline md:border-b-0 py-6">
                  <h3 className="text-lg leading-snug break-words group-hover:text-primary-deep transition-colors">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{displayDate(p)}, {readMinutes(p)} min read</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-surface-card">
        <div className={`${wrap} py-14 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-6`}>
          <div>
            <h2 className="text-2xl sm:text-3xl">Working on something similar?</h2>
            <p className="mt-3 text-lg text-body">We build AI and custom software for businesses.</p>
          </div>
          <Link to="/contact" className="btn btn-primary">Discuss your project</Link>
        </div>
      </section>
    </div>
  );
}
