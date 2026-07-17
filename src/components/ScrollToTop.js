import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SUPPRESS_HOME_SCROLLTOP_ONCE_KEY } from '../utils/homeScrollRestoration';

/**
 * Resets window scroll on route changes (e.g. case study opens at top).
 * Placed after <main> so Home useLayoutEffect runs first on the same commit.
 */
export default function ScrollToTop() {
  const { pathname, hash, state } = useLocation();
  const restoreHome = Boolean(state?.restoreHomeScroll);

  useLayoutEffect(() => {
    if (pathname !== '/') {
      sessionStorage.removeItem(SUPPRESS_HOME_SCROLLTOP_ONCE_KEY);
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    if (restoreHome) return;

    if (hash.length > 1) {
      sessionStorage.removeItem(SUPPRESS_HOME_SCROLLTOP_ONCE_KEY);
      return;
    }

    if (sessionStorage.getItem(SUPPRESS_HOME_SCROLLTOP_ONCE_KEY)) {
      sessionStorage.removeItem(SUPPRESS_HOME_SCROLLTOP_ONCE_KEY);
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname, hash, restoreHome]);

  return null;
}
