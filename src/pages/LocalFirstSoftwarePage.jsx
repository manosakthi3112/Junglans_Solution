import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE_URL } from '../config';

export default function LocalFirstSoftwarePage() {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "What does 'Local-First Software' actually mean in practice?",
      a: "Local-first software stores all primary application state directly on the user's local disk (e.g., using high-speed SQLite databases with Write-Ahead Logging) rather than treating a remote cloud database as the sole source of truth. Operations read and write instantaneously to local storage with zero network latency, and synchronize opportunistically in the background when connectivity is available."
    },
    {
      q: "How does Junglans resolve data sync conflicts across multiple devices?",
      a: "We utilize state-based Conflict-Free Replicated Data Types (CRDTs) alongside deterministic vector clocks and monotonic event sequence numbering in our open-source library @junglans/trail. When two offline devices edit state simultaneously, mathematically proven merge functions converge state automatically without data loss."
    },
    {
      q: "Why is local-first architecture superior for enterprise privacy and compliance?",
      a: "In traditional cloud SaaS architectures, every keystroke, query, and customer interaction is shipped over the public internet to third-party multitenant databases. Local-first software keeps 100% of data on your physical workstation or internal intranet, eliminating attack surfaces, third-party data broker leaks, and compliance exposure under GDPR and HIPAA."
    },
    {
      q: "What developer packages does Junglans provide for local-first software?",
      a: "We publish a complete open-source suite: @junglans/trail (core local SQLite WAL persistence and state engine), @junglans/trail-server (lightweight sync and socket coordinator), @junglans/trail-react (declarative React hooks for sub-millisecond UI rendering), and junglans-trail (Python bridge for offline AI pipelines)."
    },
    {
      q: "Can local-first software scale to thousands of users across an enterprise?",
      a: "Yes. By offloading primary database reads and writes to edge client machines, centralized servers no longer suffer from database lock contention or massive I/O bottlenecks. Servers only handle binary delta distribution, reducing server infrastructure costs by up to 90% while providing instant end-user performance."
    },
    {
      q: "Can local-first apps run as native desktop applications on Windows, macOS, and Linux?",
      a: "Yes. We engineer cross-platform desktop applications using lightweight native runtimes (like Tauri and Rust) combined with React and SQLite, producing native binaries under 15MB that boot in milliseconds and use less than 50MB of RAM."
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/local-first-software#service`,
        "name": "Local-First Software Engineering Services",
        "serviceType": "Local-First & Offline-First Software Architecture",
        "description": "Pioneering local-first software development company in India. We engineer zero-telemetry, offline-capable applications powered by SQLite WAL, CRDT synchronization, and the @junglans/trail ecosystem.",
        "provider": {
          "@type": "Organization",
          "name": "Junglans Solutions",
          "url": SITE_URL,
          "logo": `${SITE_URL}/squirrel_logo-128.webp`,
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Coimbatore",
            "addressRegion": "Tamil Nadu",
            "addressCountry": "IN"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/local-first-software#breadcrumbs`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Solutions", "item": `${SITE_URL}/#capabilities` },
          { "@type": "ListItem", "position": 3, "name": "Local-First Software", "item": `${SITE_URL}/local-first-software` }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/local-first-software#faq`,
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": { "@type": "Answer", "text": faq.a }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white text-[#08090c]">
      <Seo
        title="Local-First Software Architecture | Offline-First & Zero-Telemetry Apps"
        description="Pioneering local-first software development company. We build high-performance offline-first applications with zero telemetry, sub-millisecond SQLite WAL sync, and CRDTs."
        path="/local-first-software"
        keywords="local-first software development, offline-first software architecture, zero telemetry software, CRDT synchronization, SQLite WAL applications, @junglans/trail, desktop app development Coimbatore India"
        jsonLd={jsonLd}
      />

      <div className="bg-[#F8FAFC] border-b border-[#A7F3D0]/50 py-3 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
          <Link to="/" className="hover:text-[#10B981] transition">Home</Link>
          <span>/</span>
          <span>Solutions</span>
          <span>/</span>
          <span className="text-[#059669] font-medium">Local-First Software</span>
        </div>
      </div>

      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-[#ECFDF5]/60 via-white to-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-mono uppercase tracking-wider font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            THE FUTURE OF USER AGENCY &amp; SPEED
          </div>

          <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-[64px] text-[#08090c] tracking-[-0.025em] max-w-4xl mx-auto leading-[1.06] mb-6">
            Local-First Software: <br className="hidden sm:inline" />
            <span className="text-[#059669] italic">
              Zero Latency, True Privacy &amp; Offline Resilience
            </span>
          </h1>

          <p className="font-body text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
            Say goodbye to loading spinners, cloud outages, and corporate data harvesting. Junglans Solutions pioneers local-first software architecture where user data stays on client hardware, operations execute in microseconds, and sync happens seamlessly across devices.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 font-body text-sm">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-[#10B981] hover:bg-[#059669] text-white px-7 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-2"
            >
              <span>Build a Local-First Product</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>

            <Link
              to="/packages/trail"
              className="w-full sm:w-auto bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] border border-[#A7F3D0] px-7 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-2"
            >
              <span>Inspect @junglans/trail Library</span>
              <span className="text-[10px] bg-white text-[#059669] border border-[#A7F3D0] px-2 py-0.5 rounded-full font-mono">NPM</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-14">
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">0ms</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">Spinner Latency</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">Reads and writes hit local disk instantly</div>
            </div>
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">100%</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">Offline Capable</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">Full app functionality everywhere</div>
            </div>
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">WAL Journal</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">SQLite Reliability</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">High-speed ACID transaction integrity</div>
            </div>
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">Zero</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">Telemetry Leaks</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">No tracking scripts or data brokers</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#F4FBF7] border-t border-[#A7F3D0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
              FOUNDATIONAL MANIFESTO
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c]">
              Core Pillars of Local-First Software
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 mt-3">
              We engineer our systems according to formal local-first principles elevated for mission-critical enterprise environments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: 'PRINCIPLE 01',
                title: 'No Spinners & Instant Response',
                desc: 'All data reads and writes occur directly on local memory and fast NVMe disks. Users never wait for a round-trip network response to view or modify their data.'
              },
              {
                num: 'PRINCIPLE 02',
                title: 'Multi-Device Synchronization',
                desc: 'Your data effortlessly replicates between your desktop, tablet, and phone. State converges seamlessly whenever devices discover each other over local LAN or internet.'
              },
              {
                num: 'PRINCIPLE 03',
                title: 'Network is Optional',
                desc: 'Offline is the default operating model, not a fragile second-class error fallback. Work seamlessly on airplanes, remote field stations, or secured facilities.'
              },
              {
                num: 'PRINCIPLE 04',
                title: 'Conflict-Free Collaboration',
                desc: 'Powered by state-based CRDTs (Conflict-Free Replicated Data Types), concurrent edits merge deterministically without modal lock-ups or lossy overwrites.'
              },
              {
                num: 'PRINCIPLE 05',
                title: 'Data Longevity & Ownership',
                desc: 'Your data is stored in standard, accessible formats (SQLite files, JSON, or plain text). Your software and data remain 100% usable forever.'
              },
              {
                num: 'PRINCIPLE 06',
                title: 'Zero-Telemetry Privacy',
                desc: 'End-to-end encryption by default. Synchronization servers only route opaque encrypted binary deltas and possess zero cryptographic ability to read your content.'
              }
            ].map((pr, idx) => (
              <div key={idx} className="bg-white border border-[#A7F3D0] rounded-xl p-6 hover:border-[#10B981] transition">
                <div className="font-mono text-xs text-[#059669] font-medium mb-2">{pr.num}</div>
                <h3 className="font-body font-medium text-lg text-[#08090c] mb-2">{pr.title}</h3>
                <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed">{pr.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-white border-t border-[#A7F3D0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
              THE JUNGLANS OPEN-SOURCE STACK
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c]">
              Built on @junglans/trail Ecosystem
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 mt-3">
              We developed, tested, and published our own open-source suite of local-first libraries to solve state persistence, peer replication, and React synchronization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-6 hover:border-[#10B981] transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full font-medium">
                    CORE ENGINE
                  </span>
                  <span className="font-mono text-xs text-slate-400">npm package</span>
                </div>
                <h3 className="font-body font-medium text-xl text-[#08090c] mb-2">@junglans/trail</h3>
                <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  High-throughput local event streaming and WAL logger. Writes events to an append-only log with microsecond timestamping and vector clock metadata.
                </p>
              </div>
              <Link to="/packages/trail" className="font-mono text-xs font-medium text-[#059669] hover:underline flex items-center gap-1">
                <span>npm install @junglans/trail</span>
                <span>↗</span>
              </Link>
            </div>

            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-6 hover:border-[#10B981] transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full font-medium">
                    SYNC GATEWAY
                  </span>
                  <span className="font-mono text-xs text-slate-400">npm package</span>
                </div>
                <h3 className="font-body font-medium text-xl text-[#08090c] mb-2">@junglans/trail-server</h3>
                <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Ultra-lightweight WebSocket and socket sync coordinator. Relays encrypted delta changes between clients without maintaining application state or reading payloads.
                </p>
              </div>
              <Link to="/packages/trail-server" className="font-mono text-xs font-medium text-[#059669] hover:underline flex items-center gap-1">
                <span>npm install @junglans/trail-server</span>
                <span>↗</span>
              </Link>
            </div>

            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-6 hover:border-[#10B981] transition flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[11px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full font-medium">
                    REACT HOOKS
                  </span>
                  <span className="font-mono text-xs text-slate-400">npm package</span>
                </div>
                <h3 className="font-body font-medium text-xl text-[#08090c] mb-2">@junglans/trail-react</h3>
                <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                  Declarative React bindings. Offers <code className="bg-[#ECFDF5] text-[#059669] px-1 rounded font-mono">useTrailState</code> and reactive query subscriptions for instantaneous 60fps UI updates.
                </p>
              </div>
              <Link to="/packages/trail-react" className="font-mono text-xs font-medium text-[#059669] hover:underline flex items-center gap-1">
                <span>npm install @junglans/trail-react</span>
                <span>↗</span>
              </Link>
            </div>
          </div>

          {/* Light Theme Code Architecture Card (100% White + Light Green) */}
          <div className="bg-[#F8FAFC] border border-[#A7F3D0] rounded-xl p-6 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#A7F3D0]/60 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                <span className="font-mono text-xs text-slate-600 font-medium ml-2">architecture-example.ts</span>
              </div>
              <span className="font-mono text-xs text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full font-medium">
                100% LOCAL-FIRST
              </span>
            </div>
            <pre className="font-mono text-xs sm:text-sm text-slate-800 overflow-x-auto leading-relaxed bg-white p-5 rounded-lg border border-[#A7F3D0]/60">
{`import { createTrailStore } from '@junglans/trail';
import { useTrailQuery } from '@junglans/trail-react';

// 1. Initialize local SQLite WAL storage on client device
const store = createTrailStore({
  storage: 'sqlite-wal',
  databasePath: './enterprise-app.db',
  encryption: 'AES-256-GCM',
  sync: {
    peerDiscovery: 'local-lan',
    serverRelay: 'wss://internal.mesh.corp/trail'
  }
});

// 2. Instant local write: Zero network latency wait time (< 0.5ms)
await store.append('project.task.created', {
  id: 'task-108',
  title: 'Audit HIPAA Compliance Logs',
  status: 'in_progress',
  author: 'SecOps Lead'
});`}
            </pre>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#F4FBF7] border-t border-[#A7F3D0]/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
              FREQUENTLY ASKED QUESTIONS
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c]">
              Local-First Architecture FAQ
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 mt-2">
              Answers to common architecture, performance, and synchronization questions.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white border border-[#A7F3D0] rounded-xl overflow-hidden transition">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-body font-medium text-sm sm:text-base text-[#08090c] hover:text-[#059669] transition cursor-pointer"
                  aria-expanded={openFaq === idx}
                >
                  <span>{faq.q}</span>
                  <span className={`w-6 h-6 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#059669] flex-shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 text-xs sm:text-sm font-body text-slate-600 leading-relaxed border-t border-[#A7F3D0]/40 bg-[#F4FBF7]">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 md:px-12 bg-white border-t border-[#A7F3D0]/50">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-[#10B981] to-[#059669] text-white rounded-xl p-8 sm:p-12 text-center shadow-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#047857] text-white text-xs font-mono font-medium uppercase mb-4">
            UPGRADE FROM BRITTLE CLOUD SAAS
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-5xl text-white mb-4">
            Build Your Next Product with Local-First Engineering
          </h2>
          <p className="font-body text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto mb-8 leading-relaxed">
            Eliminate server downtime, reduce cloud infrastructure overhead by 90%, and give your users instant, delightful software that works unconditionally offline.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 font-body text-sm">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white hover:bg-[#ECFDF5] text-[#059669] px-7 py-3.5 rounded-lg font-medium transition shadow-sm"
            >
              Contact Local-First Architects
            </Link>
            <Link
              to="/packages"
              className="w-full sm:w-auto bg-[#047857] hover:bg-[#065f46] text-white border border-emerald-300/40 px-7 py-3.5 rounded-lg font-medium transition"
            >
              Explore Developer Packages Hub ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
