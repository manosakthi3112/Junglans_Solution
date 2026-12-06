import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';
import Seo from '../components/Seo';
import { SITE_URL } from '../config';

// LaTeX Math Converter to human-readable mathematical symbols
function convertLatexToReadableMath(latexStr) {
  if (!latexStr) return '';
  let str = latexStr.trim();

  str = str.replace(/\\text\{([^}]+)\}/g, '$1');

  for (let i = 0; i < 3; i++) {
    str = str.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1) / ($2)');
  }

  str = str.replace(/\\sum_\{([^}]+)\}\^\{([^}]+)\}/g, '∑ ($1 to $2)');
  str = str.replace(/\\sum_\{([^}]+)\}/g, '∑ ($1)');
  str = str.replace(/\\sum/g, '∑');

  str = str.replace(/\\prod_\{([^}]+)\}\^\{([^}]+)\}/g, '∏ ($1 to $2)');
  str = str.replace(/\\prod_\{([^}]+)\}/g, '∏ ($1)');
  str = str.replace(/\\prod/g, '∏');

  str = str.replace(/\\exp\\left\((.*?)\\right\)/g, 'exp($1)');
  str = str.replace(/\\exp/g, 'exp');
  str = str.replace(/\\log_2/g, 'log₂');
  str = str.replace(/\\log/g, 'log');
  str = str.replace(/\\softmax/g, 'softmax');
  str = str.replace(/\\sqrt\{([^}]+)\}/g, '√($1)');
  str = str.replace(/\\sqrt/g, '√');

  str = str.replace(/\\in/g, '∈');
  str = str.replace(/\\notin/g, '∉');
  str = str.replace(/\\approx/g, '≈');
  str = str.replace(/\\propto/g, '∝');
  str = str.replace(/\\times/g, '×');
  str = str.replace(/\\cdot/g, '·');
  str = str.replace(/\\le/g, '≤');
  str = str.replace(/\\ge/g, '≥');
  str = str.replace(/\\ll/g, '≪');
  str = str.replace(/\\gg/g, '≫');
  str = str.replace(/\\neq/g, '≠');
  str = str.replace(/\\infty/g, '∞');
  str = str.replace(/\\rightarrow/g, '→');
  str = str.replace(/\\longrightarrow/g, '⟶');
  str = str.replace(/\\dots/g, '...');
  str = str.replace(/\\cap/g, '∩');
  str = str.replace(/\\cup/g, '∪');

  str = str.replace(/\\alpha/g, 'α');
  str = str.replace(/\\beta/g, 'β');
  str = str.replace(/\\gamma/g, 'γ');
  str = str.replace(/\\delta/g, 'δ');
  str = str.replace(/\\epsilon/g, 'ε');
  str = str.replace(/\\theta/g, 'θ');
  str = str.replace(/\\sigma/g, 'σ');
  str = str.replace(/\\pi/g, 'π');
  str = str.replace(/\\lambda/g, 'λ');
  str = str.replace(/\\mu/g, 'μ');
  str = str.replace(/\\rho/g, 'ρ');
  str = str.replace(/\\tau/g, 'τ');
  str = str.replace(/\\phi/g, 'ϕ');
  str = str.replace(/\\omega/g, 'ω');
  str = str.replace(/\\Theta/g, 'Θ');
  str = str.replace(/\\Sigma/g, 'Σ');
  str = str.replace(/\\mathbb\{E\}/g, 'E');

  str = str.replace(/\\hat\{y\}/g, 'ŷ');
  str = str.replace(/\\bar\{y\}/g, 'ȳ');
  str = str.replace(/\\Delta W/g, 'ΔW');

  const subMap = {
    '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉',
    'i':'ᵢ','j':'ⱼ','k':'ₖ','m':'ₘ','n':'ₙ','p':'ₚ','r':'ᵣ','s':'ₛ','t':'ₜ','x':'ₓ','y':'ᵧ'
  };
  const superMap = {
    '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹',
    'n':'ⁿ','T':'ᵀ'
  };

  str = str.replace(/_([0-9a-z])/g, (m, p1) => subMap[p1] || `_${p1}`);
  str = str.replace(/\^([0-9a-zA-Z])/g, (m, p1) => superMap[p1] || `^${p1}`);

  str = str.replace(/\\/g, '');
  str = str.replace(/[\{\}]/g, '');
  str = str.replace(/\s+/g, ' ').trim();

  return str;
}

