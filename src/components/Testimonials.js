import React from 'react';
import '../styles/Testimonials.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const TESTIMONIALS = [
  {
    quote:
      'Muqeet took a brittle monolith and turned delivery into a predictable cadence. Bid analysis and Stripe reliability alone changed how our contractors close deals.',
    name: 'Brandon Inniss',
    company: 'GanarPro',
    role: 'Owner',
  },
  {
    quote:
      'Email, voice, SMS, and WhatsApp simulations plus microtraining shipped as one multi-tenant product. Bulk campaigns and peer phishing worked at org scale from day one.',
    name: 'Roman Bühler',
    company: 'MovSentry',
    role: 'CEO',
  },
  {
    quote:
      'Matching, escrow, and interview tooling landed as one coherent hiring product. Time-to-hire dropped because the system stopped flooding employers with noise.',
    name: 'Nandit Shah',
    company: 'CraftPositions',
    role: 'Founder',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <ScrollAnimation className="fade-up">
          <div className="testimonials-header">
            <h2 className="section-title">Testimonials</h2>
            <div className="divider-glow" />
            <p className="section-subtitle">
              What partners say after successful product transformations.
            </p>
          </div>
        </ScrollAnimation>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, index) => (
            <ScrollAnimation key={item.company} className={`fade-up stagger-${index + 1}`}>
              <blockquote className="testimonial-card">
                <div className="testimonial-stars" aria-hidden="true">
                  {'★★★★★'}
                </div>
                <p className="testimonial-quote">{item.quote}</p>
                <footer className="testimonial-footer">
                  <div className="testimonial-avatar">{item.name.slice(0, 1)}</div>
                  <div>
                    <cite className="testimonial-name">{item.name}</cite>
                    <span className="testimonial-meta">
                      {item.role}
                      <br />
                      {item.company}
                    </span>
                  </div>
                </footer>
              </blockquote>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
