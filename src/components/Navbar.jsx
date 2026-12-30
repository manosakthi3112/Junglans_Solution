import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const services = [
  { to: '/ai-software-development', label: 'AI software development', text: 'Assistants, agents and automations' },
  { to: '/enterprise-ai', label: 'Private AI', text: 'Models that run on your own servers' },
  { to: '/local-first-software', label: 'Local-first apps', text: 'Software that also works offline' }
];

const links = [
  { to: '/#websites', label: 'Work' },
  { to: '/products', label: 'Products', match: /^\/(products?|project)/ },
  { to: '/packages', label: 'Developers', match: /^\/packages/ },
  { to: '/blogs', label: 'Blog', match: /^\/blog/ },
  { to: '/team', label: 'About', match: /^\/team/ }
];

const pageName = (path) =>
  services.find((s) => s.to === path)?.label || links.find((l) => l.match?.test(path))?.label || 'Junglans Solutions';

const BAR = 64; // height of the full bar
const MINI = 48; // height once it has shrunk

// One pill that changes size: the full menu, a small "you are here" view while
// reading down the page, and a taller panel for the services or the phone menu.
export default function Navbar() {
  const { pathname, key } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [reading, setReading] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [section, setSection] = useState('');
  const [size, setSize] = useState(null);
  const [mark, setMark] = useState(null);
  const island = useRef(null);
  const full = useRef(null);
  const mini = useRef(null);
  const panel = useRef(null);
  const row = useRef(null);
  const ring = useRef(null);
  const closeTimer = useRef(null);

  const open = servicesOpen || mobileOpen;
  const compact = reading && !hovered && !focused && !open;
  const servicesActive = services.some((s) => s.to === pathname);

  // Close menus after any navigation
  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [key]);

  useEffect(() => {
    const onPointer = (e) => {
      if (island.current.contains(e.target)) return;
      setServicesOpen(false);
      setMobileOpen(false);
    };
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setServicesOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onKey);
      clearTimeout(closeTimer.current);
    };
  }, []);

  // The pill can only animate between known sizes, so its contents are measured.
  useEffect(() => {
    const measure = () => setSize({ full: full.current.offsetWidth, mini: mini.current.offsetWidth, panel: panel.current.offsetHeight });
    const watch = new ResizeObserver(measure);
    [full, mini, panel].forEach((r) => watch.observe(r.current));
    return () => watch.disconnect();
  }, []);

  // Shrinks on the way down, returns on the way up, and tracks progress and the current section.
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const room = document.documentElement.scrollHeight - window.innerHeight;
      ring.current.style.strokeDashoffset = 1 - (room > 0 ? Math.min(1, Math.max(0, y / room)) : 0);
      if (y < 140) setReading(false);
      else if (Math.abs(y - last) > 6) setReading(y > last);
      if (Math.abs(y - last) > 6) last = y;
      let current = '';
      document.querySelectorAll('main h2').forEach((h) => {
        if (!h.closest('a') && h.getBoundingClientRect().top < window.innerHeight * 0.45) current = h.textContent;
      });
      setSection(y < 140 ? '' : current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  // A highlight slides to the link under the pointer, then back to the current page.
  const moveMark = (el) => setMark(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  const restMark = () => moveMark(row.current?.querySelector('[data-active="true"]'));
  useEffect(restMark, [pathname, size?.full]);

  const enter = (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(closeTimer.current);
    setHovered(true);
  };
  const leave = (e) => {
    if (e.pointerType !== 'mouse') return;
    closeTimer.current = setTimeout(() => {
      setHovered(false);
      setServicesOpen(false);
      restMark();
    }, 160);
  };
  const expand = () => {
    if (!compact) return;
    setReading(false);
    if (window.innerWidth < 1280) setMobileOpen(true);
  };

  const itemClass = 'relative h-11 px-4 inline-flex items-center rounded-full text-white';
  const box = size && {
    width: compact ? size.mini : size.full,
    height: (compact ? MINI : BAR) + (open ? size.panel : 0)
  };

  return (
    <>
      <div aria-hidden="true" className="h-20 bg-white" />
      <nav aria-label="Main" className="fixed top-3 inset-x-0 z-50 flex justify-center pointer-events-none">
        <div
          ref={island}
          className={`island pointer-events-auto relative overflow-hidden ${compact ? 'cursor-pointer' : ''}`}
          style={box || { height: BAR }}
          onPointerEnter={enter}
          onPointerLeave={leave}
          onClick={expand}
          onFocus={(e) => { if (e.target.matches(':focus-visible')) setFocused(true); }}
          onBlur={(e) => {
            if (e.currentTarget.contains(e.relatedTarget)) return;
            setFocused(false);
            if (e.relatedTarget) setServicesOpen(false);
          }}
        >
          <div
            ref={full}
            style={{ height: BAR }}
            className={`island-view relative left-1/2 -translate-x-1/2 w-[calc(100vw-1.5rem)] max-w-md xl:w-max xl:max-w-none pl-3 pr-2.5 flex items-center justify-between xl:gap-8 ${compact ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <Link to="/" className="flex items-center gap-2.5 rounded-full pr-2">
              <span className="w-10 h-10 rounded-full overflow-hidden bg-white">
                <img src="/squirrel_logo-128.webp" alt="" width="34" height="34" decoding="async" className="w-full h-full object-contain scale-[1.35]" />
              </span>
              <span className="font-heading text-lg text-white whitespace-nowrap">Junglans Solutions</span>
            </Link>

            <div ref={row} className="hidden xl:flex relative items-center text-base font-medium">
              <span
                aria-hidden="true"
                className="island-mark absolute top-0 left-0 h-11 rounded-full bg-white/[0.14]"
                style={mark ? { width: mark.width, transform: `translateX(${mark.left}px)` } : { opacity: 0 }}
              />
              <button
                type="button"
                data-active={servicesActive}
                aria-expanded={servicesOpen}
                aria-controls="services-menu"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'mouse') return;
                  moveMark(e.currentTarget);
                  setServicesOpen(true);
                }}
                onClick={(e) => {
                  // A mouse click follows hover-open, so keep it open; keyboard and touch toggle.
                  const mouse = e.nativeEvent.pointerType === 'mouse';
                  setServicesOpen((was) => mouse || !was);
                }}
                className={`${itemClass} gap-1.5 cursor-pointer`}
              >
                Services
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`}>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              {links.map((l) => {
                const active = Boolean(l.match?.test(pathname));
                return (
                  <Link
                    key={l.to}
                    to={l.to}
                    data-active={active}
                    aria-current={active ? 'page' : undefined}
                    onPointerEnter={(e) => { moveMark(e.currentTarget); setServicesOpen(false); }}
                    className={itemClass}
                  >
                    {l.label}
                  </Link>
                );
              })}
            </div>

            <Link to="/#request-solution" onPointerEnter={() => setServicesOpen(false)} className="press hidden xl:inline-flex h-11 px-5 items-center rounded-full bg-[#6EE7B7] hover:bg-white text-ink text-base font-semibold whitespace-nowrap">
              Discuss your project
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="press xl:hidden w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.14] text-white cursor-pointer"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
                <path d="M4 8h16" className="island-line" style={mobileOpen ? { transform: 'translateY(4px) rotate(45deg)' } : undefined} />
                <path d="M4 16h16" className="island-line" style={mobileOpen ? { transform: 'translateY(-4px) rotate(-45deg)' } : undefined} />
              </svg>
            </button>
          </div>

          <div
            ref={panel}
            inert={!open}
            className={`island-view absolute left-1/2 -translate-x-1/2 overflow-y-auto overscroll-contain max-h-[calc(100dvh-5.5rem)] ${open ? '' : 'opacity-0'}`}
            style={{ top: BAR, width: size?.full }}
          >
            <div id="services-menu" className="hidden xl:grid grid-cols-3 gap-1 p-2.5 pt-1">
              {services.map((s) => (
                <Link key={s.to} to={s.to} className="press block rounded-3xl p-5 hover:bg-white/[0.12]">
                  <span className="block font-heading text-xl text-white">{s.label}</span>
                  <span className="block mt-1 text-base text-[#D1FAE5]">{s.text}</span>
                </Link>
              ))}
            </div>
            <div id="mobile-menu" className="xl:hidden px-5 pt-2 pb-5">
              {[...services, ...links].map((l, i) => (
                <Link key={l.to} to={l.to} className={`block py-2 font-heading text-xl min-[360px]:text-2xl text-white ${i === services.length ? 'mt-4' : ''}`}>{l.label}</Link>
              ))}
              <Link to="/#request-solution" className="press mt-5 h-13 flex items-center justify-center rounded-full bg-[#6EE7B7] text-ink text-base font-semibold">Discuss your project</Link>
            </div>
          </div>

          <div
            ref={mini}
            aria-hidden="true"
            style={{ height: MINI }}
            className={`island-view absolute top-0 left-1/2 -translate-x-1/2 w-max flex items-center gap-3 pl-2 pr-3 pointer-events-none ${compact ? '' : 'opacity-0'}`}
          >
            <span className="w-8 h-8 rounded-full overflow-hidden bg-white">
              <img src="/squirrel_logo-128.webp" alt="" width="28" height="28" className="w-full h-full object-contain scale-[1.35]" />
            </span>
            <span className="max-w-[13rem] sm:max-w-xs truncate text-base font-medium text-white">{section || pageName(pathname)}</span>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" strokeWidth="3.5" className="-rotate-90">
              <circle cx="12" cy="12" r="9.5" stroke="rgba(255,255,255,0.2)" />
              <circle ref={ring} cx="12" cy="12" r="9.5" stroke="#6EE7B7" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset="1" />
            </svg>
          </div>
        </div>
      </nav>
    </>
  );
}