// Inline markdown & LaTeX renderer (warm editorial style)
function renderFormattedInline(text) {
  if (!text) return '';

  let processed = text.replace(/\$\$(.*?)\$\$/g, (match, formula) => {
    const cleanMath = convertLatexToReadableMath(formula);
    return `<div class="my-4 p-4 rounded-xl bg-[#F8FAFC] text-[#08090c] font-mono text-sm sm:text-base border border-[#A7F3D0] flex flex-col items-center justify-center gap-1 overflow-x-auto text-center">
      <span class="text-[10px] uppercase font-medium tracking-widest text-[#059669] font-mono">MATHEMATICAL FORMULA</span>
      <span class="font-medium tracking-wide text-[#08090c] text-base sm:text-lg">${cleanMath}</span>
    </div>`;
  });

  processed = processed.replace(/\$(.*?)\$/g, (match, formula) => {
    const cleanMath = convertLatexToReadableMath(formula);
    return `<span class="font-mono text-xs sm:text-sm px-2 py-0.5 bg-[#ECFDF5] text-[#047857] rounded-md border border-[#A7F3D0] font-medium mx-0.5 inline-block">${cleanMath}</span>`;
  });

  processed = processed.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-[#08090c]">$1</strong>');
  processed = processed.replace(/`(.*?)`/g, '<code class="font-mono text-xs bg-[#ECFDF5] text-[#059669] px-1.5 py-0.5 rounded border border-[#A7F3D0]">$1</code>');

  return processed;
}

function slugify(text) {
  return text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
}

function MarkdownContent({ content }) {
  const [copiedCodeIndex, setCopiedCodeIndex] = useState(null);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedCodeIndex(index);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  const lines = content.trim().split('\n');
  const elements = [];
  let currentCodeBlock = null;
  let codeBlockLang = '';
  let inTable = false;
  let tableHeader = [];
  let tableRows = [];
  let codeBlockIndexCounter = 0;

  lines.forEach((line, idx) => {
    if (line.trim().startsWith('```')) {
      if (currentCodeBlock !== null) {
        const codeText = currentCodeBlock.join('\n');
        const codeIdx = codeBlockIndexCounter++;
        const lang = codeBlockLang || 'text';
        elements.push(
          <div key={`code-${idx}`} className="my-6 rounded-xl bg-[#F8FAFC] text-[#08090c] border border-[#A7F3D0] overflow-hidden shadow-xs">
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#ECFDF5] border-b border-[#A7F3D0] font-mono text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                <span className="text-[#059669] font-medium uppercase">{lang}</span>
              </span>
              <button
                onClick={() => copyToClipboard(codeText, codeIdx)}
                className="hover:text-[#08090c] transition cursor-pointer flex items-center gap-1.5 bg-white text-slate-600 px-2.5 py-1 rounded border border-[#A7F3D0] font-mono text-xs"
              >
                {copiedCodeIndex === codeIdx ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-[#059669]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-[#059669] font-medium">Copied!</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" strokeWidth="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" strokeWidth="2" />
                    </svg>
                    <span>Copy Code</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 sm:p-5 overflow-x-auto font-mono text-xs sm:text-sm leading-relaxed text-[#08090c]">
              <code>{codeText}</code>
            </pre>
          </div>
        );
        currentCodeBlock = null;
        codeBlockLang = '';
      } else {
        currentCodeBlock = [];
        codeBlockLang = line.trim().replace('```', '');
      }
      return;
    }

    if (currentCodeBlock !== null) {
      currentCodeBlock.push(line);
      return;
    }

    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      if (!inTable) {
        inTable = true;
        tableHeader = line.split('|').filter((c) => c.trim() !== '').map((c) => c.trim());
      } else if (line.includes('---')) {
        // Separator
      } else {
        const row = line.split('|').filter((c) => c.trim() !== '').map((c) => c.trim());
        if (row.length > 0) tableRows.push(row);
      }
      return;
    } else if (inTable) {
      elements.push(
        <div key={`table-${idx}`} className="my-6 overflow-x-auto border border-[#A7F3D0] rounded-xl bg-white shadow-xs">
          <table className="w-full text-left font-body text-xs sm:text-sm">
            <thead className="bg-[#ECFDF5] border-b border-[#A7F3D0] font-mono font-medium text-[#059669]">
              <tr>
                {tableHeader.map((h, i) => (
                  <th key={i} className="px-4 py-3 border-r border-[#A7F3D0]/70 last:border-0" dangerouslySetInnerHTML={{ __html: renderFormattedInline(h) }} />
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#A7F3D0]/50">
              {tableRows.map((r, ri) => (
                <tr key={ri} className="hover:bg-[#F4FBF7]">
                  {r.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 border-r border-[#A7F3D0]/50 last:border-0 text-slate-700" dangerouslySetInnerHTML={{ __html: renderFormattedInline(cell) }} />
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      inTable = false;
      tableHeader = [];
      tableRows = [];
    }

    if (line.startsWith('# ')) {
      const text = line.replace('# ', '');
      const id = slugify(text);
      elements.push(
        <h2 id={id} key={`h1-${idx}`} className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c] mt-10 mb-5 scroll-mt-24 pb-2 border-b border-[#A7F3D0]/60">
          {text}
        </h2>
      );
      return;
    }

    if (line.startsWith('## ')) {
      const text = line.replace('## ', '');
      const id = slugify(text);
      elements.push(
        <h3 id={id} key={`h2-${idx}`} className="font-heading font-normal text-2xl sm:text-3xl text-[#08090c] mt-8 mb-4 scroll-mt-24 flex items-center gap-2">
          <span className="text-[#10B981] font-mono text-xl">#</span>
          {text}
        </h3>
      );
      return;
    }

    if (line.startsWith('### ')) {
      const text = line.replace('### ', '');
      const id = slugify(text);
      elements.push(
        <h4 id={id} key={`h3-${idx}`} className="font-body font-medium text-xl text-[#08090c] mt-6 mb-3 scroll-mt-24">
          {text}
        </h4>
      );
      return;
    }

    if (line.startsWith('> ')) {
      const quoteText = line.replace('> ', '');
      elements.push(
        <blockquote key={`bq-${idx}`} className="my-5 p-4 rounded-xl bg-[#ECFDF5] border-l-4 border-[#10B981] text-slate-700 font-body text-sm leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: renderFormattedInline(quoteText) }} />
        </blockquote>
      );
      return;
    }

    if (line.trim() === '---') {
      elements.push(<hr key={`hr-${idx}`} className="my-8 border-[#A7F3D0]" />);
      return;
    }

    if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
      const itemText = line.trim().replace(/^[\*\-]\s+/, '');
      elements.push(
        <li key={`li-${idx}`} className="ml-5 list-disc text-slate-700 font-body text-sm sm:text-base my-1.5 leading-relaxed">
          <span dangerouslySetInnerHTML={{ __html: renderFormattedInline(itemText) }} />
        </li>
      );
      return;
    }

    if (/^\d+\.\s+/.test(line.trim())) {
      const itemText = line.trim().replace(/^\d+\.\s+/, '');
      elements.push(
        <li key={`oli-${idx}`} className="ml-5 list-decimal text-slate-700 font-body text-sm sm:text-base my-1.5 leading-relaxed font-medium">
          <span className="font-normal" dangerouslySetInnerHTML={{ __html: renderFormattedInline(itemText) }} />
        </li>
      );
      return;
    }

    if (line.trim() === '') return;

    elements.push(
      <p key={`p-${idx}`} className="font-body text-slate-700 text-sm sm:text-base my-4 leading-[1.65]" dangerouslySetInnerHTML={{ __html: renderFormattedInline(line) }} />
    );
  });

  return <div className="markdown-content">{elements}</div>;
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [copiedLink, setCopiedLink] = useState(false);
  const [readingProgress, setReadingProgress] = useState(0);

  const blog = blogsData.find((b) => b.slug === slug || b.id === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContent = () => {
    const el = document.getElementById('article-content');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#F4FBF7] flex items-center justify-center p-6 text-center">
        <Seo
          path={`/blog/${slug}`}
          title="Article Not Found — 404"
          description="The blog article you requested could not be located. Explore Junglans Research engineering guides."
          noIndex={true}
        />
        <div className="max-w-md bg-white border border-[#A7F3D0] rounded-xl p-8 shadow-sm">
          <h1 className="font-heading font-normal text-2xl text-[#08090c] mb-3">Article Not Found</h1>
          <p className="font-body text-slate-600 text-sm mb-6">
            The blog article you requested could not be located. It may have been moved or renamed.
          </p>
          <Link to="/blogs" className="font-body text-sm bg-[#10B981] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-[#059669] transition inline-block">
            ← Back to All Articles
          </Link>
        </div>
      </div>
    );
  }

  const relatedArticles = blogsData
    .filter((b) => b.id !== blog.id && (b.category === blog.category || b.author?.name === blog.author?.name))
    .slice(0, 3);

  const keyTopics = [];
  blog.content.split('\n').forEach((line) => {
    if (line.startsWith('## ') && keyTopics.length < 3) {
      keyTopics.push(line.replace('## ', '').replace(/^\d+\.\s*/, '').trim());
    }
  });

  const headings = [];
  blog.content.split('\n').forEach((line) => {
    if (line.startsWith('# ')) {
      if (headings.length === 0) return;
      const title = line.replace('# ', '');
      headings.push({ title, level: 2, id: slugify(title) });
    } else if (line.startsWith('## ')) {
      const title = line.replace('## ', '');
      headings.push({ title, level: 3, id: slugify(title) });
    } else if (line.startsWith('### ')) {
      const title = line.replace('### ', '');
      headings.push({ title, level: 4, id: slugify(title) });
    }
  });

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const getIsoDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return isNaN(d.getTime()) ? new Date().toISOString() : d.toISOString();
    } catch {
      return new Date().toISOString();
    }
  };

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-[#08090c] bg-precision-grid relative overflow-hidden pb-24">
      {/* Real-Time Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-transparent z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#10B981] via-[#059669] to-[#34D399] transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <Seo
        title={blog.title}
        description={blog.subtitle}
        path={`/blog/${blog.slug}`}
        type="article"
        keywords={(blog.tags || []).slice(0, 5).join(', ')}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: blog.title,
          description: blog.subtitle,
          url: `${SITE_URL}/blog/${blog.slug}`,
          datePublished: getIsoDate(blog.publishDate),
          dateModified: getIsoDate(blog.publishDate),
          inLanguage: 'en',
          keywords: (blog.tags || []).join(', '),
          author: {
            '@type': 'Person',
            name: blog.author?.name || 'Junglans Team',
            jobTitle: blog.author?.role || 'Engineer',
            affiliation: { '@type': 'Organization', name: 'Junglans Solutions', url: SITE_URL }
          },
          publisher: { '@type': 'Organization', name: 'Junglans Solutions', url: SITE_URL },
          mainEntityOfPage: `${SITE_URL}/blog/${blog.slug}`
        }}
      />

      {/* Article Hero Section */}
      <section className="px-4 sm:px-6 md:px-12 pt-6 sm:pt-8 pb-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-5">
          <Link
            to="/blogs"
            className="font-mono text-xs text-[#08090c] font-medium hover:text-[#059669] transition inline-flex items-center gap-2 bg-white border border-[#A7F3D0] px-3.5 py-1.5 rounded-lg shadow-xs"
          >
            <span>←</span>
            <span>All Articles</span>
            <span className="text-[10px] bg-[#ECFDF5] text-[#059669] px-1.5 py-0.5 rounded-full font-mono border border-[#A7F3D0] ml-0.5">
              {blogsData.length}
            </span>
          </Link>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <span className="font-mono text-xs text-slate-600 hidden sm:inline-flex items-center gap-1.5 bg-white border border-[#A7F3D0] px-3 py-1.5 rounded-lg">
              <span>{blog.readTime}</span>
            </span>

            <button
              onClick={handleShare}
              className="font-mono text-xs bg-white text-[#08090c] hover:text-[#059669] border border-[#A7F3D0] hover:border-[#10B981] px-3.5 py-1.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5"
            >
              {copiedLink ? <span className="text-[#059669]">✓ Link Copied!</span> : <span>Share Article</span>}
            </button>
          </div>
        </div>

        {/* Editorial Hero Showcase Card */}
        <div className="relative rounded-xl overflow-hidden bg-white border-2 border-[#A7F3D0] p-6 sm:p-10 md:p-12 transition-all shadow-sm">
          <div className="relative z-10 flex items-center justify-between flex-wrap gap-3 mb-5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-medium bg-[#10B981] text-white">
                {blog.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                PEER-REVIEWED SPEC
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono text-slate-500 bg-[#F4FBF7] border border-[#A7F3D0]">
                SPEC-{(blog.id || '').toUpperCase()}
              </span>
            </div>

            <div className="inline-flex items-center gap-3 text-xs font-mono text-slate-500">
              <span>{blog.readTime}</span>
              <span>•</span>
              <span>Published {blog.publishDate}</span>
            </div>
          </div>

          <h1 className="relative z-10 font-heading font-normal text-3xl sm:text-5xl lg:text-[56px] text-[#08090c] leading-[1.08] tracking-[-0.025em] mb-6 mt-3">
            {blog.title}
          </h1>

          <div className="relative z-10 overflow-hidden rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-5 sm:p-6 mb-6">
            <div className="font-mono text-[11px] font-medium text-[#059669] uppercase tracking-wider mb-2">
              Executive Abstract &amp; Architectural Scope
            </div>
            <p className="font-body text-slate-700 text-base sm:text-lg leading-relaxed">
              {blog.subtitle}
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2 flex-wrap mb-8">
            <span className="font-mono text-xs text-slate-500 font-medium uppercase tracking-wider mr-1">Core Domains:</span>
            {(blog.tags || []).map((tag) => (
              <span key={tag} className="inline-flex items-center font-mono text-xs bg-[#F4FBF7] text-[#047857] border border-[#A7F3D0] px-3 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>

          <div className="relative z-10 w-full h-px bg-[#A7F3D0]/70 mb-6"></div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6 pt-2">
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full text-white font-body font-medium text-lg flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: blog.author?.color || '#10B981' }}
              >
                {blog.author?.avatar || 'JS'}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-body font-medium text-base sm:text-lg text-[#08090c]">
                    {blog.author?.name || 'Junglans Team'}
                  </h3>
                  <span className="font-mono text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2 py-0.5 rounded-full font-medium">
                    RESEARCH AUTHOR
                  </span>
                </div>
                <p className="font-mono text-xs text-slate-500 mt-0.5">{blog.author?.role || 'Lead AI Architect'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
              <button
                onClick={handleShare}
                className="font-body text-xs sm:text-sm bg-[#F4FBF7] text-[#08090c] border border-[#A7F3D0] hover:border-[#10B981] px-4 py-2.5 rounded-lg font-medium transition cursor-pointer"
              >
                {copiedLink ? 'Link Copied!' : 'Share Spec'}
              </button>

              <button
                onClick={scrollToContent}
                className="font-body text-xs sm:text-sm bg-[#10B981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-lg font-medium transition cursor-pointer flex items-center gap-2"
              >
                <span>Read Technical Guide</span>
                <span>↓</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Content Layout Grid */}
      <div id="article-content" className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 scroll-mt-24">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 bg-white border border-[#A7F3D0] rounded-xl p-5 shadow-xs">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
              Table of Contents
            </h4>
            <nav className="space-y-2 font-body text-xs">
              {headings.map((h, index) => (
                <a
                  key={index}
                  href={`#${h.id}`}
                  className={`block py-1 hover:text-[#059669] transition leading-snug ${
                    h.level >= 3 ? 'pl-4 text-slate-500' : 'font-medium text-[#08090c]'
                  }`}
                >
                  {h.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        <main className="lg:col-span-9 bg-white border border-[#A7F3D0] rounded-xl p-6 sm:p-12 shadow-sm">
          <div className="mb-8 p-6 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]">
            <h3 className="font-mono text-xs uppercase font-medium text-[#059669] tracking-wider mb-2">
              Executive Summary
            </h3>
            <p className="font-body text-slate-700 text-sm sm:text-base leading-relaxed">{blog.summary}</p>
          </div>

          {keyTopics.length > 0 && (
            <div className="mb-8 p-6 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0]">
              <h3 className="font-mono text-xs uppercase font-medium text-[#08090c] tracking-wider mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10B981] flex-shrink-0"></span>
                Key Takeaways
              </h3>
              <ul className="space-y-2.5 font-body text-sm text-slate-700">
                {keyTopics.map((topic, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#10B981] text-white flex items-center justify-center font-bold text-xs flex-shrink-0 mt-0.5">✓</span>
                    <span>{topic} — covered in depth with practical examples, formulas, and code.</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <MarkdownContent content={blog.content} />

          <div className="mt-12 pt-6 border-t border-[#A7F3D0]/60 flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs text-slate-500 font-medium uppercase tracking-wider mr-2">Tags:</span>
            {blog.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-3 py-1 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        </main>
      </div>

      {/* Author Bio + Related Resources */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl p-6 sm:p-8 bg-white border border-[#A7F3D0] shadow-xs">
          <div className="font-mono text-xs text-[#059669] mb-4 font-medium uppercase tracking-widest">ABOUT THE AUTHOR</div>
          <div className="flex items-center gap-4 mb-4">
            <div
              className="w-14 h-14 rounded-full text-white font-body font-medium text-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: blog.author?.color || '#10B981' }}
            >
              {blog.author?.avatar || 'JS'}
            </div>
            <div>
              <h4 className="font-body font-medium text-lg text-[#08090c]">{blog.author?.name || 'Junglans Team'}</h4>
              <p className="font-mono text-xs text-slate-500">{blog.author?.role || 'Engineer'}</p>
            </div>
          </div>
          <p className="font-body text-sm text-slate-600 leading-relaxed mb-4">
            {blog.author?.name || 'Junglans Team'} is part of the Junglans Solutions engineering team, specializing in{' '}
            {blog.category?.toLowerCase() || 'engineering'}. Junglans builds a 20-product ecosystem of local-first enterprise software with zero cloud telemetry.
          </p>
          <Link to="/team" className="font-mono text-xs text-[#059669] font-medium hover:underline inline-flex items-center gap-1">
            Meet the full Junglans engineering team ↗
          </Link>
        </section>

        <section className="rounded-xl p-6 sm:p-8 bg-[#ECFDF5]/60 border border-[#A7F3D0]">
          <div className="font-mono text-xs text-[#059669] mb-4 font-medium uppercase tracking-widest">
            RELATED RESOURCES &amp; REFERENCES
          </div>
          <div className="space-y-3 font-body text-sm text-slate-700">
            <p className="leading-relaxed">
              This article is part of the Junglans Research knowledge base, produced alongside the engineering teams that build our production AI tools:
            </p>
            <ul className="space-y-2.5">
              <li>
                <Link to="/project/project-18" className="font-medium text-[#059669] hover:text-[#047857] transition">
                  Junglans ML Visualizer ↗
                </Link>
                <p className="text-xs text-slate-500 mt-0.5">Interactive 22-algorithm machine learning sandbox.</p>
              </li>
              <li>
                <Link to="/project/project-12" className="font-medium text-[#059669] hover:text-[#047857] transition">
                  JunglasNCode ↗
                </Link>
                <p className="text-xs text-slate-500 mt-0.5">Line-by-line code execution and call stack visualizer.</p>
              </li>
              <li>
                <Link to="/blogs" className="font-medium text-[#059669] hover:text-[#047857] transition">
                  All Junglans Research Articles ↗
                </Link>
                <p className="text-xs text-slate-500 mt-0.5">More engineering and AI deep-dives from the Junglans team.</p>
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* Related Articles Footer Section */}
      {relatedArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-16 pt-12 border-t border-[#A7F3D0]/60">
          <h3 className="font-heading font-normal text-3xl text-[#08090c] mb-6">
            Related Research &amp; Articles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                to={`/blog/${rel.slug}`}
                className="bg-white border border-[#A7F3D0] rounded-xl p-6 hover:border-[#10B981] hover:shadow-md hover:-translate-y-1 transition duration-200 flex flex-col justify-between group"
              >
                <div>
                  <span className="font-mono text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full font-medium">
                    {rel.category}
                  </span>
                  <h4 className="font-body font-medium text-base text-[#08090c] group-hover:text-[#059669] transition-colors mt-3 mb-2 line-clamp-2">
                    {rel.title}
                  </h4>
                  <p className="font-body text-slate-600 text-xs line-clamp-2 mb-4">{rel.summary}</p>
                </div>
                <div className="font-mono text-xs text-[#059669] font-medium flex items-center gap-1">Read Article ↗</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
