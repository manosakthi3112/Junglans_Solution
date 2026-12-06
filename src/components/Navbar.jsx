import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { blogsData } from '../data/blogsData';

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'services' | 'products' | 'company' | null

  const timeoutRef = useRef(null);
  const navRef = useRef(null);

  const handleMouseEnter = (name) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setOpenDropdown(name);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 180);
  };

  const handleDropdownClick = (e, name) => {
    e.preventDefault();
    e.stopPropagation();
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isTeamPage = location.pathname === '/team';
  const isBlogsPage = location.pathname.startsWith('/blog');
  const isPackagesPage = location.pathname.startsWith('/packages');
  const isServicesPage = ['/ai-software-development', '/enterprise-ai', '/local-first-software'].includes(location.pathname);

  return (
    <nav
      ref={navRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#A7F3D0]/70 px-3 sm:px-6 md:px-12 py-2.5 sm:py-3 shadow-xs"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo & Name */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group" onClick={() => setMobileMenuOpen(false)}>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-1 sm:p-1.5 flex items-center justify-center transform group-hover:scale-105 transition-all duration-200 overflow-hidden flex-shrink-0">
            <img
              src="/squirrel_logo-128.webp"
              alt="Junglans Solutions — Enterprise Software & AI Systems"
              width="48"
              height="48"
              loading="eager"
              decoding="async"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-normal text-xl sm:text-2xl leading-none tracking-[-0.02em] text-[#08090c] group-hover:text-[#059669] transition-colors">
              Junglans Solutions
            </span>
            <span className="font-mono text-[8px] sm:text-[9.5px] text-[#059669] mt-0.5 sm:mt-1 tracking-widest uppercase font-medium">
              SOLUTIONS // ENTERPRISE SYSTEMS
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-7 font-body text-[14px] font-medium text-slate-600">
          {/* 1. Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('services')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={(e) => handleDropdownClick(e, 'services')}
              aria-expanded={openDropdown === 'services'}
              className={`flex items-center gap-1.5 hover:text-[#10B981] transition cursor-pointer ${
                isServicesPage ? 'text-[#059669] underline underline-offset-4' : 'text-[#08090c]'
              }`}
            >
              <span>Solutions</span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className={`transition-transform duration-200 ${openDropdown === 'services' ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            {openDropdown === 'services' && (
              <div
                className="absolute top-full left-0 pt-2 z-50 animate-fade-in-up before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3"
                onMouseEnter={() => handleMouseEnter('services')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-72 bg-white border border-[#A7F3D0] rounded-xl shadow-lg p-2">
                  <Link
                    to="/ai-software-development"
                    onClick={() => { setOpenDropdown(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>AI Software Development</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">INDIA</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Custom private LLMs &amp; agents</div>
                  </Link>

                  <Link
                    to="/enterprise-ai"
                    onClick={() => { setOpenDropdown(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Enterprise AI Solutions</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">AIR-GAPPED</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Sovereign multi-agent swarms</div>
                  </Link>

                  <Link
                    to="/local-first-software"
                    onClick={() => { setOpenDropdown(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Local-First Software</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">OFFLINE</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Zero telemetry offline-first apps</div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* 2. Products Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('products')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={(e) => handleDropdownClick(e, 'products')}
              aria-expanded={openDropdown === 'products'}
              className="flex items-center gap-1.5 hover:text-[#10B981] transition cursor-pointer text-[#08090c]"
            >
              <span>Products</span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className={`transition-transform duration-200 ${openDropdown === 'products' ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            {openDropdown === 'products' && (
              <div
                className="absolute top-full left-0 pt-2 z-50 animate-fade-in-up before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3"
                onMouseEnter={() => handleMouseEnter('products')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-64 bg-white border border-[#A7F3D0] rounded-xl shadow-lg p-2">
                  <a
                    href="/#ecosystem"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('ecosystem'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Ecosystem Stage</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">5 CORE</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Flagship enterprise applications</div>
                  </a>

                  <a
                    href="/#showcase"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('showcase'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Solutions Portfolio</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">20 APPS</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Full enterprise software suite</div>
                  </a>

                  <a
                    href="/#capabilities"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('capabilities'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669]">
                      Capabilities Matrix
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Technical feature benchmarks</div>
                  </a>

                  <a
                    href="/#enterprise"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('enterprise'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669]">
                      Enterprise Deployment
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Licensing &amp; local-first ROI</div>
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* 3. Packages & Docs */}
          <Link
            to="/packages"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`transition cursor-pointer flex items-center gap-1.5 ${
              isPackagesPage ? 'text-[#059669] underline underline-offset-4' : 'hover:text-[#10B981] text-[#08090c]'
            }`}
          >
            <span>Packages</span>
            <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">DOCS</span>
          </Link>

          {/* 4. Blogs */}
          <Link
            to="/blogs"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`transition cursor-pointer flex items-center gap-1.5 ${
              isBlogsPage ? 'text-[#059669] underline underline-offset-4' : 'hover:text-[#10B981] text-[#08090c]'
            }`}
          >
            <span>Research</span>
            <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">{blogsData.length}</span>
          </Link>

          {/* 5. Company Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnter('company')}
            onMouseLeave={handleMouseLeave}
          >
            <button
              type="button"
              onClick={(e) => handleDropdownClick(e, 'company')}
              aria-expanded={openDropdown === 'company'}
              className={`flex items-center gap-1.5 hover:text-[#10B981] transition cursor-pointer ${
                isTeamPage ? 'text-[#059669] underline underline-offset-4' : 'text-[#08090c]'
              }`}
            >
              <span>Company</span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className={`transition-transform duration-200 ${openDropdown === 'company' ? 'rotate-180' : ''}`}
              >
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>

            {openDropdown === 'company' && (
              <div
                className="absolute top-full right-0 pt-2 z-50 animate-fade-in-up before:content-[''] before:absolute before:-top-3 before:left-0 before:right-0 before:h-3"
                onMouseEnter={() => handleMouseEnter('company')}
                onMouseLeave={handleMouseLeave}
              >
                <div className="w-72 bg-white border border-[#A7F3D0] rounded-xl shadow-lg p-2">
                  <a
                    href="/#request-solution"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('request-solution'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Request a Solution</span>
                      <span className="text-[10px] bg-[#10B981] text-white px-2 py-0.5 rounded-full font-mono uppercase">INQUIRE</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Custom enterprise pilots &amp; AI deployments</div>
                  </a>

                  <a
                    href="/#solutions"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('solutions'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>About Junglans Solutions</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">OVERVIEW</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Sovereign, local-first software architecture</div>
                  </a>

                  <Link
                    to="/team"
                    onClick={() => { setOpenDropdown(null); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Our Team</span>
                      <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">PROFILES</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Architects, engineers &amp; leadership</div>
                  </Link>

                  <a
                    href="/#founder"
                    onClick={(e) => { e.preventDefault(); setOpenDropdown(null); handleNavClick('founder'); }}
                    className="p-2.5 rounded-lg hover:bg-[#ECFDF5] transition block group/item mt-1"
                  >
                    <div className="font-body font-medium text-[13px] text-[#08090c] group-hover/item:text-[#059669] flex items-center justify-between">
                      <span>Founder Spotlight</span>
                      <span className="text-[10px] text-[#059669] font-mono">LEAD</span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5">Executive engineering background</div>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Desktop CTA Cluster */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="/#request-solution"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('request-solution');
            }}
            className="font-body text-[14px] font-medium text-[#08090c] hover:text-[#059669] transition cursor-pointer"
          >
            Request Solution
          </a>
          <Link
            to="/contact"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-body text-[14px] bg-[#10B981] hover:bg-[#059669] text-white px-5 h-10 rounded-lg font-medium transition flex items-center gap-2 cursor-pointer"
          >
            <span>Contact Sales</span>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#059669] hover:bg-[#10B981] hover:text-white transition cursor-pointer focus:outline-none"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Responsive Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-4 pb-6 px-4 border-t border-[#A7F3D0]/60 bg-white rounded-xl shadow-lg space-y-3 animate-fade-in-up">
          <div className="flex flex-col gap-2 font-body text-sm font-medium text-slate-700">
            <div className="border-b border-[#A7F3D0]/40 pb-2 mb-1">
              <div className="font-mono text-[10px] text-[#059669] font-medium px-3 pt-1 pb-1 tracking-wider uppercase">
                1. Enterprise Solutions
              </div>
              <Link
                to="/ai-software-development"
                onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] transition flex items-center justify-between"
              >
                <span>AI Software Development</span>
                <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">INDIA</span>
              </Link>
              <Link
                to="/enterprise-ai"
                onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] transition flex items-center justify-between"
              >
                <span>Enterprise AI Solutions</span>
                <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">AIR-GAPPED</span>
              </Link>
              <Link
                to="/local-first-software"
                onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] transition flex items-center justify-between"
              >
                <span>Local-First Software</span>
                <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-1.5 py-0.5 rounded-full font-mono">OFFLINE</span>
              </Link>
            </div>

            <div className="border-b border-[#A7F3D0]/40 pb-2 mb-1">
              <div className="font-mono text-[10px] text-[#059669] font-medium px-3 pt-1 pb-1 tracking-wider uppercase">
                2. Products &amp; Ecosystem
              </div>
              <a
                href="/#ecosystem"
                onClick={(e) => { e.preventDefault(); handleNavClick('ecosystem'); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] transition flex items-center justify-between"
              >
                <span>Ecosystem Stage</span>
                <span className="text-[10px] font-mono text-[#059669]">5 CORE</span>
              </a>
              <a
                href="/#showcase"
                onClick={(e) => { e.preventDefault(); handleNavClick('showcase'); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] transition flex items-center justify-between"
              >
                <span>Solutions Portfolio</span>
                <span className="text-[10px] font-mono text-[#059669]">20 APPS</span>
              </a>
              <a
                href="/#capabilities"
                onClick={(e) => { e.preventDefault(); handleNavClick('capabilities'); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] transition flex items-center justify-between"
              >
                <span>Capabilities Matrix</span>
              </a>
            </div>

            <Link
              to="/packages"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition flex items-center justify-between ${
                isPackagesPage ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]' : 'hover:bg-[#ECFDF5] hover:text-[#059669] text-[#08090c]'
              }`}
            >
              <span>Packages &amp; Documentation</span>
              <span className="text-[10px] bg-[#10B981] text-white px-2 py-0.5 rounded-full font-mono">5 LIBS</span>
            </Link>

            <Link
              to="/blogs"
              onClick={() => {
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left px-3 py-2.5 rounded-lg transition flex items-center justify-between ${
                isBlogsPage ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]' : 'hover:bg-[#ECFDF5] hover:text-[#059669] text-[#08090c]'
              }`}
            >
              <span>Engineering &amp; AI Research</span>
              <span className="text-[10px] bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] px-2 py-0.5 rounded-full font-mono">{blogsData.length} ARTICLES</span>
            </Link>

            <div className="border-t border-[#A7F3D0]/40 pt-2">
              <div className="font-mono text-[10px] text-[#059669] font-medium px-3 pt-1 pb-1 tracking-wider uppercase">
                5. Company &amp; Inquiries
              </div>
              <a
                href="/#request-solution"
                onClick={(e) => { e.preventDefault(); handleNavClick('request-solution'); }}
                className="text-left px-3 py-2.5 rounded-lg bg-[#ECFDF5] text-[#059669] transition flex items-center justify-between border border-[#A7F3D0]"
              >
                <span>Request a Custom Solution</span>
                <span className="text-[10px] bg-[#10B981] text-white px-2 py-0.5 rounded-full font-mono">INQUIRE</span>
              </a>
              <a
                href="/#solutions"
                onClick={(e) => { e.preventDefault(); handleNavClick('solutions'); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] text-slate-700 transition flex items-center justify-between mt-1"
              >
                <span>About Junglans Solutions</span>
                <span className="text-[10px] font-mono text-[#059669]">OVERVIEW</span>
              </a>
              <Link
                to="/team"
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left px-3 py-2 rounded-lg transition flex items-center justify-between mt-1 ${
                  isTeamPage ? 'bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]' : 'hover:bg-[#ECFDF5] hover:text-[#059669] text-[#08090c]'
                }`}
              >
                <span>Our Engineering Team</span>
                <span className="text-[10px] bg-[#10B981] text-white px-2 py-0.5 rounded-full font-mono">TEAM</span>
              </Link>
              <a
                href="/#founder"
                onClick={(e) => { e.preventDefault(); handleNavClick('founder'); }}
                className="text-left px-3 py-2 rounded-lg hover:bg-[#ECFDF5] hover:text-[#059669] text-slate-700 transition flex items-center justify-between mt-1"
              >
                <span>Founder Spotlight</span>
                <span className="text-[10px] font-mono text-slate-500">LEAD</span>
              </a>
            </div>
          </div>

          <div className="pt-2">
            <Link
              to="/contact"
              onClick={() => { setMobileMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="w-full font-body text-sm bg-[#10B981] hover:bg-[#059669] text-white px-5 py-3 rounded-lg font-medium transition flex items-center justify-center gap-2"
            >
              <span>Contact Enterprise Sales</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
