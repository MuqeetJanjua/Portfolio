import React, { useEffect, useRef } from 'react';
import AnimatedNumber from './AnimatedNumber';
import { HERO_SKILL_SCROLL_STEPS } from '../data/skills';

function SkillCategoryPanel({ category, isActive }) {
  const barsRef = useRef([]);

  useEffect(() => {
    const bars = barsRef.current;
    if (!isActive) {
      bars.forEach((b) => {
        if (b) b.style.width = '0%';
      });
      return undefined;
    }
    const timers = [];
    category.skills.forEach((_, idx) => {
      timers.push(
        window.setTimeout(() => {
          const bar = barsRef.current[idx];
          if (bar) bar.style.width = `${bar.dataset.level}%`;
        }, 60 + idx * 45)
      );
    });
    return () => timers.forEach((t) => clearTimeout(t));
  }, [isActive, category.id, category.skills]);

  return (
    <section className="skill-category-block hero-skill-category-block" aria-labelledby={`hero-skill-cat-${category.id}`}>
      <h3 id={`hero-skill-cat-${category.id}`} className="skill-category-heading">
        {category.title}
      </h3>
      <p className="skill-category-blurb">{category.blurb}</p>
      <div className="skills-bars skills-bars--compact">
        {category.skills.map((skill, si) => (
          <div key={skill.name} className="skill-item">
            <div className="skill-label">
              <span className="skill-name">{skill.name}</span>
              <AnimatedNumber
                key={isActive ? `pct-${skill.name}-on` : `pct-${skill.name}-off`}
                className="skill-pct"
                end={skill.level}
                suffix="%"
                duration={950}
                threshold={0.08}
                animate={isActive}
              />
            </div>
            <p className="skill-detail">{skill.detail}</p>
            <div className="skill-track">
              <div
                className="skill-bar"
                ref={(el) => {
                  barsRef.current[si] = el;
                }}
                data-level={skill.level}
                style={{ width: '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function MethodologyAllPanel({ items }) {
  return (
    <div className="hero-skill-method-all">
      <div className="methodology-grid hero-skill-method-grid">
        {items.map((m) => (
          <div key={m.title} className="methodology-card">
            <h4 className="methodology-card-title">{m.title}</h4>
            <p className="methodology-card-text">{m.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function renderSlideBody(step, isActive) {
  if (step.kind === 'category') {
    return <SkillCategoryPanel category={step.category} isActive={isActive} />;
  }
  return <MethodologyAllPanel items={step.items} />;
}

/**
 * Hero skill lanes: category slides + combined methodology.
 */
export default function HeroSkillSlides({ laneIndex }) {
  const step = HERO_SKILL_SCROLL_STEPS[laneIndex];

  return (
    <div className="hero-skill-embed">
      <div className="about-scroll-topbar about-scroll-topbar--embed">
        <span className="about-scroll-tag">Expertise</span>
        <span className="about-scroll-stage-label">{step?.label ?? 'Skills'}</span>
      </div>

      <div className="about-scroll-frame about-scroll-frame--embed hero-skill-frame">
        {HERO_SKILL_SCROLL_STEPS.map((s, i) => (
          <div
            key={s.key}
            className={`about-scroll-slide${laneIndex === i ? ' about-scroll-slide--active' : ''}`}
            aria-hidden={laneIndex !== i}
          >
            <div className="about-scroll-slide-inner hero-skill-slide-inner">{renderSlideBody(s, laneIndex === i)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
