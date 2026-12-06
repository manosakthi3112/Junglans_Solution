import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { packagesData } from '../data/packagesData';
import PackageCodeSnippet from '../components/PackageCodeSnippet';
import PackageCliExplorer from '../components/PackageCliExplorer';
import CapabilitiesMatrix from '../components/CapabilitiesMatrix';
import Seo from '../components/Seo';
import { SITE_URL } from '../config';

export default function PackagesPage() {
  const [ecosystemFilter, setEcosystemFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedPkgId, setCopiedPkgId] = useState(null);

  const filteredPackages = packagesData.filter((pkg) => {
    const matchesEcosystem = ecosystemFilter === 'all' || pkg.ecosystem === ecosystemFilter;
    const matchesSearch =
      searchQuery === '' ||
      pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesEcosystem && matchesSearch;
  });

  const handleCopyInstall = (pkg) => {
    const cmd = pkg.registry === 'npm' ? pkg.installCommands.npm : pkg.installCommands.pip;
    navigator.clipboard.writeText(cmd);
    setCopiedPkgId(pkg.id);
    setTimeout(() => setCopiedPkgId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-[#08090c] bg-precision-grid py-8 sm:py-14 px-4 sm:px-6 md:px-12 relative overflow-hidden">
      <Seo
        title="Open-Source Packages & Documentation — npm & PyPI Developer Hub"
        description="Official documentation and developer packages by Junglans Solutions. Unified local-first analytics, on-page heatmaps, and AI version control sidecar across npm and PyPI."
        path="/packages"
        type="website"
        keywords="junglans packages, @junglans/trail, @junglans/trail-server, @junglans/trail-react, jung pypi, junglans-trail, local-first analytics npm, on-page heatmap react, git ai sidecar python"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Junglans Solutions Developer Packages',
            description: 'Official open-source libraries published across npm and PyPI by Junglans Solutions.',
            url: `${SITE_URL}/packages`,
            numberOfItems: packagesData.length,
            itemListElement: packagesData.map((pkg, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: pkg.name,
              description: pkg.tagline,
              url: `${SITE_URL}/packages/${pkg.slug}`
            }))
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              { '@type': 'ListItem', position: 2, name: 'Packages & Docs', item: `${SITE_URL}/packages` }
            ]
          }
        ]}
      />

      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[350px] sm:w-[900px] h-[300px] sm:h-[500px] rounded-full blur-[160px] pointer-events-none opacity-15 bg-[#10B981]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <nav aria-label="Breadcrumb" className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-[#A7F3D0]/60">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
            <Link to="/" className="hover:text-[#059669] transition font-medium">Home</Link>
            <span className="text-[#A7F3D0]">/</span>
            <span className="text-[#059669] font-medium">Packages &amp; Documentation Hub</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] font-mono text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              5 Active Packages
            </span>
          </div>
        </nav>

        <div className="text-center max-w-4xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 bg-[#ECFDF5] border border-[#A7F3D0] px-4 py-1.5 rounded-full mb-5">
            <span className="font-mono text-xs font-medium text-[#059669] uppercase tracking-wider">
              OFFICIAL DEVELOPER ECOSYSTEM // NPM &amp; PYPI
            </span>
          </div>
          <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-[64px] text-[#08090c] tracking-[-0.025em] leading-[1.06] mb-6">
            Developer Packages &amp; Documentation
          </h1>
          <p className="font-body text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed mb-8">
            High-performance, local-first open-source tooling built for zero cloud telemetry, military-grade data privacy, and sub-millisecond execution. Explore our official packages published across{' '}
            <span className="font-medium text-[#08090c]">npm</span> and{' '}
            <span className="font-medium text-[#08090c]">PyPI</span>.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto font-mono text-left">
            <div className="p-4 rounded-xl bg-white border border-[#A7F3D0]">
              <div className="text-[10px] text-slate-500 uppercase">npm Packages</div>
              <div className="font-heading text-2xl font-normal text-[#059669] mt-0.5">3 Libraries</div>
              <div className="text-[10px] text-slate-400 mt-0.5">trail, trail-server, trail-react</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#A7F3D0]">
              <div className="text-[10px] text-slate-500 uppercase">PyPI Packages</div>
              <div className="font-heading text-2xl font-normal text-[#059669] mt-0.5">2 Libraries</div>
              <div className="text-[10px] text-slate-400 mt-0.5">jung, junglans-trail</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#A7F3D0]">
              <div className="text-[10px] text-slate-500 uppercase">Capabilities</div>
              <div className="font-heading text-2xl font-normal text-[#10B981] mt-0.5">104 Built-in</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Heatmaps, funnels, telemetry</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-[#A7F3D0]">
              <div className="text-[10px] text-slate-500 uppercase">License</div>
              <div className="font-heading text-2xl font-normal text-[#059669] mt-0.5">MIT Open</div>
              <div className="text-[10px] text-slate-400 mt-0.5">100% Free &amp; Local-First</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-white/90 p-4 rounded-xl border border-[#A7F3D0]">
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 font-body text-xs sm:text-sm">
            <button
              onClick={() => setEcosystemFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer flex-shrink-0 border ${
                ecosystemFilter === 'all'
                  ? 'bg-[#10B981] text-white border-[#10B981]'
                  : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0] hover:bg-[#D1FAE5]'
              }`}
            >
              All Packages ({packagesData.length})
            </button>
            <button
              onClick={() => setEcosystemFilter('javascript')}
              className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 flex-shrink-0 border ${
                ecosystemFilter === 'javascript'
                  ? 'bg-[#10B981] text-white border-[#10B981]'
                  : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0] hover:bg-[#D1FAE5]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500 inline-block"></span>
              npm / Node / React (3)
            </button>
            <button
              onClick={() => setEcosystemFilter('python')}
              className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer flex items-center gap-1.5 flex-shrink-0 border ${
                ecosystemFilter === 'python'
                  ? 'bg-[#10B981] text-white border-[#10B981]'
                  : 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0] hover:bg-[#D1FAE5]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
              PyPI / Python (2)
            </button>
          </div>

          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Filter packages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full editorial-input text-xs py-2 pl-8 pr-3 font-mono"
            />
            <svg className="absolute left-2.5 top-2.5 text-slate-400" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-16">
          {filteredPackages.map((pkg) => {
            const isNpm = pkg.registry === 'npm';
            const primaryInstallCmd = isNpm ? pkg.installCommands.npm : pkg.installCommands.pip;
            const isCopied = copiedPkgId === pkg.id;

            return (
              <div
                key={pkg.id}
                className="rounded-xl border border-[#A7F3D0] bg-white p-6 sm:p-8 hover:border-[#10B981] hover:shadow-lg transition-all duration-200 flex flex-col justify-between group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 bg-[#ECFDF5] border-b border-l border-[#A7F3D0] px-3.5 py-1.5 rounded-bl-xl font-mono text-[10px] font-medium text-[#059669] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                  <span>{pkg.badge}</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`font-mono text-[10px] font-medium uppercase px-2.5 py-0.5 rounded-full border ${isNpm ? 'bg-red-50 text-red-700 border-red-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                      {pkg.registry.toUpperCase()}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">v{pkg.version}</span>
                    <span className="text-slate-300">•</span>
                    <span className="font-mono text-[11px] text-slate-500">{pkg.runtime}</span>
                  </div>

                  <h3 className="font-body font-medium text-2xl sm:text-3xl text-[#08090c] group-hover:text-[#059669] transition-colors mb-2">
                    <Link to={`/packages/${pkg.slug}`} className="hover:underline">
                      {pkg.name}
                    </Link>
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-[#059669] font-medium mb-3">
                    {pkg.tagline}
                  </p>
                  <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {pkg.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {pkg.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] bg-[#F4FBF7] border border-[#A7F3D0] text-slate-700 px-2.5 py-1 rounded-full"
                      >
                        ✓ {h}
                      </span>
                    ))}
                  </div>

                  {/* Light Terminal Install Box */}
                  <div className="rounded-lg border border-[#A7F3D0] bg-[#F4FBF7] p-3 text-left font-mono text-xs flex items-center justify-between gap-2 mb-6">
                    <div className="text-slate-800 overflow-x-auto whitespace-nowrap">
                      <span className="text-[#059669] font-medium">$ </span>
                      <span>{primaryInstallCmd}</span>
                    </div>
                    <button
                      onClick={() => handleCopyInstall(pkg)}
                      className="flex-shrink-0 text-[11px] bg-white hover:bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded transition font-mono cursor-pointer border border-[#A7F3D0]"
                      title="Copy install command"
                    >
                      {isCopied ? '✓ Copied' : 'Copy'}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between pt-4 border-t border-[#A7F3D0]/50 gap-3">
                  <a
                    href={pkg.registryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs text-slate-600 hover:text-[#059669] transition flex items-center gap-1 font-medium"
                  >
                    <span>View on {isNpm ? 'npm' : 'PyPI'}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <line x1="7" y1="17" x2="17" y2="7"></line>
                      <polyline points="7 7 17 7 17 17"></polyline>
                    </svg>
                  </a>

                  <Link
                    to={`/packages/${pkg.slug}`}
                    className="font-body text-xs sm:text-sm bg-[#10B981] hover:bg-[#059669] text-white px-4 py-2 rounded-lg font-medium transition flex items-center gap-1.5"
                  >
                    <span>Read Documentation</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* 30-Second Unified Quickstart Section */}
        <div className="my-16 p-6 sm:p-10 rounded-xl bg-white border border-[#A7F3D0] text-left shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#A7F3D0]/60 gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
                <span className="font-mono text-xs text-[#059669] font-medium uppercase tracking-wider">
                  Zero SaaS Dependencies // 3-Line Integration
                </span>
              </div>
              <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c]">
                Quickstart in 30 Seconds
              </h2>
              <p className="font-body text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Mount analytics in Express, Next.js, FastAPI, or connect React components. Telemetry is saved in your local SQLite store instantly.
              </p>
            </div>
          </div>

          <PackageCodeSnippet
            tabs={[
              {
                title: "Express.js (Node)",
                label: "Express.js",
                language: "javascript",
                filename: "server.js",
                code: `import express from 'express';
import { jungtrailMiddleware } from '@junglans/trail-server';

const app = express();
app.use(express.json());

// Mounts all 104 analytics, heatmap, e-commerce, and auth endpoints under /api/jungtrail
app.use('/api/jungtrail', jungtrailMiddleware({
  dbName: 'analytics.db',
  dbPath: './data/analytics.db',
  adminKey: process.env.ADMIN_KEY || 'demo-admin-key'
}));

app.listen(8000, () => console.log('Trail active on port 8000'));`
              },
              {
                title: "Next.js App Router",
                label: "Next.js",
                language: "typescript",
                filename: "app/api/jungtrail/[...jungtrail]/route.ts",
                code: `import { createJungtrailRoute } from '@junglans/trail-server';

const handler = createJungtrailRoute({
  dbName: 'analytics.db',
  dbPath: './data/analytics.db',
  adminKey: process.env.ADMIN_KEY,
});

export { handler as GET, handler as POST, handler as DELETE };`
              },
              {
                title: "FastAPI (Python)",
                label: "FastAPI",
                language: "python",
                filename: "main.py",
                code: `from fastapi import FastAPI
from junglans_trail import jungtrail_fastapi_middleware

app = FastAPI()

# Mounts all analytics and visual heatmap endpoints onto /api/jungtrail
jungtrail_fastapi_middleware(
    app,
    db_name="analytics.db",
    db_path="data/analytics.db",
    admin_key="your-admin-secret"
)

@app.get("/")
def index():
    return {"status": "ok", "telemetry": "local-first"}`
              },
              {
                title: "React Provider & Widget",
                label: "React SDK",
                language: "tsx",
                filename: "App.tsx",
                code: `import React from 'react';
import { TrailProvider, TrailWidget, useAnalytics } from '@junglans/trail-react';

export default function App() {
  return (
    <TrailProvider endpoint="/api/jungtrail">
      <MainApplication />
      {/* Floating admin analytics drawer + live on-page radial heatmap */}
      <TrailWidget adminKey="demo-admin-key" />
    </TrailProvider>
  );
}`
              },
              {
                title: "jung Sidecar CLI",
                label: "jung (PyPI)",
                language: "bash",
                filename: "terminal",
                code: `# 1. Install sidecar CLI
pip install jung

# 2. Initialize in repository (creates .jung/ and Git post-commit hook)
jung init

# 3. Start watching IDE sessions (Antigravity, Cursor, Claude Code)
jung watch

# 4. Check AI attribution & token spend
jung blame src/auth.py
jung cost --by model`
              }
            ]}
          />
        </div>

        <PackageCliExplorer />

        <CapabilitiesMatrix />

        <div className="my-16 rounded-xl bg-white border border-[#A7F3D0] p-6 sm:p-10 text-left shadow-sm">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <div className="font-mono text-xs font-medium text-[#059669] uppercase tracking-wider mb-2">
              ARCHITECTURAL FOUNDATION // PRIVACY FIRST
            </div>
            <h3 className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c]">
              Why Local-First Analytics Outperforms Cloud SaaS
            </h3>
            <p className="font-body text-xs sm:text-sm text-slate-600 mt-2">
              Traditional analytics platforms charge per event and route sensitive user interactions across foreign cloud servers. Junglans keeps every byte securely in your local environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl bg-red-50/50 border border-red-200">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <h4 className="font-body font-medium text-lg text-red-900">
                  Traditional Cloud Analytics (Mixpanel, GA4, Hotjar)
                </h4>
              </div>
              <ul className="space-y-2.5 font-body text-xs sm:text-sm text-red-800">
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Heavy recurring SaaS bills</strong> based on monthly tracked users (MTUs) and event volumes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Third-party cloud data leakage:</strong> sensitive customer behavioral paths leave your infrastructure.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Client script bloat:</strong> heavy external trackers impact Core Web Vitals and Lighthouse scores.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-500 font-bold">✕</span>
                  <span><strong>Ad-blocker suppression:</strong> up to 40% of visitor telemetry is blocked before reaching servers.</span>
                </li>
              </ul>
            </div>

            <div className="p-6 rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0]">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                <h4 className="font-body font-medium text-lg text-[#08090c]">
                  Junglans Local-First Ecosystem (@junglans/trail &amp; jung)
                </h4>
              </div>
              <ul className="space-y-2.5 font-body text-xs sm:text-sm text-[#047857]">
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] font-bold">✓</span>
                  <span><strong>Zero tracking fees ($0/mo):</strong> stores all data in your own SQLite database using high-throughput WAL mode.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] font-bold">✓</span>
                  <span><strong>Absolute data sovereignty:</strong> complies with GDPR, HIPAA, and DPDP laws natively because data never leaves your server.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] font-bold">✓</span>
                  <span><strong>First-party same-origin traffic:</strong> routes to <code className="bg-white px-1 rounded">/api/jungtrail</code>, bypassing browser ad-blockers naturally.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#10B981] font-bold">✓</span>
                  <span><strong>Sub-millisecond execution:</strong> SQLite WAL handles thousands of events per second with zero network latency overhead.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="text-center bg-gradient-to-r from-[#10B981] to-[#059669] text-white p-8 sm:p-12 rounded-xl shadow-lg">
          <h3 className="font-heading font-normal text-3xl sm:text-4xl text-white mb-4">
            Ready to deploy local-first telemetry or AI attribution?
          </h3>
          <p className="font-body text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto mb-8">
            Install any of our 5 packages right now or read their dedicated documentation pages.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 font-body text-sm">
            <Link
              to="/packages/trail"
              className="bg-white text-[#059669] hover:bg-[#ECFDF5] px-6 py-3 rounded-lg font-medium transition shadow-sm"
            >
              Explore @junglans/trail Docs ↗
            </Link>
            <Link
              to="/packages/jung"
              className="bg-[#047857] hover:bg-[#065f46] text-white border border-emerald-300/40 px-6 py-3 rounded-lg font-medium transition"
            >
              Explore jung PyPI Docs ↗
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
