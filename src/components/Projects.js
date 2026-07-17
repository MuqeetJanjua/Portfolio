import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../data/projects';
import { saveHomeScrollPosition } from '../utils/homeScrollRestoration';
import ScrollAnimation from '../utils/ScrollAnimation';
import { useSectionScrollFx } from '../utils/useSectionScrollFx';
import '../styles/ScrollAnimation.css';

const Projects = () => {
  const cardsRef = useRef([]);
  const sectionRef = useSectionScrollFx();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.12 }
    );
    cardsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const n = PROJECTS.length;

  return (
    <section ref={sectionRef} id="projects" className="section projects-section section-fx">
      <div className="section-fx-orbit section-fx-orbit--projects" aria-hidden="true" />
      <div className="container">
        <ScrollAnimation className="fade-down">
          <div className="section-header">
            <span className="section-tag">Work</span>
            <h2 className="section-title">Selected Projects</h2>
            <p className="section-lede">
              Deep dives on architecture, delivery, and stack—each write-up covers problem context, what I owned, and
              measurable impact. Open a card for the full case study in a new tab.
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation className="fade-up stagger-1">
          <div className="projects-meta-bar" aria-label="Project portfolio summary">
            <span>
              <strong>{n}</strong> case studies
            </span>
            <span>SaaS · marketplaces · training · POS</span>
            <span>Django · Rails · React · TypeScript</span>
          </div>
        </ScrollAnimation>

        <div className="projects-grid">
          {PROJECTS.map((project, i) => (
            <Link
              key={project.slug}
              to={`/projects/${project.slug}`}
              target="_blank"
              onClick={() => saveHomeScrollPosition()}
              className="project-card reveal-card"
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              style={{ '--accent': project.color, '--delay': `${i * 80}ms` }}
              aria-label={`View case study: ${project.title}`}
            >
              <div className="project-top">
                <div className="project-dot" aria-hidden="true" style={{ background: project.color }} />
                <span className="project-year">{project.year}</span>
              </div>

              <p className="project-role-line">{project.role}</p>

              <div className="project-thumbnail" aria-hidden="true">
                <div className="thumbnail-inner" style={{ background: `${project.color}15` }}>
                  <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="8" y="8" width="64" height="10" rx="2" fill={project.color} fillOpacity=".3" />
                    <rect x="8" y="24" width="40" height="6" rx="2" fill={project.color} fillOpacity=".2" />
                    <rect x="8" y="36" width="52" height="6" rx="2" fill={project.color} fillOpacity=".15" />
                    <rect x="8" y="48" width="28" height="6" rx="2" fill={project.color} fillOpacity=".1" />
                  </svg>
                </div>
              </div>

              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.summary}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-card-footer">
                <span className="project-read-more">Read case study</span>
                <div className="project-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H7M17 7v10" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
