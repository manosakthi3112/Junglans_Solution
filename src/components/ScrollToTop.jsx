import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash, state, key } = useLocation();

  useEffect(() => {
    const targetId = state?.scrollTo || (hash ? hash.replace(/^#/, '') : null);
    if (targetId) {
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash, state, key]);

  return null;
}

