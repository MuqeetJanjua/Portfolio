import React from 'react';
import AnimatedNumber from './AnimatedNumber';

export const ABOUT_STAGES = [
  { id: 'intro', label: 'Intro', accent: '#e8ff47' },
  { id: 'frontend', label: 'Frontend', accent: '#e8ff47' },
  { id: 'backend', label: 'Backend', accent: '#47d4ff' },
  { id: 'overlap', label: 'Overlap', accent: '#47d4ff' },
  { id: 'values', label: 'Values', accent: '#ff6b9d' },
  { id: 'why', label: 'Why me', accent: '#a78bfa' },
];

const SKILLS_FRONTEND = [
  { name: 'React', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg' },
  { name: 'JavaScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg' },
  { name: 'TypeScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg' },
  { name: 'HTML5', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg' },
  { name: 'CSS3', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' },
  { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Redux', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg' },
  { name: 'Material UI', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/materialui/materialui-original.svg' },
];

const SKILLS_BACKEND = [
  { name: 'Python', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
  { name: 'Django', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/django/django-plain.svg' },
  { name: 'FastAPI', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg' },
  { name: 'Ruby on Rails', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/rails/rails-original-wordmark.svg' },
  { name: 'Node.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg' },
  { name: 'GraphQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain.svg' },
  { name: 'REST APIs', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg' },
];

function HighlightIcon({ variant }) {
  const common = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 };
  switch (variant) {
    case 'stack':
      return (
        <svg {...common} aria-hidden>
          <path d="M12 3L4 7l8 4 8-4-8-4zM4 12l8 4 8-4M4 17l8 4 8-4" />
        </svg>
      );
    case 'spark':
      return (
        <svg {...common} aria-hidden>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case 'target':
      return (
        <svg {...common} aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return (
        <svg {...common} aria-hidden>
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      );
  }
}

const VALUES = [
  {
    variant: 'stack',
    accent: 'lime',
    title: 'Full-stack ownership',
    text: 'APIs, jobs, auth, and UI in one thread of thought—fewer gaps between design and production.',
  },
  {
    variant: 'spark',
    accent: 'cyan',
    title: 'Pragmatic innovation',
    text: 'AI, realtime, and cloud where they earn their keep—not resume-driven complexity.',
  },
  {
    variant: 'target',
    accent: 'lime',
    title: 'Measurable outcomes',
    text: 'Fewer incidents, faster workflows, clearer UX—success is something we can point to.',
  },
  {
    variant: 'team',
    accent: 'cyan',
    title: 'Calm collaboration',
    text: 'Readable PRs, honest trade-offs, and stakeholders who always know where things stand.',
  },
];

const WHY_POINTS = [
  'You get someone who reads product intent—not only ticket text—and proposes a sane default.',
  'I default to vertical slices: thin end-to-end cuts so risk shows up early, not at launch.',
  'Observability and rollback paths are part of the first iteration, not a Phase-2 promise.',
  'Documentation and handoff matter: the next engineer (or you, six months later) should thank us.',
];

function SkillLogoGrid({ skills }) {
  return (
    <div className="about-skill-logos about-skill-logos--scroll">
      {skills.map((skill) => (
        <div key={skill.name} className="about-skill-logo-item" title={skill.name}>
          <img src={skill.logo} alt="" className="about-skill-logo-img" loading="lazy" />
          <span className="about-skill-logo-name">{skill.name}</span>
        </div>
      ))}
    </div>
  );
}

/**
 * About lane slides (0–5). Rendered inside the hero sticky area when merged scroll dot is 1–6.
 */
export default function AboutScrollSlides({ stage }) {
  const s = ABOUT_STAGES[stage] ?? ABOUT_STAGES[0];

  return (
    <div className="hero-about-embed">
      <div className="about-scroll-topbar about-scroll-topbar--embed">
        <span className="about-scroll-tag">About</span>
        <span className="about-scroll-stage-label">{s.label}</span>
      </div>

      <div className="about-scroll-frame about-scroll-frame--embed">
        <div className={`about-scroll-slide${stage === 0 ? ' about-scroll-slide--active' : ''}`} aria-hidden={stage !== 0}>
          <div className="about-scroll-slide-inner about-scroll-slide-inner--intro">
            <article className="about-intro-shell">
              <div className="about-intro-shell__corners" aria-hidden="true" />
              <div className="about-intro-header">
                <div className="about-avatar" aria-hidden="true">
                  <span className="about-avatar-text">MA</span>
                </div>
                <div className="about-intro-header__text">
                  <p className="about-intro-kicker">Full-stack · product-minded</p>
                  <h3 className="about-name">Muqeet Ahmad</h3>
                  <p className="about-role">Software engineer — web platforms</p>
                </div>
              </div>
              <p className="about-intro">
                I build scalable web products end-to-end: Python &amp; Django, Ruby on Rails, and modern React. I like
                ambiguous specs turned into maintainable systems, shipped in small vertical slices.
              </p>
              <p className="about-intro-secondary">
                Recent domains include construction ops, security training, marketplaces, POS, and AI-assisted workflows—with
                attention to performance, observability, and UX clarity.
              </p>
              <ul className="about-focus-strip" aria-label="Working style">
                <li className="about-focus-pill">Remote-friendly</li>
                <li className="about-focus-pill">UTC+5</li>
                <li className="about-focus-pill">Docs &amp; tests</li>
                <li className="about-focus-pill">CI/CD aware</li>
              </ul>
            </article>
            <div className="about-stats about-stats--rail" role="list">
              <div className="about-stat-item" role="listitem">
                <AnimatedNumber className="about-stat-number" end={20} suffix="+" duration={1000} />
                <span className="about-stat-label">Projects shipped</span>
              </div>
              <div className="about-stat-item" role="listitem">
                <AnimatedNumber className="about-stat-number" end={10} suffix="K+" duration={1200} />
                <span className="about-stat-label">Users touched</span>
              </div>
              <div className="about-stat-item" role="listitem">
                <AnimatedNumber className="about-stat-number" end={3} suffix="+" duration={800} />
                <span className="about-stat-label">Years production</span>
              </div>
              <div className="about-stat-item" role="listitem">
                <span className="about-stat-number about-stat-number--static">30–90%</span>
                <span className="about-stat-label">Typical workflow gains</span>
              </div>
            </div>
          </div>
        </div>

        <div className={`about-scroll-slide${stage === 1 ? ' about-scroll-slide--active' : ''}`} aria-hidden={stage !== 1}>
          <div className="about-scroll-slide-inner">
            <p className="about-slide-eyebrow">Lane 01</p>
            <h3 className="about-slide-title">Frontend &amp; product UI</h3>
            <p className="about-slide-dek">
              Interfaces, state, and design systems—where user trust is won or lost in milliseconds.
            </p>
            <SkillLogoGrid skills={SKILLS_FRONTEND} />
          </div>
        </div>

        <div className={`about-scroll-slide${stage === 2 ? ' about-scroll-slide--active' : ''}`} aria-hidden={stage !== 2}>
          <div className="about-scroll-slide-inner">
            <p className="about-slide-eyebrow">Lane 02</p>
            <h3 className="about-slide-title">Backend &amp; APIs</h3>
            <p className="about-slide-dek">
              Services, data models, background jobs, and integrations—the spine your UI and partners rely on.
            </p>
            <SkillLogoGrid skills={SKILLS_BACKEND} />
          </div>
        </div>

        <div className={`about-scroll-slide${stage === 3 ? ' about-scroll-slide--active' : ''}`} aria-hidden={stage !== 3}>
          <div className="about-scroll-slide-inner">
            <p className="about-slide-eyebrow">Collaboration</p>
            <h3 className="about-slide-title">Hours &amp; overlap</h3>
            <p className="about-slide-dek">
              Based in <strong className="about-slide-strong">Pakistan (PKT, UTC+5)</strong>. I keep fixed windows for standups
              and pairing with US and EU teams—no silent gaps.
            </p>
            <div className="about-overlap">
              <div className="about-overlap__row">
                <span className="about-overlap__tz">PKT — me</span>
                <div className="about-overlap__track" aria-hidden="true">
                  <span className="about-overlap__block about-overlap__block--pkt" title="Core day" />
                </div>
              </div>
              <div className="about-overlap__row">
                <span className="about-overlap__tz">US ET — you</span>
                <div className="about-overlap__track" aria-hidden="true">
                  <span className="about-overlap__block about-overlap__block--us" />
                  <span className="about-overlap__block about-overlap__block--overlap" title="Overlap" />
                </div>
              </div>
              <div className="about-overlap__row">
                <span className="about-overlap__tz">CET — you</span>
                <div className="about-overlap__track" aria-hidden="true">
                  <span className="about-overlap__block about-overlap__block--eu" />
                  <span className="about-overlap__block about-overlap__block--overlap about-overlap__block--overlap-eu" />
                </div>
              </div>
              <p className="about-overlap__note">
                Overlap bars are illustrative; I align on a shared calendar in the first week of an engagement.
              </p>
            </div>
          </div>
        </div>

        <div className={`about-scroll-slide${stage === 4 ? ' about-scroll-slide--active' : ''}`} aria-hidden={stage !== 4}>
          <div className="about-scroll-slide-inner about-scroll-slide-inner--values">
            <p className="about-slide-eyebrow">Principles</p>
            <h3 className="about-slide-title">What I optimize for</h3>
            <p className="about-slide-dek">
              Values that show up in code reviews, incident channels, and roadmap conversations.
            </p>
            <div className="about-highlights about-highlights--scroll">
              {VALUES.map((v) => (
                <div key={v.title} className={`about-highlight about-highlight--${v.accent}`}>
                  <div className="about-highlight__icon">
                    <HighlightIcon variant={v.variant} />
                  </div>
                  <h4 className="about-highlight-title">{v.title}</h4>
                  <p className="about-highlight-text">{v.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`about-scroll-slide${stage === 5 ? ' about-scroll-slide--active' : ''}`} aria-hidden={stage !== 5}>
          <div className="about-scroll-slide-inner about-scroll-slide-inner--why">
            <p className="about-slide-eyebrow">Partnership</p>
            <h3 className="about-slide-title">Why work with me</h3>
            <p className="about-slide-dek">What you get when I embed on a team.</p>
            <ul className="about-why-list">
              {WHY_POINTS.map((line) => (
                <li key={line} className="about-why-item">
                  <span className="about-why-marker" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
