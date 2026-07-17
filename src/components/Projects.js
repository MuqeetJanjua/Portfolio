import React, { useState } from 'react';
import '../styles/Projects.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const FILTERS = ['All', 'Full-Stack', 'Backend'];

const PROJECTS = [
  {
    title: 'GanarPro',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary: 'Construction project management — rebuilt core modules, CI/CD, and Celery jobs for a struggling monolith.',
    impact: '500+ active projects',
    stack: ['Django', 'React', 'PostgreSQL', 'Celery', 'Stripe', 'OpenAI'],
    link: 'https://app.ganarpro.com/',
  },
  {
    title: 'MovSentry',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary:
      'Built the full cybersecurity training platform from scratch — phishing, voice, SMS, and WhatsApp simulations; peer & bulk campaigns; microtraining; tenant architecture; admin, app, and super-admin dashboards; VPS deployment.',
    impact: '10K+ users trained · 75% fewer phishing clicks',
    stack: ['Django', 'React', 'PostgreSQL', 'Redis', 'Celery', 'AWS SES', 'VPS'],
    link: 'http://admin.movsentry.com/',
  },
  {
    title: 'CraftPositions',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary: 'Trades hiring marketplace with skill/location matching, video interviews, and escrow payments.',
    impact: '60% faster time-to-hire · 10K+ craftsmen',
    stack: ['Django', 'React', 'PostgreSQL', 'Stripe', 'Jitsi'],
    link: 'https://craftpositions.com/',
  },
  {
    title: 'Express Subscription Manager',
    category: 'Backend',
    role: 'Backend Developer',
    summary: 'Shopify subscription billing with retries, pause/resume, and dunning for merchant retention.',
    impact: '40% better subscription retention',
    stack: ['Rails', 'React', 'PostgreSQL', 'Shopify'],
  },
  {
    title: 'Supplier Sync',
    category: 'Backend',
    role: 'Backend Developer',
    summary: 'Multi-supplier inventory sync for dropshippers — pricing rules, conflict resolution, high-volume jobs.',
    impact: '90% less manual work · 100K+ products/day',
    stack: ['Rails', 'MongoDB', 'Sidekiq', 'AWS', 'Shopify'],
  },
  {
    title: 'La Beau POS',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary: 'Salon POS with conflict-aware scheduling, inventory alerts, and end-of-day reconciliation.',
    impact: '80% fewer schedule conflicts',
    stack: ['Rails', 'React', 'PostgreSQL', 'AWS S3'],
    link: 'https://labeaupos.com/',
  },
  {
    title: 'BusinessMajlis',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary: 'AI adoption platform for MENA businesses — tool recommendations, community, and content CMS.',
    impact: 'Growing AI practitioner community',
    stack: ['Django', 'React', 'PostgreSQL', 'PostHog'],
    link: 'https://businessmajlis.ai/',
  },
  {
    title: 'E-Medical',
    category: 'Full-Stack',
    role: 'Full-Stack Developer',
    summary: 'Verifiable digital medical certificates for Pakistan with QR checks and doctor signatures.',
    impact: 'Mobile-first certificate flow',
    stack: ['Django', 'React', 'PostgreSQL', 'Cloudinary'],
    link: 'https://e-medicalcertificate.com/',
  },
];

const Projects = () => {
  const [filter, setFilter] = useState('All');

  const visible =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <ScrollAnimation className="fade-up">
          <div className="section-header projects-header">
            <div>
              <p className="section-label">03 — Work</p>
              <h2 className="section-title">Selected projects</h2>
              <p className="section-subtitle">
                Production systems across construction, security, hiring, commerce, and health.
              </p>
            </div>
            <div className="projects-filters" role="tablist" aria-label="Filter projects">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  className={`projects-filter${filter === f ? ' is-active' : ''}`}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        <div className="projects-list">
          {visible.map((project, index) => (
            <ScrollAnimation key={project.title} className={`fade-up stagger-${(index % 4) + 1}`}>
              <article className="project-item">
                <div className="project-meta">
                  <span className="project-index mono">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-body">
                  <div className="project-top">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-role">{project.role}</span>
                  </div>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-impact">{project.impact}</p>
                  <div className="project-footer">
                    <ul className="project-stack">
                      {project.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    {project.link && (
                      <a
                        href={project.link}
                        className="project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live site
                        <span aria-hidden="true"> →</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
