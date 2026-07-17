import React from 'react';
import { Link, Navigate, useParams, useNavigate } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';
import { HOME_PROJECTS_TO, HOME_RESTORE_SCROLL_STATE } from '../utils/homeScrollRestoration';

export default function ProjectDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = slug ? getProjectBySlug(slug) : null;

  const goToAllProjects = () => {
    navigate(HOME_PROJECTS_TO, { state: HOME_RESTORE_SCROLL_STATE });
  };

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const { title, role, year, color, summary, overview, contributions, technologies, impact, links } = project;

  return (
    <article className="project-detail">
      <header className="project-detail-hero" style={{ '--pd-accent': color }}>
        <div className="container project-detail-hero-inner">
          <nav className="project-detail-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link to={HOME_PROJECTS_TO} state={HOME_RESTORE_SCROLL_STATE}>
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="project-detail-breadcrumb-current">{title}</span>
          </nav>
          <p className="project-detail-meta">
            <span className="project-detail-role">{role}</span>
            <span className="project-detail-dot" aria-hidden="true">
              ·
            </span>
            <span>{year}</span>
          </p>
          <h1 className="project-detail-title">{title}</h1>
          <p className="project-detail-summary">{summary}</p>
          <div className="project-detail-cta">
            {links?.live && (
              <a href={links.live} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                Visit live site ↗
              </a>
            )}
            <button type="button" className="btn btn-outline" onClick={goToAllProjects}>
              ← All projects
            </button>
          </div>
        </div>
      </header>

      <div className="container project-detail-body">
        <section className="project-detail-section" aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="project-detail-h2">
            Overview
          </h2>
          <p className="project-detail-prose">{overview}</p>
        </section>

        <section className="project-detail-section" aria-labelledby="work-heading">
          <h2 id="work-heading" className="project-detail-h2">
            What I built
          </h2>
          <ul className="project-detail-list">
            {contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="project-detail-section" aria-labelledby="tech-heading">
          <h2 id="tech-heading" className="project-detail-h2">
            Technologies
          </h2>
          <p className="project-detail-prose project-detail-prose--tight">
            Stack and integrations used across this product (not exhaustive of every dependency).
          </p>
          <ul className="project-detail-tech">
            {technologies.map((tech) => (
              <li key={tech}>
                <span className="tool-pill">{tech}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="project-detail-impact" style={{ borderColor: `${color}40` }}>
          <h2 className="project-detail-impact-label">Impact</h2>
          <p className="project-detail-impact-text">{impact}</p>
        </section>
      </div>
    </article>
  );
}
