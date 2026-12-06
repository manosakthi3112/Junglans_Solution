import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { SITE_URL } from '../config';

export default function EnterpriseAiPage() {
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "How does Junglans deploy Enterprise AI within an air-gapped corporate network?",
      a: "We package quantized models (GGUF, AWQ, GPTQ) alongside containerized inference runtimes (vLLM, Ollama, ONNX Runtime) inside self-contained Docker/Podman environments. These containers require zero outbound internet connectivity, meaning sensitive intellectual property, patient records, or financial transactions never leave your secure internal perimeter."
    },
    {
      q: "How do we prevent AI models from hallucinatory or rogue tool execution?",
      a: "We enforce strict deterministic guardrails. By combining structured JSON schema output validation with state machines powered by our 'jung' multi-agent framework and cryptographic event logging in '@junglans/trail', all model actions are validated against explicit role-based access policies before execution."
    },
    {
      q: "Can Junglans Enterprise AI integrate with active directory, LDAP, and enterprise SSO?",
      a: "Yes. Our enterprise deployments integrate seamlessly with Okta, Azure Active Directory (Microsoft Entra ID), Keycloak, and standard SAML 2.0 / OAuth2 providers to guarantee fine-grained role-based access control (RBAC) across documents and model outputs."
    },
    {
      q: "What hardware or compute infrastructure is required to host private enterprise models?",
      a: "Modern 4-bit and 8-bit quantized Small Language Models (e.g., Llama 3 8B, Mistral 7B, Gemma 2 9B) can execute on single consumer GPUs (like RTX 4090 or Apple Silicon M2/M3/M4 Max) or modest enterprise servers (NVIDIA A10G/L4/A100). We right-size model architectures so you achieve low latency without millions in GPU overhead."
    },
    {
      q: "How is compliance and privacy addressed for HIPAA and GDPR?",
      a: "Because our software is architected with a local-first, zero-telemetry philosophy, data never leaves your chosen infrastructure. There are no third-party cloud data brokers, no outbound telemetry beacons, and all interactions are journaled locally into SQLite WAL logs for immediate auditor inspection."
    },
    {
      q: "What ongoing maintenance and support does Junglans Solutions provide?",
      a: "We offer dedicated Enterprise SLAs covering quarterly model upgrades, security patches, hardware optimization, performance tuning, and 24/7 incident response from our engineering center in Coimbatore, Tamil Nadu, India."
    }
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${SITE_URL}/enterprise-ai#service`,
        "name": "Enterprise AI Solutions & Private Infrastructure",
        "serviceType": "Enterprise Artificial Intelligence Architecture & Deployment",
        "description": "Sovereign enterprise AI solutions engineered for corporate security, on-premises execution, zero cloud telemetry, and autonomous multi-agent task automation.",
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
        "@id": `${SITE_URL}/enterprise-ai#breadcrumbs`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
          { "@type": "ListItem", "position": 2, "name": "Solutions", "item": `${SITE_URL}/#capabilities` },
          { "@type": "ListItem", "position": 3, "name": "Enterprise AI", "item": `${SITE_URL}/enterprise-ai` }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/enterprise-ai#faq`,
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
        title="Enterprise AI Solutions | Private LLMs & Multi-Agent Systems"
        description="Transform your enterprise with private, air-gapped AI solutions. We deliver sovereign on-premise LLMs, autonomous multi-agent pipelines, and zero-telemetry software for global corporations."
        path="/enterprise-ai"
        keywords="enterprise AI solutions, private LLM deployment, air-gapped AI, on-premise AI systems, enterprise multi-agent workflows, corporate AI architecture India, zero telemetry enterprise AI"
        jsonLd={jsonLd}
      />

      <div className="bg-[#F8FAFC] border-b border-[#A7F3D0]/50 py-3 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center gap-2 text-xs font-mono text-slate-500">
          <Link to="/" className="hover:text-[#10B981] transition">Home</Link>
          <span>/</span>
          <span>Solutions</span>
          <span>/</span>
          <span className="text-[#059669] font-medium">Enterprise AI</span>
        </div>
      </div>

      <section className="relative pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6 md:px-12 overflow-hidden bg-gradient-to-b from-[#ECFDF5]/60 via-white to-white">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] text-xs font-mono uppercase tracking-wider font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            MISSION-CRITICAL CORPORATE INTELLIGENCE
          </div>

          <h1 className="font-heading font-normal text-4xl sm:text-6xl md:text-[64px] text-[#08090c] tracking-[-0.025em] max-w-4xl mx-auto leading-[1.06] mb-6">
            Enterprise AI Solutions: <br className="hidden sm:inline" />
            <span className="text-[#059669] italic">
              Sovereign, Air-Gapped &amp; Auditable
            </span>
          </h1>

          <p className="font-body text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10">
            Empower your organization with custom enterprise artificial intelligence engineered for air-gapped security, zero external telemetry, and absolute intellectual property containment.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 font-body text-sm">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-[#10B981] hover:bg-[#059669] text-white px-7 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-2"
            >
              <span>Request Enterprise Briefing</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>

            <a
              href="/#request-solution"
              className="w-full sm:w-auto bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#059669] border border-[#A7F3D0] px-7 py-3.5 rounded-lg font-medium transition flex items-center justify-center gap-2"
            >
              <span>Request Custom Deployment</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto mt-14">
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">Air-Gapped</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">Total Isolation</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">Runs without public internet access</div>
            </div>
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">Zero Leak</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">IP Protection</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">No vendor retention or AI retraining</div>
            </div>
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">WAL Traced</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">Cryptographic Audit</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">Immutable local SQLite event trails</div>
            </div>
            <div className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-5 text-left">
              <div className="font-heading font-normal text-2xl sm:text-3xl text-[#059669]">Fixed Cost</div>
              <div className="font-body font-medium text-xs text-[#08090c] mt-1">Predictable Budget</div>
              <div className="font-body text-[11px] text-slate-500 mt-0.5">Zero surprise per-token cloud bills</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#F4FBF7] border-t border-[#A7F3D0]/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
              ENTERPRISE PILLARS
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c]">
              Architected for High-Assurance Workloads
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 mt-3">
              We design enterprise systems where security, compliance, speed, and privacy are first-class architectural constraints, not afterthoughts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Sovereign Model Infrastructure',
                desc: 'Self-hosted model deployments on private bare-metal clusters, AWS GovCloud, or on-premise workstations. Optimized with vLLM, flash-attention, and dynamic batching for peak multi-user throughput.',
                tag: 'Zero Cloud Vendor Lock-In'
              },
              {
                title: 'Multi-Agent Workflow Automation',
                desc: 'Deploy autonomous agent networks orchestrating complex internal workflows: contract analysis, financial reconciliations, DevOps incident triage, and automated code review with human-in-the-loop safeguards.',
                tag: 'Powered by PyPI: jung'
              },
              {
                title: 'Private Enterprise Document Vaults',
                desc: 'Secure retrieval-augmented generation (RAG) across millions of internal patents, clinical trials, internal wikis, and ERP records. Zero external API leaks with air-gapped vector stores.',
                tag: 'Hybrid Dense & Sparse Search'
              },
              {
                title: 'Compliance & Zero-Telemetry Architecture',
                desc: 'Designed to meet strict regulatory expectations (GDPR, HIPAA, and air-gapped standards). Software contains zero tracking scripts, no phone-home mechanisms, and zero hidden analytical beacons.',
                tag: 'Verifiable Open Source Codebase'
              },
              {
                title: 'Immutable Local Event Auditing',
                desc: 'Every prompt, model generation, agent step, and authorization decision is persisted immediately to high-speed SQLite Write-Ahead Logs via @junglans/trail.',
                tag: 'npm: @junglans/trail-server'
              },
              {
                title: 'Continuous Fine-Tuning & Quantization',
                desc: 'We fine-tune open-weights models (using LoRA, QLoRA, and DPO) directly on your enterprise vocabulary, terminology, and workflows, optimizing them for maximum accuracy and minimal inference latency.',
                tag: 'Custom Domain Adaptation'
              }
            ].map((p, i) => (
              <div
                key={i}
                className="bg-white border border-[#A7F3D0] rounded-xl p-7 hover:border-[#10B981] hover:shadow-md transition group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] flex items-center justify-center text-[#059669] font-mono text-xs font-medium mb-5">
                    0{i + 1}
                  </div>
                  <h3 className="font-body font-medium text-lg text-[#08090c] mb-2 group-hover:text-[#059669] transition">
                    {p.title}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {p.desc}
                  </p>
                </div>
                <div className="font-mono text-[11px] text-[#059669] font-medium pt-3 border-t border-slate-100">
                  {p.tag}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Deployment Blueprint (100% Light Theme) */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-white border-t border-[#A7F3D0]/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
              SYSTEM ARCHITECTURE
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c]">
              Enterprise Sovereign Pipeline
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 mt-2">
              A breakdown of how enterprise requests traverse private infrastructure without touching external cloud services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                step: 'STEP 01',
                title: 'Internal Client Request',
                desc: 'User interacts via native desktop app (React + @junglans/trail-react) or internal Web UI with zero public internet routing.'
              },
              {
                step: 'STEP 02',
                title: 'Audit & State Ingestion',
                desc: '@junglans/trail records request timestamp, user role, and parameters directly to local SQLite WAL with cryptographic integrity.'
              },
              {
                step: 'STEP 03',
                title: 'Sovereign Model Inference',
                desc: "Private on-premise GPU cluster executes quantized LLM or multi-agent swarm using Python 'jung' framework."
              },
              {
                step: 'STEP 04',
                title: 'Sanitized Output Delivery',
                desc: 'Output evaluated against enterprise guardrails, returned to client at < 20ms latency with zero data leakage.'
              }
            ].map((s, i) => (
              <div key={i} className="bg-[#F4FBF7] border border-[#A7F3D0] rounded-xl p-6">
                <div className="font-mono text-xs text-[#059669] font-medium mb-2">{s.step}</div>
                <h4 className="font-body font-medium text-base text-[#08090c] mb-2">{s.title}</h4>
                <p className="font-body text-xs text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-12 bg-[#F4FBF7] border-t border-[#A7F3D0]/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <div className="font-mono text-xs uppercase tracking-widest text-[#059669] font-medium mb-2">
              ENTERPRISE QUESTIONS &amp; COMPLIANCE
            </div>
            <h2 className="font-heading font-normal text-3xl sm:text-5xl text-[#08090c]">
              Enterprise AI FAQ
            </h2>
            <p className="font-body text-sm sm:text-base text-slate-600 mt-2">
              Detailed answers for CTOs, CISOs, and enterprise IT decision-makers.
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
            ENTERPRISE DEPLOYMENT READY
          </div>
          <h2 className="font-heading font-normal text-3xl sm:text-5xl text-white mb-4">
            Secure Your Enterprise AI Architecture Today
          </h2>
          <p className="font-body text-sm sm:text-base text-emerald-50 max-w-2xl mx-auto mb-8 leading-relaxed">
            Schedule a technical consultation with our engineering architects in Coimbatore, India. We analyze your corporate infrastructure and deliver a sovereign AI deployment roadmap.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 font-body text-sm">
            <Link
              to="/contact"
              className="w-full sm:w-auto bg-white hover:bg-[#ECFDF5] text-[#059669] px-7 py-3.5 rounded-lg font-medium transition shadow-sm"
            >
              Contact Enterprise Architecture Team
            </Link>
            <Link
              to="/packages"
              className="w-full sm:w-auto bg-[#047857] hover:bg-[#065f46] text-white border border-emerald-300/40 px-7 py-3.5 rounded-lg font-medium transition"
            >
              Inspect Open Source Codebases ↗
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
