import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import AboutScrollSlides, { ABOUT_STAGES } from './AboutScrollSlides';
import HeroProjectSlides from './HeroProjectSlides';
import HeroSkillSlides from './HeroSkillSlides';
import HeroContactEmbed from './HeroContactEmbed';
import { PROJECTS } from '../data/projects';
import { HERO_SKILL_SCROLL_STEPS } from '../data/skills';
import {
  HOME_SCROLL_TOTAL_VH,
  MERGED_DOT_COUNT,
  homeScrollProgress,
  mergedDotIndexFromProgress,
  scrollToMergedDot,
  aboutAnchorFraction,
  dotStartFraction,
  NAV_DOT_PROJECTS,
  NAV_DOT_SKILLS,
  NAV_DOT_CONTACT,
  DOT_FIRST_PROJECT,
  DOT_SKILLS,
  DOT_FIRST_SKILL_LANE,
  DOT_CONTACT,
  DOT_CONTACT_FORM,
} from '../data/homeScrollLanes';

/** Dot index for “Selected Projects” headline (before per-project slides) */
const DOT_PROJECTS_INTRO = DOT_FIRST_PROJECT - 1;

const CONTACT_FORM_DOT_LABEL = 'Get in touch';

const STAGES = [
  {
    label: 'Welcome',
    heading: ["Hi, I'm", 'Muqeet Ahmad'],
    accent: 'Muqeet Ahmad',
    sub: 'Full-Stack Developer & UI Engineer',
    color: new THREE.Color('#e8ff47'),
    geometry: 'sphere',
  },
  {
    label: 'My Work',
    heading: ['Selected', 'Projects'],
    accent: 'Projects',
    sub: '50+ delivered products across web & mobile',
    color: new THREE.Color('#47d4ff'),
    geometry: 'torusKnot',
  },
  {
    label: 'Expertise',
    heading: ['Skills &', 'Craft'],
    accent: 'Craft',
    sub: 'Django · Ruby on Rails · React · Next.js · Node.js · TypeScript · Tailwind CSS',
    color: new THREE.Color('#ff6b9d'),
    geometry: 'torus',
  },
  {
    label: 'Contact',
    heading: ["Let's", 'Work Together'],
    accent: 'Work Together',
    sub: 'Open for freelance & full-time roles',
    color: new THREE.Color('#a78bfa'),
    geometry: 'icosahedron',
  },
];

const MERGED_LABELS = [
  STAGES[0].label,
  ...ABOUT_STAGES.map((s) => s.label),
  STAGES[1].label,
  ...PROJECTS.map((p) => p.title),
  STAGES[2].label,
  ...HERO_SKILL_SCROLL_STEPS.map((s) => s.label),
  STAGES[3].label,
  CONTACT_FORM_DOT_LABEL,
];

function hexColor(c) {
  return `#${c.getHexString()}`;
}

function createGeometry(type) {
  switch (type) {
    case 'sphere':
      return new THREE.SphereGeometry(1.6, 48, 48);
    case 'torusKnot':
      return new THREE.TorusKnotGeometry(1.1, 0.38, 180, 20);
    case 'torus':
      return new THREE.TorusGeometry(1.3, 0.55, 40, 100);
    case 'icosahedron':
      return new THREE.IcosahedronGeometry(1.6, 1);
    default:
      return new THREE.SphereGeometry(1.6, 48, 48);
  }
}

