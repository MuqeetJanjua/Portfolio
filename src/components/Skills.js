import React, { useRef, useEffect } from 'react';
import AnimatedNumber from './AnimatedNumber';
import ScrollAnimation from '../utils/ScrollAnimation';
import { SKILL_CATEGORIES, TECHNOLOGY_GROUPS, METHODOLOGY } from '../data/skills';
import { useSectionScrollFx } from '../utils/useSectionScrollFx';
import '../styles/ScrollAnimation.css';

const Skills = () => {
  const barsRef = useRef([]);
  const sectionRef = useSectionScrollFx();

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            barsRef.current.forEach((bar, i) => {
              if (!bar) return;
              setTimeout(() => {
                bar.style.width = `${bar.dataset.level}%`;
              }, i * 40);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let barIndex = 0;

  return (
    <section id="skills" className="section skills-section section-fx" ref={sectionRef}>
      <div className="section-fx-orbit section-fx-orbit--skills" aria-hidden="true" />
      <div className="container">
        <ScrollAnimation className="fade-down">
          <div className="section-header">
            <span className="section-tag">Expertise</span>
            <h2 className="section-title">Skills & Technologies</h2>
            <p className="section-lede">
              Depth across the stack—frontend polish, backend reliability, data modeling, and how I ship. Bars reflect
              relative comfort from years of production work, not a quiz score.
            </p>
          </div>
        </ScrollAnimation>

        <div className="skills-detailed section-fx-parallax">
          {SKILL_CATEGORIES.map((cat, ci) => (
            <ScrollAnimation key={cat.id} className={`fade-up stagger-${Math.min(ci + 1, 4)}`}>
              <section className="skill-category-block" aria-labelledby={`skill-cat-${cat.id}`}>
                <h3 id={`skill-cat-${cat.id}`} className="skill-category-heading">
                  {cat.title}
                </h3>
                <p className="skill-category-blurb">{cat.blurb}</p>
                <div className="skills-bars skills-bars--compact">
                  {cat.skills.map((skill) => {
                    const idx = barIndex;
                    barIndex += 1;
                    return (
                      <div key={skill.name} className="skill-item">
                        <div className="skill-label">
                          <span className="skill-name">{skill.name}</span>
                          <AnimatedNumber className="skill-pct" end={skill.level} suffix="%" duration={950} threshold={0.12} />
                        </div>
                        <p className="skill-detail">{skill.detail}</p>
                        <div className="skill-track">
                          <div
                            className="skill-bar"
                            ref={(el) => {
                              barsRef.current[idx] = el;
                            }}
                            data-level={skill.level}
                            style={{ width: '0%' }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </ScrollAnimation>
          ))}
        </div>

        <ScrollAnimation className="fade-up stagger-2">
          <div className="tech-inventory">
            <h3 className="tech-inventory-heading">Technology inventory</h3>
            <p className="tech-inventory-lede">
              Grouped by lane—useful for stack overlap, hiring conversations, and where I can ramp fastest on a new codebase.
            </p>
            <div className="tech-inventory-grid">
              {TECHNOLOGY_GROUPS.map((group, gi) => (
                <ScrollAnimation key={group.title} className={`scale-in stagger-${Math.min(gi + 1, 6)}`}>
                  <div className="tech-inventory-card">
                    <h4 className="tech-inventory-card-title">{group.title}</h4>
                    <ul className="tech-inventory-list">
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation className="fade-left">
          <div className="methodology-block">
            <h3 className="methodology-heading">How I work</h3>
            <div className="methodology-grid">
              {METHODOLOGY.map((m, mi) => (
                <ScrollAnimation key={m.title} className={`fade-up stagger-${Math.min(mi + 1, 5)}`}>
                  <div className="methodology-card">
                    <h4 className="methodology-card-title">{m.title}</h4>
                    <p className="methodology-card-text">{m.text}</p>
                  </div>
                </ScrollAnimation>
              ))}
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation className="fade-up">
          <div className="stats-row stats-row--skills-footer">
            <div className="stat">
              <AnimatedNumber className="stat-number" end={3} suffix="+" duration={900} />
              <span className="stat-label">Years shipping production</span>
            </div>
            <div className="stat">
              <AnimatedNumber className="stat-number" end={20} suffix="+" duration={1100} />
              <span className="stat-label">Projects delivered</span>
            </div>
            <div className="stat">
              <AnimatedNumber className="stat-number" end={15} suffix="+" duration={1000} />
              <span className="stat-label">Core technologies</span>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  );
};

export default Skills;
