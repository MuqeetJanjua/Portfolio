import React from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { saveHomeScrollPosition } from '../utils/homeScrollRestoration';

/**
 * One project per slide — same crossfade pattern as AboutScrollSlides, embedded in hero.
 */
export default function HeroProjectSlides({ projectIndex }) {
  return (
    <div className="hero-project-embed">
      <div className="about-scroll-topbar about-scroll-topbar--embed">
        <span className="about-scroll-tag">Work</span>
        <span className="about-scroll-stage-label">{PROJECTS[projectIndex]?.title ?? 'Project'}</span>
      </div>

      <div className="about-scroll-frame about-scroll-frame--embed hero-project-frame">
        {PROJECTS.map((project, i) => (
          <div
            key={project.slug}
            className={`about-scroll-slide${projectIndex === i ? ' about-scroll-slide--active' : ''}`}
            aria-hidden={projectIndex !== i}
          >
            <div className="about-scroll-slide-inner hero-project-slide-inner">
              <article
                className="hero-project-card"
                style={{ '--hp-accent': project.color }}
              >
                <div className="hero-project-card__mesh" aria-hidden="true" />
                <div className="hero-project-card__grid" aria-hidden="true" />
                <span className="hero-project-card__index" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="hero-project-card__top">
                  <span className="hero-project-card__dot-wrap" aria-hidden="true">
                    <span className="hero-project-card__dot" />
                  </span>
                  <span className="hero-project-card__domain mono">{project.domainLabel}</span>
                  <span className="hero-project-card__year mono">{project.year}</span>
                </div>
                <p className="hero-project-card__role">{project.role}</p>
                <h3 className="hero-project-card__title">{project.title}</h3>
                <p className="hero-project-card__summary">{project.summary}</p>
                {project.impact ? (
                  <p className="hero-project-card__impact">{project.impact}</p>
                ) : null}
                <div className="hero-project-card__tags">
                  {project.tags.slice(0, 5).map((tag) => (
                    <span key={tag} className="hero-project-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/projects/${project.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-project-card__cta"
                  onClick={() => saveHomeScrollPosition()}
                >
                  <span className="hero-project-card__cta-label">Open case study</span>
                  <span className="hero-project-card__cta-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </article>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
