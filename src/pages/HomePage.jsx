import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import { blogsData } from '../data/blogsData';
import { websitesData } from '../data/websitesData';
import { packagesData } from '../data/packagesData';
import InteractiveTerminal from '../components/InteractiveTerminal';
import ProductComparisonMatrix from '../components/ProductComparisonMatrix';
import EnterpriseCalculator from '../components/EnterpriseCalculator';
import FounderSpotlight from '../components/FounderSpotlight';
import Seo from '../components/Seo';
import FaqSection from '../components/FaqSection';
import { SITE_URL, CONTACT_EMAIL } from '../config';

export default function HomePage() {
  const [selectedProductTab, setSelectedProductTab] = useState('project-0');
  const [filterCategory, setFilterCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Stage simulation state
  const [stageScanActive, setStageScanActive] = useState(false);
  const [diffMode, setDiffMode] = useState('human-ai');
  const [activeAgentIndex, setActiveAgentIndex] = useState(0);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'Lead Architect', text: 'Deployment strategy approved for v2.4 release.', time: '10:42 AM' }
  ]);
  const [sqlQueryExecuted, setSqlQueryExecuted] = useState(false);

  // Enterprise Solutions Inquiry Form State
  const [solutionForm, setSolutionForm] = useState({
    name: '',
    email: '',
    organization: '',
    solutionArea: 'Custom AI Software Development',
    requirements: '',
  });
  const [submissionSuccess, setSubmissionSuccess] = useState(false);

  const handleSolutionSubmit = (e) => {
    e.preventDefault();
    if (!solutionForm.name.trim() || !solutionForm.email.trim()) return;
    setSubmissionSuccess(true);
  };

  const mailtoInquiryHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    `Solution Inquiry: ${solutionForm.solutionArea} — ${solutionForm.organization || solutionForm.name}`
  )}&body=${encodeURIComponent(
    `Name: ${solutionForm.name}\nWork Email: ${solutionForm.email}\nOrganization: ${solutionForm.organization || 'N/A'}\nSolution Area: ${solutionForm.solutionArea}\n\nRequirements:\n${solutionForm.requirements || 'N/A'}`
  )}`;

  // Filter 5 main products for Ecosystem Stage
  const mainProducts = projectsData.filter((p) => p.isMainProduct);
  const currentStageProduct = projectsData.find((p) => p.id === selectedProductTab) || mainProducts[0];

  // Filter all 20 projects for Showcase Grid
  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory = filterCategory === 'all' || project.category === filterCategory;
    const matchesSearch =
      searchQuery === '' ||
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.badge.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.highlights.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F4FBF7] text-[#08090c] bg-precision-grid relative overflow-hidden">
      <Seo
        path="/"
        title="Junglans Solutions — AI Software Development & Enterprise Local-First Solutions"
        description="Junglans Solutions is a premier AI software development and local-first enterprise solutions company based in Coimbatore, Tamil Nadu, India. 20 products, zero cloud telemetry, and 5 open-source developer libraries."
        keywords="Junglans Solutions, AI software development company, enterprise AI solutions, local-first software architecture, private LLM deployment, zero telemetry software, Coimbatore India"
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            name: 'Junglans Solutions',
            alternateName: ['Junglans', 'Junglans Solutions India', 'Junglans Ecosystem', 'Junglans AI'],
            url: SITE_URL,
            inLanguage: 'en-US',
            description:
              'Premier AI software development company and local-first systems laboratory in Coimbatore, India. Enterprise AI, private LLMs, and 5 open-source developer libraries.',
            publisher: {
              '@type': 'Organization',
              name: 'Junglans Solutions',
              url: SITE_URL,
              logo: `${SITE_URL}/squirrel_logo.webp`
            },
            potentialAction: {
              '@type': 'SearchAction',
              target: `${SITE_URL}/packages?q={search_term_string}`,
              'query-input': 'required name=search_term_string'
            },
            hasPart: [
              {
                '@type': 'WebPage',
                name: 'AI Software Development Services',
                description: 'Custom AI software engineering, private on-premise LLMs, autonomous multi-agent systems, and natural language DB querying.',
                url: `${SITE_URL}/ai-software-development`
              },
              {
                '@type': 'WebPage',
                name: 'Enterprise AI Solutions',
                description: 'Sovereign, air-gapped enterprise AI systems, role-based LLM security, and private document retrieval.',
                url: `${SITE_URL}/enterprise-ai`
              },
              {
                '@type': 'WebPage',
                name: 'Local-First Software Architecture',
                description: 'Zero-telemetry, offline-first application development powered by SQLite WAL and the @junglans/trail ecosystem.',
                url: `${SITE_URL}/local-first-software`
              },
              {
                '@type': 'WebPage',
                name: 'Developer Packages & Documentation',
                description: 'Official open-source libraries across npm and PyPI: @junglans/trail, @junglans/trail-server, @junglans/trail-react, jung, and junglans-trail.',
                url: `${SITE_URL}/packages`
              },
              {
                '@type': 'WebPage',
                name: 'Engineering Blogs',
                description: 'Deep-dive technical articles on machine learning, local-first architectures, and AI evaluation.',
                url: `${SITE_URL}/blogs`
              },
              {
                '@type': 'WebPage',
                name: 'Our Team & Leadership',
                description: 'Founding engineers, AI architects, and leadership team behind Junglans Solutions.',
                url: `${SITE_URL}/team`
              },
              {
                '@type': 'WebPage',
                name: 'Contact Enterprise Sales',
                description: 'Direct contact channel for enterprise inquiries, architecture audits, and licensing.',
                url: `${SITE_URL}/contact`
              }
            ]
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            '@id': `${SITE_URL}/#organization`,
            name: 'Junglans Solutions',
            url: SITE_URL,
            logo: `${SITE_URL}/squirrel_logo.webp`,
            image: `${SITE_URL}/squirrel_logo.webp`,
            email: 'enterprise@junglans.io',
            description:
              'Junglans Solutions is an AI software development company and local-first software architecture studio headquartered in Coimbatore, Tamil Nadu, India.',
            foundingDate: '2024',
            founder: {
              '@type': 'Person',
              name: 'Manosakthi Thiyagarajan',
              jobTitle: 'Founder & Lead AI Architect',
              url: 'https://github.com/manot6114'
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Coimbatore',
              addressRegion: 'Tamil Nadu',
              postalCode: '641001',
              addressCountry: 'IN'
            },
            areaServed: ['India', 'Worldwide'],
            sameAs: [
              'https://github.com/manot6114',
              'https://www.linkedin.com/company/junglans-solutions'
            ],
            knowsAbout: [
              'AI software development',
              'Enterprise AI solutions',
              'Local-first enterprise software',
              'AI developer tools',
              'Zero-telemetry architecture',
              'Multi-agent AI systems',
              'End-to-end encrypted communication',
              'Natural language SQL',
              'ROS robotics'
            ]
          },
          {
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Junglans Solutions Key Sitelinks',
            itemListElement: [
              {
                '@type': 'SiteNavigationElement',
                position: 1,
                name: 'AI Software Development',
                description: 'Custom AI software engineering, sovereign LLMs, and multi-agent systems built in India.',
                url: `${SITE_URL}/ai-software-development`
              },
              {
                '@type': 'SiteNavigationElement',
                position: 2,
                name: 'Enterprise AI Solutions',
                description: 'Air-gapped private LLMs, sovereign RAG, and compliance-ready corporate intelligence.',
                url: `${SITE_URL}/enterprise-ai`
              },
              {
                '@type': 'SiteNavigationElement',
                position: 3,
                name: 'Local-First Software Architecture',
                description: 'Zero-telemetry, offline-first applications powered by SQLite WAL and CRDTs.',
                url: `${SITE_URL}/local-first-software`
              },
              {
                '@type': 'SiteNavigationElement',
                position: 4,
                name: 'Developer Packages & Documentation',
                description: 'Official open-source libraries across npm and PyPI: @junglans/trail, @junglans/trail-server, @junglans/trail-react, jung, and junglans-trail.',
                url: `${SITE_URL}/packages`
              },
              {
                '@type': 'SiteNavigationElement',
                position: 5,
                name: 'Engineering Blogs & AI Research',
                description: 'Deep-dive technical guides on machine learning metrics, LLM evaluation, and RAG systems.',
                url: `${SITE_URL}/blogs`
              },
              {
                '@type': 'SiteNavigationElement',
                position: 6,
                name: 'Contact Enterprise Sales',
                description: 'Connect with Junglans Solutions for enterprise licensing, custom deployments, and developer inquiries.',
                url: `${SITE_URL}/contact`
              }
            ]
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What is Junglans Solutions?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Junglans Solutions is a software company building a 20-product ecosystem of local-first enterprise applications — AI developer tools, encrypted communication, data infrastructure, finance, and productivity software engineered for privacy, performance, and zero cloud telemetry.'
                }
              },
              {
                '@type': 'Question',
                name: 'Are Junglans products cloud-based?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "No. Every Junglans product operates on-device by default with a local-first architecture. Cloud sync is optional, end-to-end encrypted, and never includes telemetry or logging."
                }
              },
              {
                '@type': 'Question',
                name: 'Is JunglansChat end-to-end encrypted?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. JunglansChat uses a zero-knowledge security protocol that encrypts direct messages, team channels, document transfers, and video calls end-to-end.'
                }
              },
              {
                '@type': 'Question',
                name: 'What is TalkToDB?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'TalkToDB is a natural language SQL assistant that lets anyone query enterprise databases with plain English or voice commands, converting questions into SQL, charts, and spoken recaps automatically.'
                }
              },
              {
                '@type': 'Question',
                name: 'How does local-first architecture work?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Local-first means all processing, storage, and analysis happens on the user's device. Compiled Rust and C++ binaries execute natively with zero latency and zero mandatory network calls, keeping sensitive data under your control."
                }
              },
              {
                '@type': 'Question',
                name: 'Do you offer custom solutions and enterprise licensing?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Yes. Junglans Solutions provides custom AI engineering, enterprise licensing for all 20 products, team onboarding, and air-gapped deployments for organizations globally, including India. Contact enterprise@junglans.io for a pilot.'
                }
              }
            ]
          }
        ]}
      />

      {/* Dynamic Ambient Light Green Glow Spheres */}
      <div className="absolute top-20 left-1/4 w-[350px] sm:w-[650px] h-[350px] sm:h-[650px] bg-[#10B981]/12 rounded-full blur-[140px] pointer-events-none animate-pulse-glow"></div>
      <div className="absolute top-96 right-1/4 w-[300px] sm:w-[550px] h-[300px] sm:h-[550px] bg-[#34D399]/16 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

      {/* Hero Band */}
      <section className="relative px-4 sm:px-6 md:px-12 pt-10 sm:pt-16 md:pt-24 pb-14 sm:pb-20 md:pb-24 border-b border-[#A7F3D0]/70 bg-white/80 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full relative z-10 animate-fade-in-up">
          {/* Responsive Status Pill */}
          <div className="inline-flex items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-xs text-[#08090c] bg-[#ECFDF5] border border-[#A7F3D0] px-3 sm:px-3.5 py-1.5 rounded-full mb-6 sm:mb-8 max-w-full">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#10B981] animate-pulse-ring flex-shrink-0"></span>
            <span className="tracking-wider sm:tracking-widest uppercase font-medium text-[#059669] truncate">
              JUNGLANS SOLUTIONS <span className="hidden sm:inline">// ENTERPRISE AI &amp; LOCAL-FIRST SYSTEMS</span>
            </span>
            <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-[#10B981] text-white font-medium font-mono text-[9px] sm:text-[10px] flex-shrink-0">
              20 APPS
            </span>
          </div>

          {/* Main Editorial Serif Hero Headline */}
          <h1 className="font-heading font-normal text-4xl min-[360px]:text-5xl sm:text-6xl md:text-7xl lg:text-[74px] leading-[1.06] tracking-[-0.025em] mb-5 sm:mb-6 text-[#08090c]">
            AI Software Development <br className="hidden min-[480px]:inline" />
            <span className="text-[#059669] italic">
              &amp; Enterprise Local-First Solutions.
            </span>
          </h1>

          {/* Subtitle / Description */}
          <p className="font-body text-base sm:text-lg md:text-xl text-slate-600 mb-8 sm:mb-10 max-w-3xl leading-[1.55]">
            Junglans Solutions engineers sovereign artificial intelligence, private LLM agents, and local-first software applications from Coimbatore, Tamil Nadu, India. Built for zero cloud telemetry, sub-millisecond execution, and full data sovereignty across 20 enterprise apps and 5 open-source developer libraries.
          </p>

          {/* Primary & Secondary CTA Cluster */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
            <a
              href="#ecosystem"
              className="font-body text-sm bg-[#10B981] hover:bg-[#059669] text-white px-6 sm:px-7 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-2.5 shadow-sm w-full sm:w-auto text-center"
            >
              <span>Explore 5 Flagships</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:gap-3 w-full sm:w-auto">
              <a
                href="#request-solution"
                className="font-body text-sm bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] border border-[#A7F3D0] px-4 sm:px-6 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-1.5 text-center"
              >
                Request a Solution ↗
              </a>

              <a
                href="#showcase"
                className="font-body text-sm bg-white hover:bg-[#F4FBF7] text-[#08090c] border border-[#A7F3D0] px-4 sm:px-6 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-1.5 text-center"
              >
                All 20 Products
              </a>
            </div>
          </div>

          {/* Quick Value Metrics Strip */}
          <div className="grid grid-cols-2 min-[640px]:grid-cols-4 gap-3 sm:gap-4 pt-8 sm:pt-10 mt-8 sm:mt-12 border-t border-[#A7F3D0]/60 max-w-4xl">
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] flex-shrink-0"></span>
              <div className="min-w-0">
                <div className="font-mono text-[9px] sm:text-[10px] text-slate-500 uppercase truncate">Architecture</div>
                <div className="font-body font-medium text-xs sm:text-sm text-[#08090c] truncate">100% Local-First</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0]">
              <span className="w-2 h-2 rounded-full bg-[#059669] flex-shrink-0"></span>
              <div className="min-w-0">
                <div className="font-mono text-[9px] sm:text-[10px] text-slate-500 uppercase truncate">Telemetry</div>
                <div className="font-body font-medium text-xs sm:text-sm text-[#08090c] truncate">Zero Cloud Log</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0]">
              <span className="w-2 h-2 rounded-full bg-[#10B981] flex-shrink-0"></span>
              <div className="min-w-0">
                <div className="font-mono text-[9px] sm:text-[10px] text-slate-500 uppercase truncate">Binaries</div>
                <div className="font-body font-medium text-xs sm:text-sm text-[#08090c] truncate">Compiled Rust/C++</div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-[#F4FBF7] border border-[#A7F3D0]">
              <span className="w-2 h-2 rounded-full bg-[#059669] flex-shrink-0"></span>
              <div className="min-w-0">
                <div className="font-mono text-[9px] sm:text-[10px] text-slate-500 uppercase truncate">Portfolio</div>
                <div className="font-body font-medium text-xs sm:text-sm text-[#08090c] truncate">20 Enterprise Apps</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Enterprise Solutions Manifesto Section */}
      <section id="solutions" className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-16 sm:py-24">
        <div className="grid lg:grid-cols-2 gap-10 sm:gap-14 items-start">
          <div>
            <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-widest">
              WHO WE ARE // JUNGLANS SOLUTIONS
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl md:text-5xl tracking-[-0.02em] text-[#08090c] mb-6 leading-[1.1]">
              A local-first enterprise software company built for privacy and performance.
            </h2>
            <div className="font-body text-sm sm:text-base text-slate-600 leading-[1.6] space-y-4 max-w-2xl">
              <p>
                <strong className="text-[#08090c] font-medium">Junglans Solutions engineers sovereign enterprise software ecosystems.</strong> From our laboratory in Coimbatore, Tamil Nadu, India, we design 20 production applications across AI developer tools, encrypted communication, data infrastructure, finance, and organizational productivity.
              </p>
              <p>
                Every Junglans solution is built on a local-first foundation: native compiled binaries in Rust and C++, zero cloud telemetry, and cryptographic guarantees. Cloud synchronization — when enabled — is optional, end-to-end encrypted, and fully auditable.
              </p>
              <p>
                From enterprise codebase intelligence with Junglans Project Manager to natural language database querying with TalkToDB, our systems are engineered for compliance-ready, air-gapped, and zero-trust enterprise deployments worldwide.
              </p>
            </div>
          </div>

          <div className="rounded-xl p-6 sm:p-8 bg-[#ECFDF5]/80 border border-[#A7F3D0]">
            <div className="font-mono text-xs text-[#059669] mb-5 font-medium uppercase tracking-widest">
              WHY ENTERPRISES CHOOSE JUNGLANS SOLUTIONS
            </div>
            <div className="space-y-3.5 font-body text-sm text-slate-700">
              <div className="p-4 rounded-lg bg-white border border-[#A7F3D0]">
                <h3 className="font-body font-medium text-[#08090c] text-base mb-1">Local-First Architecture</h3>
                <p className="text-xs sm:text-sm text-slate-600">All 20 enterprise applications execute on-device by default — keeping critical corporate data strictly within your perimeter.</p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-[#A7F3D0]">
                <h3 className="font-body font-medium text-[#08090c] text-base mb-1">Zero-Telemetry Guarantee</h3>
                <p className="text-xs sm:text-sm text-slate-600">No cloud logging, no silent tracking, and no third-party data leakage — cryptographically verifiable and audit-ready.</p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-[#A7F3D0]">
                <h3 className="font-body font-medium text-[#08090c] text-base mb-1">Enterprise-Grade Security</h3>
                <p className="text-xs sm:text-sm text-slate-600">AES-256-GCM authenticated encryption, memory-safe runtimes, and air-gapped readiness for regulated industries.</p>
              </div>
              <div className="p-4 rounded-lg bg-white border border-[#A7F3D0]">
                <h3 className="font-body font-medium text-[#08090c] text-base mb-1">AI-Native Engineering</h3>
                <p className="text-xs sm:text-sm text-slate-600">Autonomous multi-agent AI pipelines, natural language SQL, and private on-premise LLM inference built in.</p>
              </div>
            </div>
            <div className="font-body text-xs sm:text-sm text-slate-700 mt-6 pt-4 border-t border-[#A7F3D0] flex items-center justify-between">
              <span>Enterprise licensing &amp; custom integrations:</span>
              <a href="#request-solution" className="font-medium underline text-[#059669] hover:text-[#10B981]">
                Request Solution ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Banner */}
      <div className="py-4 sm:py-5 border-y border-[#A7F3D0]/70 bg-white mb-12 sm:mb-16 overflow-hidden">
        <div className="marquee">
          <div className="marquee-content font-heading text-lg sm:text-2xl font-normal text-[#059669]/45 tracking-wider">
            <span>JUNGLANS SOLUTIONS</span> <span className="text-[#10B981]">/</span>
            <span>ENTERPRISE AI SOLUTIONS</span> <span className="text-[#10B981]">/</span>
            <span>LOCAL-FIRST ARCHITECTURE</span> <span className="text-[#10B981]">/</span>
            <span>ZERO-TRUST SECURITY</span> <span className="text-[#10B981]">/</span>
            <span>SOVEREIGN LLMS</span> <span className="text-[#10B981]">/</span>
            <span>20 ENTERPRISE APPS</span> <span className="text-[#10B981]">/</span>
          </div>
          <div className="marquee-content font-heading text-lg sm:text-2xl font-normal text-[#059669]/45 tracking-wider" aria-hidden="true">
            <span>JUNGLANS SOLUTIONS</span> <span className="text-[#10B981]">/</span>
            <span>ENTERPRISE AI SOLUTIONS</span> <span className="text-[#10B981]">/</span>
            <span>LOCAL-FIRST ARCHITECTURE</span> <span className="text-[#10B981]">/</span>
            <span>ZERO-TRUST SECURITY</span> <span className="text-[#10B981]">/</span>
            <span>SOVEREIGN LLMS</span> <span className="text-[#10B981]">/</span>
            <span>20 ENTERPRISE APPS</span> <span className="text-[#10B981]">/</span>
          </div>
        </div>
      </div>

      {/* Core Services & Architecture Pillars Section */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-16 mb-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
            CORE SOLUTIONS &amp; ARCHITECTURAL PILLARS
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c] tracking-[-0.02em]">
            Custom AI &amp; Local-First Engineering Services
          </h2>
          <p className="font-body text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Specialized engineering capabilities tailored for enterprise organizations demanding absolute privacy, sub-millisecond execution, and air-gapped sovereignty.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/ai-software-development"
            className="bg-white border border-[#A7F3D0] rounded-xl p-7 sm:p-8 hover:border-[#10B981] hover:shadow-lg transition-all duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-1 rounded-full font-medium">
                  DEVELOPMENT SERVICES
                </span>
                <span className="font-mono text-xs text-[#059669] font-medium">INDIA</span>
              </div>
              <h3 className="font-body font-medium text-lg sm:text-xl text-[#08090c] group-hover:text-[#059669] transition mb-2.5">
                AI Software Development
              </h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed mb-5">
                Custom enterprise AI software, sovereign on-premise LLMs, autonomous multi-agent systems with Python &apos;jung&apos;, and natural language database querying.
              </p>
            </div>
            <div className="pt-4 border-t border-[#A7F3D0]/50 flex items-center justify-between text-xs font-mono font-medium text-[#059669]">
              <span>Explore AI Services</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          <Link
            to="/enterprise-ai"
            className="bg-white border border-[#A7F3D0] rounded-xl p-7 sm:p-8 hover:border-[#10B981] hover:shadow-lg transition-all duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-1 rounded-full font-medium">
                  SOVEREIGN INFRASTRUCTURE
                </span>
                <span className="font-mono text-xs text-[#059669] font-medium">AIR-GAPPED</span>
              </div>
              <h3 className="font-body font-medium text-lg sm:text-xl text-[#08090c] group-hover:text-[#059669] transition mb-2.5">
                Enterprise AI Solutions
              </h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed mb-5">
                Air-gapped LLM deployments, role-based access security, zero external data leakage, private RAG vaults, and deterministic multi-agent workflows.
              </p>
            </div>
            <div className="pt-4 border-t border-[#A7F3D0]/50 flex items-center justify-between text-xs font-mono font-medium text-[#059669]">
              <span>Explore Enterprise AI</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>

          <Link
            to="/local-first-software"
            className="bg-white border border-[#A7F3D0] rounded-xl p-7 sm:p-8 hover:border-[#10B981] hover:shadow-lg transition-all duration-200 group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-1 rounded-full font-medium">
                  ZERO TELEMETRY
                </span>
                <span className="font-mono text-xs text-[#059669] font-medium">CRDT / WAL</span>
              </div>
              <h3 className="font-body font-medium text-lg sm:text-xl text-[#08090c] group-hover:text-[#059669] transition mb-2.5">
                Local-First Software Architecture
              </h3>
              <p className="font-body text-sm text-slate-600 leading-relaxed mb-5">
                Zero-spinner offline applications, sub-millisecond SQLite WAL writes, multi-device peer synchronization with the @junglans/trail open-source ecosystem.
              </p>
            </div>
            <div className="pt-4 border-t border-[#A7F3D0]/50 flex items-center justify-between text-xs font-mono font-medium text-[#059669]">
              <span>Explore Local-First</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Section 1: Main 5 Products Ecosystem Stage (100% White & Light Green) */}
      <section id="ecosystem" className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-16 mb-16 sm:mb-20 border-t border-[#A7F3D0]/60">
        <div className="mb-10 sm:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 sm:gap-8">
          <div>
            <div className="font-mono text-xs text-[#059669] mb-3 font-medium tracking-widest uppercase">
              SEC_01 // THE_MAIN_ECOSYSTEM
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl tracking-[-0.02em] text-[#08090c] leading-[1.1]">
              A solution for every <br className="hidden sm:inline" />
              layer of the stack.
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Interact with our 5 flagship enterprise solutions below. Switch tabs to inspect live capability simulators.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Left Tabs */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {mainProducts.map((product) => {
              const isActive = selectedProductTab === product.id;
              return (
                <button
                  key={product.id}
                  onClick={() => setSelectedProductTab(product.id)}
                  className={`text-left p-4 sm:p-5 rounded-xl flex items-center gap-3.5 sm:gap-4 transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#10B981] shadow-md lg:translate-x-1.5 ring-2 ring-[#10B981]/20'
                      : 'bg-white/70 border-[#A7F3D0]/50 hover:bg-white hover:border-[#A7F3D0]'
                  }`}
                >
                  <div
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center text-white flex-shrink-0 shadow-xs"
                    style={{ backgroundColor: product.color }}
                    dangerouslySetInnerHTML={{ __html: product.iconSvg }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className={`font-body text-base font-medium truncate ${isActive ? 'text-[#08090c]' : 'text-slate-600'}`}>
                      {product.name}
                    </div>
                    <div className="font-mono text-[10px] text-[#059669] tracking-wider uppercase truncate">
                      {product.ecosystemTag}
                    </div>
                  </div>
                  {isActive && (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse-ring flex-shrink-0"></span>
                  )}
                </button>
              );
            })}

            <div className="mt-2 p-5 sm:p-6 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/70 animate-fade-in-up">
              <div className="font-mono text-xs text-[#059669] mb-2 font-medium uppercase tracking-wider">FLAGSHIP BRIEF</div>
              <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                {currentStageProduct.summary}
              </p>
              <Link
                to={`/project/${currentStageProduct.id}`}
                className="font-body text-xs sm:text-sm text-[#059669] font-medium hover:text-[#10B981] transition flex items-center gap-2 group"
              >
                <span>Open Dedicated Product Page</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="group-hover:translate-x-1 transition-transform">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>
          </div>

          {/* Right Stage Screen Display (White & Light Green Product Mockup Card) */}
          <div className="lg:col-span-8">
            <div className="bg-white border border-[#A7F3D0] rounded-xl p-5 sm:p-7 md:p-8 min-h-[480px] sm:min-h-[540px] md:h-[580px] shadow-sm flex flex-col justify-between transition-all duration-300 relative overflow-hidden">
              {/* Header Bar */}
              <div className="flex flex-wrap justify-between items-center pb-4 border-b border-[#E2E8F0] gap-2 sticky top-0 bg-white z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                  <span className="font-mono text-[10px] sm:text-xs text-slate-500 ml-2 font-medium uppercase truncate max-w-[180px] sm:max-w-none">
                    {currentStageProduct.name} // LIVE_SIMULATOR
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="px-2.5 py-1 bg-[#F4FBF7] text-slate-700 text-[10px] font-mono rounded-full border border-[#A7F3D0]">
                    {currentStageProduct.badge}
                  </span>
                  <span className="px-2.5 py-1 bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-[10px] font-mono rounded-full flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
                    LIVE
                  </span>
                </div>
              </div>

              {/* Dynamic Interactive Preview Mockup Content */}
              <div className="flex-1 py-5 sm:py-6 overflow-y-auto font-mono text-xs sm:text-sm">
                {currentStageProduct.id === 'project-0' && (
                  <div className="space-y-4">
                    <div className="p-4 sm:p-5 bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <span className="text-xs text-slate-600 font-medium">WORKSPACE SCANNER CONTROL</span>
                        <button
                          onClick={() => setStageScanActive(!stageScanActive)}
                          className="px-4 py-2 bg-[#10B981] hover:bg-[#059669] text-white text-xs rounded-lg transition cursor-pointer font-medium w-full sm:w-auto"
                        >
                          {stageScanActive ? 'Stop Scanner' : 'Trigger Deep Scan'}
                        </button>
                      </div>
                      <div className="space-y-2.5 text-slate-700 text-xs">
                        <div className="flex flex-col sm:flex-row justify-between p-3 bg-white rounded-lg border border-[#E2E8F0] gap-1">
                          <span className="font-mono text-[#08090c]">/src/core/services</span>
                          <span className={stageScanActive ? 'text-[#059669] font-medium animate-pulse' : 'text-[#10B981] font-medium'}>
                            {stageScanActive ? 'SCANNING 4,832 LOC...' : '4,832 LOC VERIFIED'}
                          </span>
                        </div>
                        <div className="flex justify-between p-3 bg-white rounded-lg border border-[#E2E8F0]">
                          <span className="font-mono text-[#08090c]">HealthCheck.ts</span>
                          <span className="text-[#10B981] font-medium">100% HEALTH SCORE</span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl">
                        <div className="text-[10px] text-[#059669]">SCAN SPEED</div>
                        <div className="text-xl font-normal font-heading text-[#08090c] mt-1">100K+ LOC/s</div>
                      </div>
                      <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl">
                        <div className="text-[10px] text-[#059669]">TELEMETRY</div>
                        <div className="text-xl font-normal font-heading text-[#059669] mt-1">ZERO</div>
                      </div>
                      <div className="p-4 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl">
                        <div className="text-[10px] text-[#059669]">SECURITY</div>
                        <div className="text-xl font-normal font-heading text-[#08090c] mt-1">LOCAL</div>
                      </div>
                    </div>
                  </div>
                )}

                {currentStageProduct.id === 'project-1' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2 mb-2">
                      <button
                        onClick={() => setDiffMode('human-ai')}
                        className={`px-3.5 py-2 text-xs rounded-lg font-medium cursor-pointer transition ${
                          diffMode === 'human-ai'
                            ? 'bg-[#10B981] text-white'
                            : 'bg-[#F4FBF7] text-slate-600 border border-[#A7F3D0] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        Human vs AI Attribution
                      </button>
                      <button
                        onClick={() => setDiffMode('cost')}
                        className={`px-3.5 py-2 text-xs rounded-lg font-medium cursor-pointer transition ${
                          diffMode === 'cost'
                            ? 'bg-[#10B981] text-white'
                            : 'bg-[#F4FBF7] text-slate-600 border border-[#A7F3D0] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        Token Cost Audit
                      </button>
                    </div>
                    <div className="p-4 bg-[#F4FBF7] border border-[#A7F3D0] text-slate-800 rounded-xl space-y-2.5 text-xs font-mono animate-fade-in-up overflow-x-auto">
                      <div className="text-[#059669] font-medium">// GIT COMMIT ATTRIBUTION LOG</div>
                      <div>commit 9f8a2b1 (HEAD -&gt; main)</div>
                      <div className="text-slate-500">Author: Lead Dev &lt;dev@enterprise.io&gt;</div>
                      {diffMode === 'human-ai' ? (
                        <>
                          <div className="text-blue-600 font-medium">AI Prompt Linked: &quot;Refactor auth middleware&quot;</div>
                          <div className="text-[#059669] font-medium">+ 48 lines AI generated, - 12 lines refactored</div>
                        </>
                      ) : (
                        <>
                          <div className="text-amber-700 font-medium">Token Cost: 1,420 tokens (₹350)</div>
                          <div className="text-[#059669] font-medium">Model Route: Local Quantized Execution</div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {currentStageProduct.id === 'project-2' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl">
                      <div className="text-xs text-slate-500 mb-3 font-medium">MULTI-AGENT COLLABORATION PIPELINE</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        {[
                          { name: 'Agent 1: Understanding', role: 'Parsed requirement scope', color: 'text-purple-700' },
                          { name: 'Agent 2: Decomposer', role: 'Split task into 3 sub-tasks', color: 'text-blue-700' },
                          { name: 'Agent 3: Optimizer', role: 'Audited performance path', color: 'text-amber-700' },
                          { name: 'Agent 4: Coder', role: 'Generated verified patch', color: 'text-[#059669]' }
                        ].map((ag, i) => (
                          <div
                            key={i}
                            onClick={() => setActiveAgentIndex(i)}
                            className={`p-3.5 rounded-lg border cursor-pointer transition-all duration-200 ${
                              activeAgentIndex === i
                                ? 'bg-white border-[#10B981] ring-2 ring-[#10B981]/20'
                                : 'bg-white/70 border-slate-200 hover:bg-white'
                            }`}
                          >
                            <div className={`font-medium ${ag.color}`}>{ag.name}</div>
                            <div className="text-slate-500 text-[11px] mt-1">{ag.role}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {currentStageProduct.id === 'project-3' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl space-y-3">
                      <div className="flex justify-between items-center border-b border-[#A7F3D0]/60 pb-2.5">
                        <span className="text-xs font-medium text-[#08090c] truncate"># enterprise-security-channel</span>
                        <span className="text-[10px] text-[#059669] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full border border-[#A7F3D0] flex-shrink-0">
                          E2EE
                        </span>
                      </div>
                      <div className="space-y-2 text-xs max-h-36 overflow-y-auto">
                        {chatMessages.map((msg, i) => (
                          <div key={i} className="bg-white p-3 rounded-lg border border-slate-200 animate-fade-in-up">
                            <div className="font-medium text-[#08090c] flex justify-between">
                              <span>{msg.sender}</span>
                              <span className="text-[10px] text-slate-400">{msg.time}</span>
                            </div>
                            <div className="text-slate-600 mt-1">{msg.text}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex gap-2 pt-2">
                        <input
                          type="text"
                          placeholder="Type encrypted message..."
                          className="flex-1 editorial-input px-3 py-2 text-xs"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && e.target.value) {
                              setChatMessages([
                                ...chatMessages,
                                { sender: 'You (Encrypted)', text: e.target.value, time: 'Now' }
                              ]);
                              e.target.value = '';
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {currentStageProduct.id === 'project-5' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-[#F4FBF7] border border-[#A7F3D0] text-slate-800 rounded-xl font-mono text-xs space-y-3">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <span className="text-[#059669] font-medium">// VOICE/TEXT QUERY ASSISTANT</span>
                        <button
                          onClick={() => setSqlQueryExecuted(true)}
                          className="px-3.5 py-2 bg-[#10B981] hover:bg-[#059669] text-white rounded-lg text-xs transition cursor-pointer font-medium"
                        >
                          Execute Test Query
                        </button>
                      </div>
                      <div className="p-3 bg-white rounded-lg border border-slate-200 text-[#08090c]">
                        &quot;Show total enterprise spend per quarter&quot;
                      </div>
                      {sqlQueryExecuted && (
                        <div className="p-3 bg-white rounded-lg border border-[#10B981] text-[#059669] text-[11px] space-y-1 animate-fade-in-up">
                          <div className="font-medium">✓ EXECUTED IN 0.4ms [READ-ONLY ENFORCED]</div>
                          <div className="text-slate-700">Q1: ₹1.2 Crores | Q2: ₹1.4 Crores | Q3: ₹1.8 Crores | Q4: ₹2.1 Crores</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Stage Footer CTA */}
              <div className="pt-4 border-t border-[#E2E8F0] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white z-10">
                <div>
                  <div className="font-body font-medium text-base text-[#08090c]">
                    {currentStageProduct.name}
                  </div>
                  <div className="font-body text-xs text-slate-500 truncate max-w-[280px]">
                    {currentStageProduct.tagline}
                  </div>
                </div>
                <Link
                  to={`/project/${currentStageProduct.id}`}
                  className="font-body text-xs bg-[#10B981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-lg font-medium transition flex items-center justify-center gap-2"
                >
                  <span>Open Dedicated Page</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1B: Live Website Projects Showcase */}
      <section id="websites" className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-20 mb-16 sm:mb-20 border-t border-[#A7F3D0]/60">
        <div className="mb-10 sm:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div>
            <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              SEC_01-B // LIVE_WEBSITE_PORTFOLIO // {websitesData.length}_DEPLOYED
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl tracking-[-0.02em] text-[#08090c] leading-[1.08]">
              Websites we shipped — <br className="hidden sm:inline" />
              <span className="text-[#059669] italic">
                live &amp; production-ready.
              </span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-body text-sm sm:text-base text-slate-600 leading-relaxed">
              From WebGL luxury fashion to AI workflow automation — fully-deployed, responsive, high-performance websites built by Junglans Solutions. Every link opens live.
            </p>
            <div className="flex flex-wrap gap-2 mt-4 font-mono text-[10px]">
              <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">3D / WEBGL</span>
              <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">AI WORKFLOWS</span>
              <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">EDTECH</span>
              <span className="px-2.5 py-1 rounded-full bg-white text-slate-600 border border-[#A7F3D0]">LIVE PRODUCTION</span>
            </div>
          </div>
        </div>

        {/* Responsive Website Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {websitesData.map((site) => (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group glow-card flex flex-col justify-between p-5 sm:p-6 relative bg-white"
            >
              <div className="shimmer-line"></div>

              {/* Browser Chrome Mock */}
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></span>
                </div>
                <div className="flex items-center gap-2 min-w-0 flex-1 ml-3">
                  <div className="flex-1 min-w-0 bg-[#F4FBF7] border border-[#A7F3D0] rounded-full px-2.5 py-1 flex items-center gap-1.5">
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-[#10B981] flex-shrink-0">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    <span className="font-mono text-[10px] text-slate-500 truncate">{site.domain}</span>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] font-mono text-[9px] flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                    LIVE
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-105 flex-shrink-0"
                    style={{ backgroundColor: site.color }}
                    dangerouslySetInnerHTML={{ __html: site.iconSvg }}
                  />
                  <span className="font-mono text-[9px] sm:text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] text-center">
                    {site.badge}
                  </span>
                </div>

                <div className="font-mono text-[10px] text-[#059669] tracking-wider uppercase font-medium mb-1">
                  {site.ecosystemTag}
                </div>

                <h3 className="font-body text-lg sm:text-xl font-medium text-[#08090c] mb-1.5 group-hover:text-[#059669] transition-colors">
                  {site.name}
                </h3>

                <p className="font-body text-xs text-[#059669] font-medium mb-3 line-clamp-1">{site.tagline}</p>

                <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                  {site.summary}
                </p>

                <div className="space-y-1.5 mb-5">
                  {site.highlights.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 font-mono text-[11px] text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0"></span>
                      <span className="truncate">{h}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-2 mb-5">
                  {site.metrics.slice(0, 4).map((m, i) => (
                    <div key={i} className="bg-[#F4FBF7] border border-[#A7F3D0]/80 rounded-lg px-2.5 py-2">
                      <div className="font-mono text-[8px] text-slate-500 uppercase tracking-wider truncate">{m.label}</div>
                      <div className="font-mono text-[11px] font-medium text-[#08090c] truncate">{m.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <span className="font-mono text-xs font-medium text-[#08090c] group-hover:text-[#059669] transition-colors flex items-center gap-1.5">
                  <span>VISIT LIVE SITE</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </span>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-[#10B981] text-white font-medium group-hover:bg-[#059669] transition">
                  ↗ OPEN
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA Bar for Websites */}
        <div className="mt-8 sm:mt-10 p-5 sm:p-6 rounded-xl bg-white border border-[#A7F3D0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-[#10B981] flex items-center justify-center text-white flex-shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="2" y1="12" x2="22" y2="12"></line>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <div>
              <div className="font-body font-medium text-sm sm:text-base text-[#08090c]">
                Need a high-performance website or AI platform like these?
              </div>
              <div className="font-body text-xs text-slate-500">
                Junglans Solutions ships WebGL, AI integrations, e-commerce &amp; ed-tech systems cleanly and rapidly.
              </div>
            </div>
          </div>
          <a
            href="#request-solution"
            className="font-body text-xs sm:text-sm bg-[#10B981] hover:bg-[#059669] text-white px-6 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2 w-full sm:w-auto flex-shrink-0"
          >
            <span>Start Your Website Project</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </section>

      {/* Section 1C: Open-Source Developer Packages Showcase */}
      <section id="packages" className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-20 mb-16 sm:mb-20 border-t border-[#A7F3D0]/60">
        <div className="mb-10 sm:mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
          <div>
            <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              SEC_01-C // DEVELOPER_PACKAGES // NPM &amp; PYPI
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl tracking-[-0.02em] text-[#08090c] leading-[1.08]">
              Official open-source libraries &amp; sidecars.
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <Link
              to="/packages"
              className="font-body text-sm bg-[#10B981] hover:bg-[#059669] text-white px-5 py-3 rounded-lg font-medium transition flex items-center gap-2"
            >
              <span>Explore All Documentation &amp; APIs</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        </div>

        {/* Packages Cards Grid on Home */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {packagesData.slice(0, 3).map((pkg) => (
            <div
              key={pkg.id}
              className="p-6 sm:p-7 rounded-xl bg-white border border-[#A7F3D0] hover:border-[#10B981] hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] uppercase font-medium px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                    {pkg.registry}
                  </span>
                  <span className="font-mono text-[11px] text-[#059669] font-medium">
                    v{pkg.version}
                  </span>
                </div>
                <h3 className="font-body font-medium text-xl text-[#08090c] group-hover:text-[#059669] transition-colors mb-2">
                  <Link to={`/packages/${pkg.slug}`}>{pkg.name}</Link>
                </h3>
                <p className="font-body text-xs sm:text-sm text-slate-600 line-clamp-3 mb-4 leading-relaxed">
                  {pkg.summary}
                </p>
                <div className="p-3 rounded-lg bg-[#F4FBF7] border border-[#A7F3D0] text-[#08090c] font-mono text-[11px] mb-5 overflow-x-auto whitespace-nowrap">
                  <span className="text-[#059669] font-medium">$ </span>
                  {pkg.installCommands.npm}
                </div>
              </div>

              <div className="pt-3.5 border-t border-[#A7F3D0]/50 flex items-center justify-between font-mono text-xs">
                <a
                  href={pkg.registryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 hover:text-[#059669] transition"
                >
                  npm page ↗
                </a>
                <Link
                  to={`/packages/${pkg.slug}`}
                  className="text-[#059669] font-medium hover:underline"
                >
                  Docs &amp; Guide →
                </Link>
              </div>
            </div>
          ))}

          {/* PyPI Packages Card (100% Light White & Mint Theme) */}
          <div className="p-6 sm:p-8 rounded-xl bg-white text-[#08090c] border border-[#A7F3D0] flex flex-col justify-between col-span-1 md:col-span-2 lg:col-span-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#A7F3D0]/60">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-[10px] uppercase font-medium px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                    PyPI
                  </span>
                  <span className="font-mono text-xs text-[#059669] font-medium">
                    Python 3.8+ &amp; 3.11+
                  </span>
                </div>
                <h3 className="font-heading font-normal text-2xl sm:text-3xl text-[#08090c]">
                  Python Ecosystem: <code className="font-mono text-[#059669]">jung</code> &amp; <code className="font-mono text-[#059669]">junglans-trail</code>
                </h3>
                <p className="font-body text-xs sm:text-sm text-slate-600 max-w-2xl mt-1.5">
                  AI-assisted development Git sidecar (prompt-to-diff attribution) and embedded local-first FastAPI telemetry middleware.
                </p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <Link
                  to="/packages/jung"
                  className="font-body text-xs bg-[#10B981] hover:bg-[#059669] text-white px-4 py-2.5 rounded-lg font-medium transition"
                >
                  jung Docs ↗
                </Link>
                <Link
                  to="/packages/junglans-trail"
                  className="font-body text-xs bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] border border-[#A7F3D0] px-4 py-2.5 rounded-lg font-medium transition"
                >
                  junglans-trail Docs ↗
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 font-mono text-xs">
              <div className="p-3.5 bg-[#F4FBF7] rounded-lg border border-[#A7F3D0]">
                <span className="text-slate-600 font-body text-xs">Install jung sidecar:</span>
                <div className="text-[#059669] font-medium mt-1">$ pip install jung</div>
              </div>
              <div className="p-3.5 bg-[#F4FBF7] rounded-lg border border-[#A7F3D0]">
                <span className="text-slate-600 font-body text-xs">Install FastAPI middleware:</span>
                <div className="text-[#059669] font-medium mt-1">$ pip install junglans-trail</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Terminal CLI Simulator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <InteractiveTerminal />
      </div>

      {/* Section 2: Full Portfolio Showcase Grid (All 20 Projects) */}
      <section id="showcase" className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-20 mb-16 sm:mb-20 border-t border-[#A7F3D0]/60">
        <div className="mb-10 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-widest">
              SEC_02 // COMPLETE_SOLUTIONS_PORTFOLIO
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl tracking-[-0.02em] text-[#08090c] leading-[1.08]">
              Explore all enterprise <br className="hidden sm:inline" />
              <span className="text-[#059669] italic">
                software applications.
              </span>
            </h2>
          </div>
          <p className="font-body text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Click any product card below to navigate directly to its dedicated page featuring custom capabilities and enterprise deployment details.
          </p>
        </div>

        {/* Live Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-2 max-w-full font-body text-xs sm:text-sm">
            {[
              { id: 'all', label: 'All Solutions' },
              { id: 'ai-tools', label: 'AI & Intelligence' },
              { id: 'dev-tools', label: 'Dev Tools' },
              { id: 'finance', label: 'Finance' },
              { id: 'productivity', label: 'Productivity' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilterCategory(cat.id)}
                className={`px-4 py-2 rounded-lg font-medium transition cursor-pointer whitespace-nowrap border ${
                  filterCategory === cat.id
                    ? 'bg-[#10B981] text-white border-[#10B981]'
                    : 'bg-white text-slate-600 border-[#A7F3D0] hover:bg-[#ECFDF5] hover:text-[#059669]'
                }`}
              >
                {cat.label}
              </button>
            ))}
            <a
              href="#websites"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('websites')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-4 py-2 rounded-lg font-medium border transition cursor-pointer whitespace-nowrap bg-[#ECFDF5] text-[#059669] border-[#10B981] hover:bg-[#10B981] hover:text-white flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
              <span>Websites — {websitesData.length} Live ↗</span>
            </a>
          </div>

          <div className="relative w-full md:w-[280px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search 20 solutions..."
              className="w-full editorial-input px-4 py-2.5 pl-10 text-xs font-mono"
            />
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="absolute left-3.5 top-3 text-slate-400">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-[#08090c] font-mono"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* 20 Dynamic Cards */}
        {filteredProjects.length === 0 ? (
          <div className="p-8 sm:p-12 text-center rounded-xl border border-[#A7F3D0] bg-white">
            <p className="font-mono text-xs sm:text-sm text-slate-600 mb-4">No solutions found matching &quot;{searchQuery}&quot;</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterCategory('all');
              }}
              className="font-body text-xs bg-[#10B981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-lg font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="glow-card group p-6 flex flex-col justify-between relative cursor-pointer"
              >
                <div className="shimmer-line"></div>

                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-105"
                      style={{ backgroundColor: project.color }}
                      dangerouslySetInnerHTML={{ __html: project.iconSvg }}
                    />
                    <span className="font-mono text-[9px] sm:text-[10px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="font-body text-lg font-medium text-[#08090c] mb-2 group-hover:text-[#059669] transition-colors">
                    {project.name}
                  </h3>

                  <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 sm:mb-5 line-clamp-2">
                    {project.summary}
                  </p>

                  <div className="space-y-2 mb-6">
                    {project.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2 font-mono text-[10px] sm:text-[11px] text-slate-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] flex-shrink-0"></span>
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono font-medium text-[#08090c] group-hover:text-[#059669] transition-colors">
                  <span>OPEN DEDICATED PAGE</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="transform group-hover:translate-x-1.5 transition-transform">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Side-by-Side Product Comparison Matrix */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <ProductComparisonMatrix />
      </div>

      {/* Section 3: Capabilities Bento Grid */}
      <section id="capabilities" className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-20 border-t border-[#A7F3D0]/60">
        <div className="mb-10 sm:mb-14 text-center">
          <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-widest">
            SEC_03 // CORE CAPABILITIES &amp; ENGINEERING
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-5xl tracking-[-0.02em] text-[#08090c]">
            Engineered for enterprise scale &amp; robotics.
          </h2>
          <p className="font-body text-base sm:text-lg text-slate-600 mt-3 sm:mt-4 max-w-2xl mx-auto leading-relaxed">
            A unified 20-product ecosystem built on core principles of privacy, performance, multi-agent AI, ROS robotics, and zero-trust security.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Card 01 */}
          <div className="rounded-xl p-6 sm:p-8 md:col-span-2 flex flex-col justify-between bg-white border border-[#A7F3D0] hover:border-[#10B981] transition-all">
            <div>
              <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-wider">01 // LOCAL-FIRST ARCHITECTURE</div>
              <h3 className="font-heading font-normal text-2xl sm:text-3xl mb-3 text-[#08090c]">Your data stays strictly under your control.</h3>
              <p className="font-body text-sm sm:text-base text-slate-600 max-w-lg leading-relaxed">
                Every product in the 20-application Junglans portfolio operates on-device by default. Cloud sync is optional, end-to-end encrypted, and zero-telemetry guaranteed.
              </p>
            </div>
            <div className="font-mono text-xs text-slate-600 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mt-6">
              <div className="bg-[#ECFDF5] p-3.5 sm:p-4 rounded-lg border border-[#A7F3D0]">
                <div className="text-slate-500 mb-1 text-[10px]">STORAGE</div>
                <div className="text-[#059669] font-medium text-xs sm:text-sm">ON-DEVICE</div>
              </div>
              <div className="bg-[#ECFDF5] p-3.5 sm:p-4 rounded-lg border border-[#A7F3D0]">
                <div className="text-slate-500 mb-1 text-[10px]">PORTFOLIO</div>
                <div className="text-[#059669] font-medium text-xs sm:text-sm">20 APPS</div>
              </div>
              <div className="bg-[#ECFDF5] p-3.5 sm:p-4 rounded-lg border border-[#A7F3D0]">
                <div className="text-slate-500 mb-1 text-[10px]">TELEMETRY</div>
                <div className="text-[#059669] font-medium text-xs sm:text-sm">ZERO</div>
              </div>
            </div>
          </div>

          {/* Card 02 */}
          <div className="rounded-xl p-6 sm:p-8 flex flex-col justify-between bg-[#ECFDF5]/80 border border-[#A7F3D0] hover:border-[#10B981] transition-all">
            <div>
              <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-wider">02 // PERFORMANCE ENGINE</div>
              <h3 className="font-body text-xl font-medium mb-2 text-[#08090c]">Sub-millisecond query execution.</h3>
              <p className="font-body text-xs sm:text-sm text-slate-600">Native Rust/C++ compilation and optimized memory layouts ensure instant responsiveness.</p>
            </div>
            <div className="text-3xl sm:text-4xl font-normal text-[#10B981] font-heading mt-6">0.4ms</div>
          </div>

          {/* Card 03 */}
          <div className="rounded-xl p-6 sm:p-8 flex flex-col justify-between bg-white border border-[#A7F3D0] hover:border-[#10B981] transition-all">
            <div>
              <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-wider">03 // ROS &amp; ROBOTICS NODES</div>
              <h3 className="font-body text-xl font-medium mb-2 text-[#08090c]">ROS1 / ROS2 Hardware Control.</h3>
              <p className="font-body text-xs sm:text-sm text-slate-600">Robotic software nodes, sensor telemetry, and hardware automation systems led by Co-Founder Sri Kanish P.</p>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4 font-mono text-[10px]">
              <span className="bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded-full border border-[#A7F3D0]">ROS1 / ROS2</span>
              <span className="bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded-full border border-[#A7F3D0]">HARDWARE</span>
            </div>
          </div>

          {/* Card 04 */}
          <div className="rounded-xl p-6 sm:p-8 flex flex-col justify-between bg-white border border-[#A7F3D0] hover:border-[#10B981] transition-all">
            <div>
              <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-wider">04 // DEVOPS &amp; CI/CD AUTOMATION</div>
              <h3 className="font-body text-xl font-medium mb-2 text-[#08090c]">Docker &amp; Terraform Cloud Automation.</h3>
              <p className="font-body text-xs sm:text-sm text-slate-600">Zero-downtime deployment pipelines, containerization, and infrastructure-as-code led by Yashika P.</p>
            </div>
            <div className="flex flex-wrap gap-1.5 mt-4 font-mono text-[10px]">
              <span className="bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded-full border border-[#A7F3D0]">DOCKER</span>
              <span className="bg-[#ECFDF5] text-[#059669] px-2.5 py-1 rounded-full border border-[#A7F3D0]">TERRAFORM</span>
            </div>
          </div>

          {/* Card 05 */}
          <div className="rounded-xl p-6 sm:p-8 flex flex-col justify-between bg-[#ECFDF5]/80 border border-[#A7F3D0] hover:border-[#10B981] transition-all">
            <div>
              <div className="font-mono text-xs text-[#059669] mb-3 font-medium uppercase tracking-wider">05 // ZERO-TRUST SECURITY</div>
              <h3 className="font-body text-xl font-medium mb-2 text-[#08090c]">Air-Gapped &amp; Zero-Telemetry Architecture.</h3>
              <p className="font-body text-xs sm:text-sm text-slate-600 mb-3">AES-256-GCM encryption, memory-safe execution, and full sovereign data privacy.</p>
              <Link to="/contact" className="font-mono text-xs text-[#059669] font-medium hover:text-[#10B981] hover:underline flex items-center gap-1">
                Inquire About Enterprise Deployments ↗
              </Link>
            </div>
            <div className="flex gap-2 mt-4 font-mono text-[10px]">
              <span className="bg-[#10B981] text-white px-3 py-1 rounded-full">AIR-GAPPED VERIFIED</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Enterprise ROI & Cost Calculator */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <EnterpriseCalculator />
      </div>

      {/* ENGINEERING & AI RESEARCH BLOGS HIGHLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="font-mono text-xs text-[#059669] uppercase tracking-widest font-medium mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
              JUNGLANS RESEARCH // KNOWLEDGE BASE
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl text-[#08090c] tracking-[-0.02em]">
              Engineering &amp; AI Research Blogs
            </h2>
          </div>
          <Link
            to="/blogs"
            className="font-body text-xs sm:text-sm bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-5 py-2.5 rounded-lg font-medium hover:bg-[#10B981] hover:text-white transition flex items-center gap-2"
          >
            Explore All {blogsData.length} Technical Articles ↗
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogsData.slice(0, 3).map((blog) => (
            <Link
              key={blog.id}
              to={`/blog/${blog.slug}`}
              className="bg-white border border-[#A7F3D0] rounded-xl p-6 hover:border-[#10B981] hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2.5 py-0.5 rounded-full font-medium truncate">
                    {blog.category}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {blog.readTime}
                  </span>
                </div>
                <h3 className="font-body font-medium text-lg text-[#08090c] group-hover:text-[#059669] transition-colors mb-2 line-clamp-2">
                  {blog.title}
                </h3>
                <p className="font-body text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-2">
                  {blog.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded-full text-white font-body font-medium text-[9px] flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: blog.author?.color || '#10B981' }}
                  >
                    {blog.author?.avatar || 'JS'}
                  </div>
                  <span className="font-body font-medium text-xs text-slate-700">{blog.author?.name || 'Junglans Architect'}</span>
                </div>
                <span className="font-mono text-xs text-[#059669] font-medium">
                  Read ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FOUNDER & LEAD ARCHITECT SPOTLIGHT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <FounderSpotlight />
      </div>

      {/* FAQ Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        <FaqSection
          heading="Junglans Solutions — Frequently Asked Questions"
          intro="Answers to the most common questions about Junglans Solutions, our local-first architecture, enterprise products, and custom deployment options."
          items={[
            {
              q: 'What is Junglans Solutions?',
              a: 'Junglans Solutions is a software engineering company building a 20-product ecosystem of local-first enterprise applications — AI developer tools, encrypted communication, data infrastructure, finance, and productivity software engineered for privacy, performance, and zero cloud telemetry.'
            },
            {
              q: 'Do you offer custom solutions and enterprise licensing?',
              a: 'Yes. Junglans Solutions provides custom AI engineering, private on-premise LLM deployments, enterprise licensing for all 20 products, team onboarding, and custom integrations for organizations globally, including India. Use the solutions inquiry form below or contact enterprise@junglans.io.'
            },
            {
              q: 'Are Junglans products cloud-based?',
              a: 'No. Every Junglans product operates on-device by default with a local-first architecture. Cloud sync is optional, end-to-end encrypted, and never includes telemetry or logging.'
            },
            {
              q: 'Is JunglansChat end-to-end encrypted?',
              a: 'Yes. JunglansChat uses a zero-knowledge security protocol that encrypts direct messages, team channels, document transfers, and video calls end-to-end.'
            },
            {
              q: 'What is TalkToDB?',
              a: 'TalkToDB is a natural language SQL assistant that lets anyone query enterprise databases with plain English or voice commands, converting questions into SQL, charts, and spoken recaps automatically.'
            },
            {
              q: 'How does local-first architecture work?',
              a: "Local-first means all processing, storage, and analysis happens on the user's device. Compiled Rust and C++ binaries execute natively with zero latency and zero mandatory network calls, keeping sensitive data under your control."
            }
          ]}
        />
      </div>

      {/* Enterprise Deployment CTA Band — Light Green Callout Card */}
      <section id="enterprise" className="relative max-w-5xl mx-auto px-4 sm:px-6 md:px-12 py-12 sm:py-16 text-center">
        <div className="rounded-xl p-8 sm:p-12 md:p-16 bg-gradient-to-r from-[#10B981] to-[#059669] text-white shadow-lg">
          <div className="font-mono text-xs text-emerald-100 mb-4 font-medium uppercase tracking-widest">
            SEC_04 // ENTERPRISE_DEPLOYMENT
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-5xl md:text-6xl mb-5 sm:mb-6 tracking-[-0.02em] text-white leading-[1.08]">
            Deploy Junglans Solutions <br className="hidden sm:inline" />
            for your organization.
          </h2>
          <p className="font-body text-base sm:text-lg text-emerald-50 mb-8 sm:mb-10 max-w-lg mx-auto leading-relaxed">
            Enterprise licensing for all 20 software products, air-gapped onboarding, and custom AI feature integrations tailored to your stack.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="mailto:enterprise@junglans.io"
              className="font-body text-sm bg-white hover:bg-[#ECFDF5] text-[#059669] px-8 py-3.5 rounded-lg font-medium transition inline-flex items-center justify-center gap-2.5 w-full sm:w-auto shadow-sm"
            >
              <span>Contact Enterprise Sales</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </a>
            <a
              href="#request-solution"
              className="font-body text-sm bg-[#047857] hover:bg-[#065f46] text-white border border-emerald-300/40 px-7 py-3.5 rounded-lg font-medium transition inline-flex items-center justify-center w-full sm:w-auto"
            >
              Request Custom Solution ↓
            </a>
          </div>
        </div>
      </section>

      {/* Enterprise Solutions Inquiry Form Section */}
      <section id="request-solution" className="relative max-w-4xl mx-auto px-4 sm:px-6 md:px-12 pt-4 pb-20 sm:pb-28">
        <div className="rounded-xl p-6 sm:p-10 md:p-12 border border-[#A7F3D0] bg-white shadow-sm relative overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 relative z-10">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
              ENTERPRISE SOLUTIONS // CUSTOM DEPLOYMENT INQUIRY
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-4xl tracking-[-0.02em] text-[#08090c] mb-3">
              Request a Custom Solution or Pilot
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 leading-relaxed">
              Partner with Junglans Solutions to deploy sovereign local-first software, private on-premise LLMs, and custom AI systems tailored to your organization&apos;s security and performance goals.
            </p>
          </div>

          {submissionSuccess ? (
            <div className="p-6 sm:p-8 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-center relative z-10 animate-fade-in-up">
              <div className="w-12 h-12 rounded-full bg-[#10B981] text-white flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <h3 className="font-heading font-normal text-2xl text-[#08090c] mb-2">
                Solution Inquiry Received
              </h3>
              <p className="font-body text-sm text-slate-600 max-w-md mx-auto mb-6 leading-relaxed">
                Thank you, <strong className="text-[#08090c] font-medium">{solutionForm.name}</strong>. Our solutions engineering team has prepared your inquiry for{' '}
                <strong className="text-[#08090c] font-medium">{solutionForm.solutionArea}</strong> and will connect with you at{' '}
                <strong className="text-[#08090c] font-medium">{solutionForm.email}</strong>.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={mailtoInquiryHref}
                  className="font-body text-xs sm:text-sm bg-[#10B981] hover:bg-[#059669] text-white px-5 py-2.5 rounded-lg font-medium transition cursor-pointer"
                >
                  Send via Email Client ({CONTACT_EMAIL}) ↗
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmissionSuccess(false);
                    setSolutionForm({
                      name: '',
                      email: '',
                      organization: '',
                      solutionArea: 'Custom AI Software Development',
                      requirements: ''
                    });
                  }}
                  className="font-body text-xs sm:text-sm font-medium text-[#059669] bg-white border border-[#A7F3D0] px-5 py-2.5 rounded-lg hover:bg-[#F4FBF7] transition cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSolutionSubmit} className="space-y-4 sm:space-y-5 max-w-xl mx-auto relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-700 uppercase tracking-wider mb-1.5">
                    Full Name <span className="text-[#10B981]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={solutionForm.name}
                    onChange={(e) => setSolutionForm({ ...solutionForm, name: e.target.value })}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full font-body text-sm px-3.5 py-2.5 h-10 editorial-input"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-medium text-slate-700 uppercase tracking-wider mb-1.5">
                    Work Email <span className="text-[#10B981]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={solutionForm.email}
                    onChange={(e) => setSolutionForm({ ...solutionForm, email: e.target.value })}
                    placeholder="e.g. name@company.com"
                    className="w-full font-body text-sm px-3.5 py-2.5 h-10 editorial-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono text-xs font-medium text-slate-700 uppercase tracking-wider mb-1.5">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={solutionForm.organization}
                    onChange={(e) => setSolutionForm({ ...solutionForm, organization: e.target.value })}
                    placeholder="e.g. Acme Enterprises Pvt. Ltd."
                    className="w-full font-body text-sm px-3.5 py-2.5 h-10 editorial-input"
                  />
                </div>

                <div>
                  <label className="block font-mono text-xs font-medium text-slate-700 uppercase tracking-wider mb-1.5">
                    Solution Focus
                  </label>
                  <select
                    value={solutionForm.solutionArea}
                    onChange={(e) => setSolutionForm({ ...solutionForm, solutionArea: e.target.value })}
                    className="w-full font-body text-sm px-3.5 h-10 editorial-input"
                  >
                    <option>Custom AI Software Development</option>
                    <option>Enterprise Air-Gapped AI</option>
                    <option>Local-First Architecture (@junglans/trail)</option>
                    <option>20-Product Enterprise Suite Pilot</option>
                    <option>WebGL / High-Performance Web Platform</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono text-xs font-medium text-slate-700 uppercase tracking-wider mb-1.5">
                  Project Scope &amp; Requirements <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <textarea
                  rows={3}
                  value={solutionForm.requirements}
                  onChange={(e) => setSolutionForm({ ...solutionForm, requirements: e.target.value })}
                  placeholder="e.g. Air-gapped LLM deployment and TalkToDB integration for 100 engineers..."
                  className="w-full font-body text-sm px-3.5 py-2.5 editorial-input"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full font-body text-sm bg-[#10B981] hover:bg-[#059669] text-white py-3 px-6 rounded-lg font-medium transition flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Custom Solution</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </button>
              </div>

              <p className="font-mono text-[11px] text-center text-slate-500 pt-1">
                Zero Telemetry · Air-Gapped &amp; On-Premise Deployments · Coimbatore, India &amp; Global
              </p>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
