import React, { useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import ScrollHero from '../components/ScrollHero';
import { readHomeScrollPosition, SUPPRESS_HOME_SCROLLTOP_ONCE_KEY } from '../utils/homeScrollRestoration';

export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();
  const skipHashScrollOnce = useRef(false);

  useLayoutEffect(() => {
    if (location.pathname !== '/') return;

    if (location.state?.restoreHomeScroll) {
      const y = readHomeScrollPosition();
      if (y != null) {
        window.scrollTo({ top: y, left: 0, behavior: 'auto' });
      } else {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      skipHashScrollOnce.current = true;
      sessionStorage.setItem(SUPPRESS_HOME_SCROLLTOP_ONCE_KEY, '1');
      /* Same tick as scroll — avoids an extra painted frame + ScrollToTop scrolling to 0 when hash was dropped */
      navigate(
        {
          pathname: location.pathname,
          search: location.search,
          hash: location.hash,
        },
        { replace: true, state: {}, preventScrollReset: true }
      );
      return;
    }

    if (skipHashScrollOnce.current) {
      skipHashScrollOnce.current = false;
      return;
    }

    const id = location.hash.replace(/^#/, '');
    if (!id) return;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'auto', block: 'start' });
  }, [location.pathname, location.search, location.hash, location.state, navigate]);

  return (
    <>
      <ScrollHero />
    </>
  );
}
