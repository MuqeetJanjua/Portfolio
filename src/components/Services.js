import React from 'react';
import '../styles/Services.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const SERVICE_GROUPS = [
  {
    group: 'Build',
    items: [
      {
        title: 'Full-stack development',
        summary: 'Django, Rails, and React apps — API design through UI delivery.',
        points: ['REST & GraphQL APIs', 'Postgres / Mongo data models', 'Third-party integrations'],
      },
      {
        title: 'AI feature integration',
        summary: 'Practical OpenAI and Gemini features wired into real product flows.',
        points: ['Chat & analysis pipelines', 'Prompt and tool orchestration', 'Usage monitoring'],
      },
    ],
  },
  {
    group: 'Harden',
    items: [
      {
        title: 'Performance',
        summary: 'Query tuning, caching, and background jobs for high-throughput systems.',
        points: ['N+1 and index fixes', 'Redis / Celery / Sidekiq', 'Load-time reduction'],
      },
      {
        title: 'Security',
        summary: 'Auth, encryption, and hardening for multi-tenant and consumer products.',
        points: ['AuthN / AuthZ', 'Audit-ready practices', 'Secrets & data protection'],
      },
    ],
  },
  {
    group: 'Run',
    items: [
      {
        title: 'Cloud & DevOps',
        summary: 'Deployments, containers, and CI/CD on AWS, Heroku, and VPS.',
        points: ['Docker & pipelines', 'Environment config', 'Monitoring hooks'],
      },
      {
        title: 'Maintenance',
        summary: 'Ongoing fixes, reviews, and incremental delivery after launch.',
        points: ['Bug triage', 'Feature iterations', 'Code review'],
      },
    ],
  },
];

const Services = () => {
  return (
    <section id="services" className="services section">
      <div className="container">
        <ScrollAnimation className="fade-up">
          <div className="section-header">
            <p className="section-label">02 — Services</p>
            <h2 className="section-title">How I help teams ship</h2>
            <p className="section-subtitle">
              Scoped around build, performance, and operations — not vague retainers.
            </p>
          </div>
        </ScrollAnimation>

        <div className="services-groups">
          {SERVICE_GROUPS.map((group, gIndex) => (
            <ScrollAnimation key={group.group} className={`fade-up stagger-${gIndex + 1}`}>
              <div className="services-group">
                <h3 className="services-group-title">{group.group}</h3>
                <div className="services-rows">
                  {group.items.map((item) => (
                    <article key={item.title} className="service-row">
                      <div className="service-row-main">
                        <h4 className="service-title">{item.title}</h4>
                        <p className="service-summary">{item.summary}</p>
                      </div>
                      <ul className="service-points">
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
