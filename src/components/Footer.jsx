import React from 'react';
import { Link } from 'react-router-dom';
import { blogsData } from '../data/blogsData';

export default function Footer() {
  return (
    <footer className="relative border-t border-[#A7F3D0]/70 mt-16 sm:mt-20 bg-white text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-14 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-1.5 flex items-center justify-center overflow-hidden flex-shrink-0">
              <img
                src="/squirrel_logo-128.webp"
                alt="Junglans Solutions — Enterprise Software & AI Systems"
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain rounded-lg"
              />
            </div>
            <span className="font-heading font-normal text-2xl text-[#08090c] tracking-[-0.02em]">
              Junglans Solutions
            </span>
          </div>
          <p className="font-body text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
            Pioneering local-first software architecture, sovereign private LLMs, and zero-telemetry enterprise software solutions.
          </p>
          <div className="font-mono text-[11px] text-slate-600 space-y-1 mb-4">
            <div className="flex items-center gap-1.5 font-medium text-[#08090c]">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-[#10B981]">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>Coimbatore, Tamil Nadu, India</span>
            </div>
            <div className="text-[10px] text-slate-500">Serving global enterprises &amp; engineering teams</div>
          </div>
          <div className="flex items-center gap-2.5 font-mono text-[11px] text-[#059669]">
            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
            <span className="font-medium tracking-wider">5 OPEN SOURCE LIBS // 20 APPS</span>
          </div>
        </div>

        <div>
          <div className="font-mono text-xs text-[#059669] uppercase tracking-widest mb-4 font-medium flex items-center gap-2">
            <span>Core Solutions</span>
            <span className="text-[9px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full">TECH</span>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm font-body">
            <li>
              <Link to="/ai-software-development" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between">
                <span>AI Software Development</span>
                <span className="text-[10px] font-mono text-[#059669]">IN</span>
              </Link>
            </li>
            <li>
              <Link to="/enterprise-ai" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between">
                <span>Enterprise AI Solutions</span>
                <span className="text-[10px] font-mono text-[#059669]">LLM</span>
              </Link>
            </li>
            <li>
              <Link to="/local-first-software" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between">
                <span>Local-First Software</span>
                <span className="text-[10px] font-mono text-[#059669]">WAL</span>
              </Link>
            </li>
            <li className="pt-2">
              <a href="/#request-solution" className="text-[#10B981] font-medium hover:text-[#059669] hover:underline transition">
                Request a Solution ↗
              </a>
            </li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-xs text-[#059669] uppercase tracking-widest mb-4 font-medium flex items-center gap-2">
            <span>Open Packages</span>
            <span className="text-[9px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full">NPM &amp; PYPI</span>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm font-body">
            <li><Link to="/packages/trail" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between"><span>@junglans/trail</span><span className="text-[10px] font-mono text-slate-400">npm</span></Link></li>
            <li><Link to="/packages/trail-server" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between"><span>@junglans/trail-server</span><span className="text-[10px] font-mono text-slate-400">npm</span></Link></li>
            <li><Link to="/packages/trail-react" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between"><span>@junglans/trail-react</span><span className="text-[10px] font-mono text-slate-400">npm</span></Link></li>
            <li><Link to="/packages/jung" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between"><span>jung</span><span className="text-[10px] font-mono text-slate-400">PyPI</span></Link></li>
            <li><Link to="/packages/junglans-trail" className="text-slate-600 hover:text-[#059669] transition flex items-center justify-between"><span>junglans-trail</span><span className="text-[10px] font-mono text-slate-400">PyPI</span></Link></li>
            <li className="pt-1"><Link to="/packages" className="text-[#10B981] font-medium hover:text-[#059669] hover:underline transition">Documentation Hub ↗</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-xs text-[#059669] uppercase tracking-widest mb-4 font-medium">Flagship Solutions</div>
          <ul className="space-y-2.5 text-xs sm:text-sm font-body">
            <li><Link to="/project/project-0" className="text-slate-600 hover:text-[#059669] transition">Junglans Project Manager</Link></li>
            <li><Link to="/project/project-1" className="text-slate-600 hover:text-[#059669] transition">Jung AI Sidecar</Link></li>
            <li><Link to="/project/project-2" className="text-slate-600 hover:text-[#059669] transition">Junglans IDE</Link></li>
            <li><Link to="/project/project-3" className="text-slate-600 hover:text-[#059669] transition">JunglansChat</Link></li>
            <li><Link to="/project/project-5" className="text-slate-600 hover:text-[#059669] transition">TalkToDB</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-xs text-[#059669] uppercase tracking-widest mb-4 font-medium">Company &amp; Info</div>
          <ul className="space-y-2.5 text-xs sm:text-sm font-body">
            <li><a href="/#solutions" className="text-slate-600 hover:text-[#059669] transition">About Junglans Solutions ↗</a></li>
            <li><Link to="/team" className="text-slate-600 hover:text-[#059669] transition">Our Engineering Team ↗</Link></li>
            <li><Link to="/blogs" className="text-[#10B981] font-medium hover:text-[#059669] hover:underline transition">Engineering Blogs ({blogsData.length || 15}) ↗</Link></li>
            <li><Link to="/contact" className="text-slate-600 hover:text-[#059669] transition">Contact Enterprise Sales ↗</Link></li>
            <li><Link to="/privacy" className="text-slate-600 hover:text-[#059669] transition">Privacy Policy</Link></li>
            <li><Link to="/terms" className="text-slate-600 hover:text-[#059669] transition">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#A7F3D0]/50 py-6 sm:py-8 text-center font-mono text-[10px] sm:text-xs text-slate-500 bg-[#ECFDF5]/60 px-4">
        © 2026 JUNGLANS SOLUTIONS // ALL RIGHTS RESERVED // COIMBATORE, TAMIL NADU, INDIA
      </div>
    </footer>
  );
}
