import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { HOME_PROJECTS_TO, HOME_RESTORE_SCROLL_STATE } from '../utils/homeScrollRestoration';
import {
  homeScrollProgress,
  mergedDotIndexFromProgress,
  homeNavSectionIdFromMergedDot,
} from '../data/homeScrollLanes';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/#about' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
];

const hashFromTo = (to) => (typeof to === 'string' && to.startsWith('/#') ? to.slice(2) : null);

/** Max scrollable document height (html vs body can differ) */
function documentScrollHeight() {
  const docEl = document.documentElement;
  const body = document.body;
  return Math.max(
    docEl.scrollHeight,
    docEl.offsetHeight,
    body?.scrollHeight ?? 0,
    body?.offsetHeight ?? 0
  );
}

function resolveNavTo(link, pathname) {
  if (link.label === 'Projects' && pathname.startsWith('/projects/')) {
    return HOME_PROJECTS_TO;
  }
  return link.to;
}

function navLinkState(link, pathname) {
  if (link.label === 'Projects' && pathname.startsWith('/projects/')) {
    return HOME_RESTORE_SCROLL_STATE;
  }
  return undefined;
}

function BurgerIcon({ open }) {
  if (open) {
    return (
      <svg className="nav-burger-svg" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="nav-burger-svg" width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" />
    </svg>
  );
}

const Navbar = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [portalReady, setPortalReady] = useState(false);

  useEffect(() => {
    setPortalReady(true);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const root = document.getElementById('root');
    const prevRoot = root?.style.overflow ?? '';
    const prevHtml = document.documentElement.style.overflow ?? '';
    if (root) root.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    return () => {
      if (root) root.style.overflow = prevRoot;
      document.documentElement.style.overflow = prevHtml;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const onBreakpoint = () => {
      if (mq.matches) setMenuOpen(false);
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onBreakpoint);
    } else {
      mq.addListener(onBreakpoint);
    }
    onBreakpoint();
    return () => {
      if (typeof mq.removeEventListener === 'function') {
        mq.removeEventListener('change', onBreakpoint);
      } else {
        mq.removeListener(onBreakpoint);
      }
    };
  }, []);

  useEffect(() => {
    /** Pixels from doc bottom — footer / iOS scroll rounding */
    const BOTTOM_SLACK = 160;

    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      if (location.pathname !== '/') return;

      const scrollY = window.scrollY;
      const innerH = window.innerHeight;
      const scrollH = documentScrollHeight();
      const viewportBottom = scrollY + innerH;
      const maxScroll = Math.max(0, scrollH - innerH);
      const distanceFromBottom = scrollH - viewportBottom;

      /*
       * Last nav section: if the viewport is within BOTTOM_SLACK of the document bottom,
       * treat as Contact (short contact + tall footer / iOS scroll rounding).
       */
      if (distanceFromBottom <= BOTTOM_SLACK || scrollY >= maxScroll - BOTTOM_SLACK) {
        setActive('contact');
        return;
      }

      const dot = mergedDotIndexFromProgress(homeScrollProgress());
      setActive(homeNavSectionIdFromMergedDot(dot));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname, location]);

  const isNavActive = (link) => {
    const hashId = hashFromTo(link.to);
    if (location.pathname.startsWith('/projects')) {
      return hashId === 'projects';
    }
    if (location.pathname !== '/') return link.to === '/';
    if (link.to === '/') return active === 'home';
    return hashId ? active === hashId : false;
  };

  const navTo = (link) => resolveNavTo(link, location.pathname);
  const linkState = (link) => navLinkState(link, location.pathname);

  const mobileMenu = (
    <div
      id="site-mobile-menu"
      className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`}
      aria-hidden={!menuOpen}
    >
      {NAV_LINKS.map((link) => (
        <Link
          key={link.label}
          to={navTo(link)}
          state={linkState(link)}
          className="mobile-link"
          onClick={() => setMenuOpen(false)}
        >
          {link.label}
        </Link>
      ))}
      {/* <a
        href="/resume.pdf"
        className="mobile-link mobile-link--cta"
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => setMenuOpen(false)}
      >
        Resume ↗
      </a> */}
    </div>
  );

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${menuOpen ? 'navbar--menu-open' : ''}`}
        role="banner"
      >
        <nav className="nav-inner" aria-label="Main navigation">
          <Link to="/" className="nav-logo" onClick={() => setMenuOpen(false)}>
            MA<span className="logo-dot">.</span>
          </Link>

          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  to={navTo(link)}
                  state={linkState(link)}
                  className={`nav-link ${isNavActive(link) ? 'nav-link--active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isNavActive(link) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* <a href="/resume.pdf" className="btn btn-sm" target="_blank" rel="noopener noreferrer">
            Resume ↗
          </a> */}

          <button
            type="button"
            className={`nav-burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
          >
            <BurgerIcon open={menuOpen} />
          </button>
        </nav>
      </header>
      {portalReady ? createPortal(mobileMenu, document.body) : null}
    </>
  );
};

export default Navbar;