export default function ScrollHero() {
  const mountRef = useRef(null);
  const stageRef = useRef(0);
  const heroProgressRef = useRef(0);
  const mergedDotRef = useRef(0);
  const setActiveDotRef = useRef(() => {});

  const labelRef = useRef(null);
  const headingRef = useRef(null);
  const subRef = useRef(null);
  const hintRef = useRef(null);

  const [activeDot, setActiveDot] = useState(0);

  setActiveDotRef.current = setActiveDot;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.z = 5;

    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);
    const point1 = new THREE.PointLight(0xe8ff47, 3, 20);
    point1.position.set(3, 3, 3);
    scene.add(point1);
    const point2 = new THREE.PointLight(0x47d4ff, 2.2, 20);
    point2.position.set(-3, -2, 2);
    scene.add(point2);

    const matWire = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#e8ff47'),
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const matSolid = new THREE.MeshPhongMaterial({
      color: new THREE.Color('#e8ff47'),
      wireframe: false,
      transparent: true,
      opacity: 0.08,
      shininess: 80,
    });

    let wireGeo = createGeometry('sphere');
    let solidGeo = createGeometry('sphere');
    const wireMesh = new THREE.Mesh(wireGeo, matWire);
    const solidMesh = new THREE.Mesh(solidGeo, matSolid);
    scene.add(wireMesh);
    scene.add(solidMesh);

    const particleCount = 260;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.2 + Math.random() * 1.4;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const partGeo = new THREE.BufferGeometry();
    partGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const partMat = new THREE.PointsMaterial({
      color: new THREE.Color('#e8ff47'),
      size: 0.028,
      transparent: true,
      opacity: 0.55,
      sizeAttenuation: true,
    });
    const particles = new THREE.Points(partGeo, partMat);
    scene.add(particles);

    const currentColor = new THREE.Color('#e8ff47');
    let targetColor = new THREE.Color('#e8ff47');
    let morphProgress = 0;
    let morphing = false;
    let nextGeoType = null;

    function transitionToHeroStage(idx) {
      const s = STAGES[idx];
      targetColor.copy(s.color);
      morphProgress = 0;
      morphing = true;
      nextGeoType = s.geometry;

      if (labelRef.current) labelRef.current.textContent = s.label;
      if (headingRef.current) {
        const accentHex = hexColor(s.color);
        headingRef.current.innerHTML = `${s.heading[0]}<br/><span style="color:${accentHex}">${s.heading[1]}</span>`;
      }
      if (subRef.current) subRef.current.textContent = s.sub;
    }

    function applyAboutLaneThree(aboutIdx) {
      const hex = ABOUT_STAGES[aboutIdx]?.accent ?? '#e8ff47';
      targetColor.set(hex);
      morphProgress = 0;
      morphing = true;
      nextGeoType = 'sphere';
      if (labelRef.current) labelRef.current.textContent = 'About';
      if (headingRef.current) {
        const a = ABOUT_STAGES[aboutIdx];
        headingRef.current.innerHTML = `<span style="color:${hex}">${a?.label ?? 'About'}</span>`;
      }
      if (subRef.current) subRef.current.textContent = 'Scroll the lane on the right—or keep scrolling.';
    }

    function applyProjectLaneThree(projectIdx) {
      const p = PROJECTS[projectIdx];
      const hex = p?.color ?? '#47d4ff';
      targetColor.set(hex);
      morphProgress = 0;
      morphing = true;
      nextGeoType = 'torusKnot';
      if (labelRef.current) labelRef.current.textContent = 'Work';
      if (headingRef.current) {
        headingRef.current.innerHTML = `<span style="color:${hex}">${p?.title ?? 'Project'}</span>`;
      }
      if (subRef.current) subRef.current.textContent = p?.summary ?? '';
    }

    function applySkillLaneThree(skillLaneIdx) {
      const step = HERO_SKILL_SCROLL_STEPS[skillLaneIdx];
      const hex = step?.dotColor ?? '#ff6b9d';
      targetColor.set(hex);
      morphProgress = 0;
      morphing = true;
      nextGeoType = 'torus';
      if (labelRef.current) labelRef.current.textContent = 'Expertise';
      if (headingRef.current) {
        headingRef.current.innerHTML = `<span style="color:${hex}">${step?.label ?? 'Skills'}</span>`;
      }
      if (subRef.current) {
        if (step?.kind === 'category') subRef.current.textContent = step.category.blurb;
        else if (step?.kind === 'methodologyAll')
          subRef.current.textContent = 'How I ship with product teams: thin slices, reliable async, clear ownership.';
        else subRef.current.textContent = STAGES[2].sub;
      }
    }

    function syncMergedThree(dot) {
      if (dot === 0) {
        transitionToHeroStage(0);
        stageRef.current = 0;
        return;
      }
      if (dot >= 1 && dot <= 6) {
        applyAboutLaneThree(dot - 1);
        stageRef.current = -1;
        return;
      }
      if (dot === DOT_PROJECTS_INTRO) {
        transitionToHeroStage(1);
        stageRef.current = 1;
        return;
      }
      if (dot >= DOT_FIRST_PROJECT && dot < DOT_SKILLS) {
        applyProjectLaneThree(dot - DOT_FIRST_PROJECT);
        stageRef.current = -2;
        return;
      }
      if (dot === DOT_SKILLS) {
        transitionToHeroStage(2);
        stageRef.current = 2;
        return;
      }
      if (dot >= DOT_FIRST_SKILL_LANE && dot < DOT_CONTACT) {
        applySkillLaneThree(dot - DOT_FIRST_SKILL_LANE);
        stageRef.current = -3;
        return;
      }
      if (dot === DOT_CONTACT) {
        transitionToHeroStage(3);
        stageRef.current = 3;
        return;
      }
      if (dot === DOT_CONTACT_FORM) {
        transitionToHeroStage(3);
        stageRef.current = 3;
      }
    }

    function onScroll() {
      const hp = homeScrollProgress();
      heroProgressRef.current = hp;

      const newDot = mergedDotIndexFromProgress(hp);
      if (newDot !== mergedDotRef.current) {
        mergedDotRef.current = newDot;
        syncMergedThree(newDot);
        setActiveDotRef.current(newDot);
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = hp < 0.04 ? '1' : '0';
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    mergedDotRef.current = -1;
    onScroll();
    requestAnimationFrame(() => onScroll());

    let rafId;
    const clock = new THREE.Clock();

    function animate() {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const hp = heroProgressRef.current;

      wireMesh.rotation.x = t * 0.18 + hp * 0.35;
      wireMesh.rotation.y = t * 0.28 + hp * 1.1;
      solidMesh.rotation.x = t * 0.18 + hp * 0.35;
      solidMesh.rotation.y = t * 0.28 + hp * 1.1;
      particles.rotation.y = t * 0.06 + hp * 0.85;
      particles.rotation.x = t * 0.03 + hp * 0.25;

      camera.position.z = 4.35 + Math.sin(hp * Math.PI) * 0.65;
      camera.position.x = Math.sin(hp * Math.PI * 2) * 0.15;

      currentColor.lerp(targetColor, 0.045);
      matWire.color.copy(currentColor);
      matSolid.color.copy(currentColor);
      partMat.color.copy(currentColor);
      point1.color.copy(currentColor);
      const c2 = currentColor.clone().lerp(new THREE.Color('#47d4ff'), 0.35);
      point2.color.copy(c2);

      if (morphing) {
        morphProgress = Math.min(1, morphProgress + 0.038);
        if (morphProgress >= 1) {
          morphing = false;
          wireGeo.dispose();
          solidGeo.dispose();
          wireGeo = createGeometry(nextGeoType);
          solidGeo = createGeometry(nextGeoType);
          wireMesh.geometry = wireGeo;
          solidMesh.geometry = solidGeo;
          matWire.opacity = 0.18;
          matSolid.opacity = 0.08;
        } else {
          const fade =
            morphProgress < 0.5 ? 1 - morphProgress * 2 : (morphProgress - 0.5) * 2;
          matWire.opacity = 0.18 * fade;
          matSolid.opacity = 0.08 * fade;
          if (morphProgress >= 0.5 && morphProgress < 0.55) {
            wireGeo.dispose();
            solidGeo.dispose();
            wireGeo = createGeometry(nextGeoType);
            solidGeo = createGeometry(nextGeoType);
            wireMesh.geometry = wireGeo;
            solidMesh.geometry = solidGeo;
          }
        }
      }

      wireMesh.position.y = Math.sin(t * 0.5) * 0.12;
      solidMesh.position.y = Math.sin(t * 0.5) * 0.12;

      renderer.render(scene, camera);
    }
    animate();

    function onResize() {
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    }
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      wireGeo.dispose();
      solidGeo.dispose();
      partGeo.dispose();
      matWire.dispose();
      matSolid.dispose();
      partMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const mergedHex = useCallback((i) => {
    if (i === 0) return hexColor(STAGES[0].color);
    if (i >= 1 && i <= 6) return ABOUT_STAGES[i - 1]?.accent ?? '#e8ff47';
    if (i === DOT_PROJECTS_INTRO) return hexColor(STAGES[1].color);
    if (i >= DOT_FIRST_PROJECT && i < DOT_SKILLS) {
      return PROJECTS[i - DOT_FIRST_PROJECT]?.color ?? '#47d4ff';
    }
    if (i === DOT_SKILLS) return hexColor(STAGES[2].color);
    if (i >= DOT_FIRST_SKILL_LANE && i < DOT_CONTACT) {
      return HERO_SKILL_SCROLL_STEPS[i - DOT_FIRST_SKILL_LANE]?.dotColor ?? '#ff6b9d';
    }
    if (i === DOT_CONTACT || i === DOT_CONTACT_FORM) return hexColor(STAGES[3].color);
    return '#e8ff47';
  }, []);

  const showHeroCopy =
    activeDot === 0 ||
    activeDot === DOT_PROJECTS_INTRO ||
    activeDot === DOT_SKILLS ||
    activeDot === DOT_CONTACT ||
    activeDot === DOT_CONTACT_FORM;

  /** Hide rotating 3D during About, project cards, and per-skill lanes */
  const showThreeBackground =
    activeDot === 0 ||
    activeDot === DOT_PROJECTS_INTRO ||
    activeDot === DOT_SKILLS ||
    activeDot === DOT_CONTACT ||
    activeDot === DOT_CONTACT_FORM;
  const aboutStage = activeDot >= 1 && activeDot <= 6 ? activeDot - 1 : 0;

  return (
    <section
      id="home"
      style={{
        height: `${HOME_SCROLL_TOTAL_VH}vh`,
        position: 'relative',
        scrollMarginTop: 'calc(var(--nav-h) + 12px)',
      }}
    >
      <div
        id="about"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: `${aboutAnchorFraction() * 100}%`,
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          pointerEvents: 'none',
        }}
      />
      <div
        id="projects"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: `${dotStartFraction(NAV_DOT_PROJECTS) * 100}%`,
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          pointerEvents: 'none',
        }}
      />
      <div
        id="skills"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: `${dotStartFraction(NAV_DOT_SKILLS) * 100}%`,
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          pointerEvents: 'none',
        }}
      />
      <div
        id="contact"
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: `${dotStartFraction(NAV_DOT_CONTACT) * 100}%`,
          width: 1,
          height: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 0,
            background: showThreeBackground ? 'transparent' : 'var(--bg)',
            transition: 'background 0.4s ease',
          }}
          aria-hidden="true"
        >
          <div
            ref={mountRef}
            style={{
              position: 'absolute',
              inset: 0,
              opacity: showThreeBackground ? 1 : 0,
              visibility: showThreeBackground ? 'visible' : 'hidden',
              transition: 'opacity 0.4s ease, visibility 0.4s',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />
        </div>

        <div
          style={{
            position: 'relative',
            zIndex: 1,
            textAlign: 'center',
            pointerEvents: 'none',
            width: '100%',
            maxWidth: 'min(96vw, 1100px)',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              opacity: showHeroCopy ? 1 : 0,
              transition: 'opacity 0.35s ease',
              pointerEvents: 'none',
            }}
          >
            <p
              ref={labelRef}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.35)',
                marginBottom: '1rem',
              }}
            >
              Welcome
            </p>
            <h1
              ref={headingRef}
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: 'clamp(3rem, 8vw, 6.5rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 1.05,
                color: '#f0ece4',
              }}
            >
              Hi, I&apos;m
              <br />
              <span style={{ color: '#e8ff47' }}>Muqeet Ahmad</span>
            </h1>
            <p
              ref={subRef}
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
                color: 'rgba(255,255,255,0.45)',
                marginTop: '1.25rem',
                fontWeight: 300,
              }}
            >
              Full-Stack Developer & UI Engineer
            </p>
          </div>

          {activeDot >= 1 && activeDot <= 6 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: 'min(92vw, 720px)',
                pointerEvents: 'auto',
                zIndex: 2,
              }}
            >
              <AboutScrollSlides stage={aboutStage} />
            </div>
          )}

          {activeDot >= DOT_FIRST_PROJECT && activeDot < DOT_SKILLS && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: 'min(92vw, 720px)',
                pointerEvents: 'auto',
                zIndex: 2,
              }}
            >
              <HeroProjectSlides projectIndex={activeDot - DOT_FIRST_PROJECT} />
            </div>
          )}

          {activeDot >= DOT_FIRST_SKILL_LANE && activeDot < DOT_CONTACT && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: 'min(92vw, 760px)',
                pointerEvents: 'auto',
                zIndex: 2,
              }}
            >
              <HeroSkillSlides laneIndex={activeDot - DOT_FIRST_SKILL_LANE} />
            </div>
          )}

          {activeDot === DOT_CONTACT_FORM && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                width: '100%',
                maxWidth: 'min(96vw, 1040px)',
                pointerEvents: 'auto',
                zIndex: 2,
              }}
            >
              <HeroContactEmbed />
            </div>
          )}
        </div>

        <div
          ref={hintRef}
          className="hero-scroll-hint"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            color: 'rgba(255,255,255,0.3)',
            fontSize: '0.65rem',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            transition: 'opacity 0.5s',
            zIndex: 2,
          }}
          aria-hidden="true"
        >
          <span>scroll</span>
          <div
            style={{
              width: 1,
              height: 40,
              background: 'rgba(255,255,255,0.12)',
              overflow: 'hidden',
              position: 'relative',
            }}
          >
            <div
              style={{
                width: 1,
                height: 40,
                background: '#e8ff47',
                position: 'absolute',
                animation: 'scrollHeroHint 1.6s ease-in-out infinite',
              }}
            />
          </div>
        </div>

        <div
          className="hero-scroll-dots"
          role="tablist"
          aria-label="Welcome, about, and sections"
        >
          {Array.from({ length: MERGED_DOT_COUNT }, (_, i) => (
            <button
              type="button"
              key={`merged-dot-${i}`}
              className={`stage-dot${activeDot === i ? ' active' : ''}${
                i === DOT_PROJECTS_INTRO ||
                i === DOT_SKILLS ||
                i === DOT_CONTACT ||
                i === DOT_CONTACT_FORM
                  ? ' stage-dot--section-gap'
                  : ''
              }`}
              aria-label={MERGED_LABELS[i]}
              aria-selected={activeDot === i}
              style={{
                pointerEvents: 'auto',
                cursor: 'pointer',
                background: activeDot === i ? mergedHex(i) : 'rgba(255,255,255,0.2)',
                boxShadow: activeDot === i ? `0 0 12px ${mergedHex(i)}` : 'none',
              }}
              onClick={() => scrollToMergedDot(i)}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes scrollHeroHint {
          0% { top: -40px; }
          100% { top: 40px; }
        }
        .stage-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.2);
          cursor: pointer;
          transition: background 0.3s, transform 0.3s;
          padding: 0;
          touch-action: manipulation;
          flex-shrink: 0;
        }
        .stage-dot.active {
          transform: scale(1.5);
        }
        .stage-dot--section-gap {
          margin-top: 10px;
        }
      `}</style>
    </section>
  );
}
