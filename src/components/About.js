import React from 'react';
import '../styles/About.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const FACTS = [
  { value: '5+', label: 'Years shipping production software' },
  { value: '15+', label: 'Products delivered end-to-end' },
  { value: '10K+', label: 'Users on systems I have built' },
];

const About = () => {
  return (
    <section id="about" className="about section">
      <div className="container">
        <ScrollAnimation className="fade-up">
          <div className="section-header">
            <p className="section-label">01 — About</p>
            <h2 className="section-title">Build fast. Ship clean. Measure impact.</h2>
          </div>
        </ScrollAnimation>

        <div className="about-layout">
          <ScrollAnimation className="fade-up">
            <div className="about-copy">
              <p>
                Full-stack developer focused on Django, Ruby on Rails, and React.
                I take products from messy prototypes to reliable production systems —
                APIs, data models, background jobs, and the interfaces that sit on top.
              </p>
              <p>
                Recent work spans construction ops, cybersecurity training, hiring marketplaces,
                Shopify tooling, and AI-assisted platforms. Stack choices follow the problem,
                not the trend.
              </p>
            </div>
          </ScrollAnimation>

          <ScrollAnimation className="fade-up" delay={100}>
            <ul className="about-facts">
              {FACTS.map((fact) => (
                <li key={fact.label} className="about-fact">
                  <span className="about-fact-value">{fact.value}</span>
                  <span className="about-fact-label">{fact.label}</span>
                </li>
              ))}
            </ul>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default About;
