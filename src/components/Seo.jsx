import React, { useEffect } from 'react';
import { SITE_NAME, SITE_URL, SITE_OG_IMAGE, SITE_OG_IMAGE_WIDTH, SITE_OG_IMAGE_HEIGHT, SITE_OG_IMAGE_ALT, SITE_TITLE, SITE_DESCRIPTION } from '../config';

function updateOrCreateMeta(attrName, attrVal, content) {
  if (typeof document === 'undefined') return;
  const selector = `meta[${attrName}="${attrVal}"]`;
  const existing = document.head.querySelectorAll(selector);
  if (existing.length > 1) {
    for (let i = 1; i < existing.length; i++) existing[i].remove();
  }
  const el = existing[0] || document.createElement('meta');
  el.setAttribute(attrName, attrVal);
  el.setAttribute('content', content);
  if (!existing[0]) document.head.appendChild(el);
}

function updateOrCreateCanonical(href) {
  if (typeof document === 'undefined') return;
  const existing = document.head.querySelectorAll('link[rel="canonical"]');
  if (existing.length > 1) {
    for (let i = 1; i < existing.length; i++) existing[i].remove();
  }
  const el = existing[0] || document.createElement('link');
  el.setAttribute('rel', 'canonical');
  el.setAttribute('href', href);
  if (!existing[0]) document.head.appendChild(el);
}

function updateOrCreateJsonLd(data) {
  if (typeof document === 'undefined') return;
  const existing = document.head.querySelectorAll('script[type="application/ld+json"]');
  if (existing.length > 1) {
    for (let i = 1; i < existing.length; i++) existing[i].remove();
  }
  if (!data) {
    if (existing[0]) existing[0].remove();
    return;
  }
  const el = existing[0] || document.createElement('script');
  el.setAttribute('type', 'application/ld+json');
  el.textContent = JSON.stringify(data);
  if (!existing[0]) document.head.appendChild(el);
}

export default function Seo({
  title = SITE_TITLE,
  description = SITE_DESCRIPTION,
  path = '/',
  type = 'website',
  ogImage = SITE_OG_IMAGE,
  ogImageWidth = SITE_OG_IMAGE_WIDTH,
  ogImageHeight = SITE_OG_IMAGE_HEIGHT,
  ogImageAlt = SITE_OG_IMAGE_ALT,
  keywords,
  jsonLd,
  noIndex = false,
}) {
  const canonical = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/+$/, '')}`;
  // Google cuts titles off at roughly 60 characters, so the company name is added only when it fits
  const branded = `${title} | ${SITE_NAME}`;
  const fullTitle = title.includes(SITE_NAME) || branded.length > 60 ? title : branded;
  // robots.txt controls crawling; noindex controls indexing — per Google docs, never use Disallow to hide from index
  const robotsContent = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  useEffect(() => {
    // 1. Title
    document.title = fullTitle;

    // 2. Canonical (strictly 1 tag)
    updateOrCreateCanonical(canonical);

    // 3. Meta Description (strictly 1 tag)
    updateOrCreateMeta('name', 'description', description);
    if (keywords) updateOrCreateMeta('name', 'keywords', keywords);
    updateOrCreateMeta('name', 'robots', robotsContent);

    // 4. OpenGraph
    updateOrCreateMeta('property', 'og:type', type);
    updateOrCreateMeta('property', 'og:site_name', SITE_NAME);
    updateOrCreateMeta('property', 'og:locale', 'en_IN');
    updateOrCreateMeta('property', 'og:title', fullTitle);
    updateOrCreateMeta('property', 'og:description', description);
    updateOrCreateMeta('property', 'og:url', canonical);
    updateOrCreateMeta('property', 'og:image', ogImage);
    updateOrCreateMeta('property', 'og:image:width', ogImageWidth);
    updateOrCreateMeta('property', 'og:image:height', ogImageHeight);
    updateOrCreateMeta('property', 'og:image:alt', ogImageAlt);
    updateOrCreateMeta('property', 'og:image:type', 'image/png');

    // 5. Twitter
    updateOrCreateMeta('name', 'twitter:card', 'summary_large_image');
    updateOrCreateMeta('name', 'twitter:title', fullTitle);
    updateOrCreateMeta('name', 'twitter:description', description);
    updateOrCreateMeta('name', 'twitter:image', ogImage);
    updateOrCreateMeta('name', 'twitter:image:alt', ogImageAlt);

    // 6. JSON-LD Structured Data
    updateOrCreateJsonLd(jsonLd);
  }, [fullTitle, description, canonical, type, ogImage, ogImageWidth, ogImageHeight, ogImageAlt, keywords, jsonLd, robotsContent, noIndex]);

  // For SSR (prerendering): return elements so renderToString outputs them for extraction into static HTML head
  if (typeof window === 'undefined') {
    return (
      <>
        <title>{fullTitle}</title>
        <meta name="description" content={description} />
        {keywords && <meta name="keywords" content={keywords} />}
        <meta name="robots" content={robotsContent} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content={type} />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={ogImageWidth} />
        <meta property="og:image:height" content={ogImageHeight} />
        <meta property="og:image:alt" content={ogImageAlt} />
        <meta property="og:image:type" content="image/png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:image:alt" content={ogImageAlt} />
        {jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      </>
    );
  }

  // On client: return null to prevent React 19 from creating duplicate hoisted DOM nodes
  return null;
}