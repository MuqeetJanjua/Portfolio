/** sessionStorage key for restoring main-page scroll when returning from a case study */
export const HOME_SCROLL_STORAGE_KEY = 'portfolioHomeScrollY';

/** Router `to` for home + #projects (hash must include `#` per Path) */
export const HOME_PROJECTS_TO = Object.freeze({ pathname: '/', hash: '#projects' });

/** Pass as `<Link state={...} />` or `navigate(to, { state: ... })` — not inside `to` */
export const HOME_RESTORE_SCROLL_STATE = Object.freeze({ restoreHomeScroll: true });

/** ScrollToTop reads this so it does not scroll to top on the commit after state is cleared */
export const SUPPRESS_HOME_SCROLLTOP_ONCE_KEY = 'portfolioSuppressHomeScrollTopOnce';

export function saveHomeScrollPosition() {
  sessionStorage.setItem(HOME_SCROLL_STORAGE_KEY, String(window.scrollY));
}

export function readHomeScrollPosition() {
  const raw = sessionStorage.getItem(HOME_SCROLL_STORAGE_KEY);
  if (raw == null) return null;
  const y = parseInt(raw, 10);
  return Number.isNaN(y) || y < 0 ? null : y;
}
