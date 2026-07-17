import React from 'react';
import '../styles/Testimonials.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const TESTIMONIALS = [
  {
    quote:
      'Muqeet took a brittle monolith and turned delivery into a predictable cadence. Bid analysis and Stripe reliability alone changed how our contractors close deals.',
    name: 'Product lead',
    company: 'GanarPro',
    role: 'Construction SaaS',
  },
  {
    quote:
      'Email, voice, SMS, and WhatsApp simulations plus microtraining shipped as one multi-tenant product — admin, app, and super-admin included. Bulk campaigns and peer phishing worked at org scale from day one.',
    name: 'Product stakeholder',
    company: 'MovSentry',
    role: 'Cybersecurity training',
  },
  {
    quote:
      'Matching, escrow, and interview tooling landed as one coherent hiring product. Time-to-hire dropped because the system stopped flooding employers with noise.',
    name: 'Operations lead',
    company: 'CraftPositions',
    role: 'Trades marketplace',
  },
  {
    quote:
      'Subscription edge cases — retries, pauses, swaps — were handled without drama. Merchants kept more recurring revenue with less support load.',
    name: 'Shopify partner',
    company: 'Express Subscriptions',
    role: 'E-commerce tooling',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials section">
      <div className="container">
        <ScrollAnimation className="fade-up">
          <div className="section-header">
            <p className="section-label">05 — Clients</p>
            <h2 className="section-title">What partners say</h2>
            <p className="section-subtitle">
              Feedback from teams I have shipped with — focused on outcomes, not fluff.
            </p>
          </div>
        </ScrollAnimation>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, index) => (
            <ScrollAnimation key={item.company} className={`fade-up stagger-${index + 1}`}>
              <blockquote className="testimonial">
                <p className="testimonial-quote">{item.quote}</p>
                <footer className="testimonial-footer">
                  <cite className="testimonial-name">{item.name}</cite>
                  <span className="testimonial-meta">
                    {item.company} · {item.role}
                  </span>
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
