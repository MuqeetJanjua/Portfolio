import React from 'react';
import { TESTIMONIALS } from '../data/testimonials';

/**
 * Client testimonials — asymmetric quote layout for hero scroll.
 */
export default function HeroTestimonialSlides({ index }) {
  const active = TESTIMONIALS[index] ?? TESTIMONIALS[0];

  return (
    <div className="hero-testimonial-embed">
      <div className="about-scroll-topbar about-scroll-topbar--embed">
        <span className="about-scroll-tag">Clients</span>
        <span className="about-scroll-stage-label">{active.project}</span>
      </div>

      <div className="about-scroll-frame about-scroll-frame--embed hero-testimonial-frame">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={t.id}
            className={`about-scroll-slide${index === i ? ' about-scroll-slide--active' : ''}`}
            aria-hidden={index !== i}
          >
            <blockquote
              className="hero-testimonial"
              style={{ '--ht-accent': t.accent }}
              cite={`#${t.id}`}
            >
              <div className="hero-testimonial__rail" aria-hidden="true">
                <span className="hero-testimonial__index mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="hero-testimonial__mark">”</span>
              </div>
              <div className="hero-testimonial__body">
                <p className="hero-testimonial__quote">{t.quote}</p>
                <footer className="hero-testimonial__meta">
                  <div className="hero-testimonial__who">
                    <cite className="hero-testimonial__name">{t.name}</cite>
                    <span className="hero-testimonial__role">
                      {t.role} · {t.company}
                    </span>
                  </div>
                  <span className="hero-testimonial__project mono">{t.project}</span>
                </footer>
              </div>
            </blockquote>
          </div>
        ))}
      </div>

      <div className="hero-testimonial-pager" aria-hidden="true">
        {TESTIMONIALS.map((t, i) => (
          <span
            key={t.id}
            className={`hero-testimonial-pager__dot${index === i ? ' is-active' : ''}`}
            style={index === i ? { background: t.accent } : undefined}
          />
        ))}
      </div>
    </div>
  );
}
