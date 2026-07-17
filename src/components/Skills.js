import React from 'react';
import '../styles/Skills.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const STACK = [
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'Redux', 'HTML/CSS', 'Material UI'],
  },
  {
    label: 'Backend',
    items: ['Python', 'Django', 'FastAPI', 'Ruby', 'Rails', 'Node.js', 'GraphQL'],
  },
  {
    label: 'Data',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch'],
  },
  {
    label: 'Infra',
    items: ['AWS', 'Docker', 'CI/CD', 'Heroku', 'Linux', 'Git'],
  },
  {
    label: 'Platforms',
    items: ['Stripe', 'Shopify', 'Celery', 'Sidekiq', 'OpenAI', 'PostHog', 'SendGrid'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <ScrollAnimation className="fade-up">
          <div className="section-header">
            <p className="section-label">04 — Stack</p>
            <h2 className="section-title">Tools I use daily</h2>
            <p className="section-subtitle">
              Prefer boring, proven tech that holds up under real load.
            </p>
          </div>
        </ScrollAnimation>

        <div className="skills-grid">
          {STACK.map((group, index) => (
            <ScrollAnimation key={group.label} className={`fade-up stagger-${index + 1}`}>
              <div className="skills-col">
                <h3 className="skills-col-label">{group.label}</h3>
                <ul className="skills-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
