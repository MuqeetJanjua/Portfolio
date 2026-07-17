import React, { useEffect, useRef, useState } from 'react';
import '../styles/Hero.css';

const CODE_LINES = [
  { prefix: 'const ', name: 'stack', mid: ' = ', value: '["Django", "Rails", "React"]', end: ';' },
  { prefix: 'const ', name: 'focus', mid: ' = ', value: '"production systems"', end: ';' },
  { prefix: '', name: 'export default ', mid: '', value: 'build(stack, focus)', end: ';' },
];

const ROLES = ['Django', 'Rails', 'React.js', 'Next.js', 'DevOps'];

const Hero = () => {
  const heroRef = useRef(null);
  const [typedLines, setTypedLines] = useState([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [typingDone, setTypingDone] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState('');
  const [roleDeleting, setRoleDeleting] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    requestAnimationFrame(() => el.classList.add('is-ready'));
  }, []);

  // Terminal line typing
  useEffect(() => {
    if (lineIndex >= CODE_LINES.length) {
      setTypingDone(true);
      return undefined;
    }

    const line = CODE_LINES[lineIndex];
    const full = `${line.prefix}${line.name}${line.mid}${line.value}${line.end}`;

    if (charIndex <= full.length) {
      const timer = setTimeout(() => {
        setTypedLines((prev) => {
          const next = [...prev];
          next[lineIndex] = full.slice(0, charIndex);
          return next;
        });
        setCharIndex((c) => c + 1);
      }, charIndex === 0 && lineIndex > 0 ? 280 : 28);
      return () => clearTimeout(timer);
    }

    const pause = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, 320);
    return () => clearTimeout(pause);
  }, [lineIndex, charIndex]);

  // Role typewriter cycle
  useEffect(() => {
    const current = ROLES[roleIndex];
    let timer;

    if (!roleDeleting && roleText === current) {
      timer = setTimeout(() => setRoleDeleting(true), 1600);
    } else if (roleDeleting && roleText === '') {
      setRoleDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    } else {
      timer = setTimeout(
        () => {
          setRoleText((t) =>
            roleDeleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
          );
        },
        roleDeleting ? 40 : 70
      );
    }

    return () => clearTimeout(timer);
  }, [roleText, roleDeleting, roleIndex]);

  const scrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (!element) return;
    const offset = document.querySelector('.navbar')?.offsetHeight ?? 68;
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  const renderLine = (raw, index) => {
    const def = CODE_LINES[index];
    if (!def || !raw) return raw;

    const parts = [];
    let remaining = raw;

    const take = (token, className) => {
      if (!token || !remaining.startsWith(token)) return false;
      parts.push(
        <span key={`${index}-${className}-${parts.length}`} className={className}>
          {token}
        </span>
      );
      remaining = remaining.slice(token.length);
      return true;
    };

    take(def.prefix, 'tok-kw');
    take(def.name.slice(0, remaining.length), def.name.startsWith('export') ? 'tok-kw' : 'tok-id');
    if (remaining.startsWith(def.mid)) take(def.mid, 'tok-op');
    if (def.value && remaining.length) {
      const valSlice = def.value.slice(0, remaining.length);
      take(valSlice, 'tok-str');
    }
    if (remaining) take(remaining, 'tok-op');

    return parts;
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-plane" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-scan" />
        <div className="hero-glow hero-glow--a" />
        <div className="hero-glow hero-glow--b" />

        <div className="hero-terminal">
          <div className="hero-terminal-bar">
            <span className="hero-terminal-dot" />
            <span className="hero-terminal-dot" />
            <span className="hero-terminal-dot" />
            <span className="hero-terminal-file">~/portfolio/index.ts</span>
          </div>
          <pre className="hero-code">
            {CODE_LINES.map((_, i) => (
              <div key={i} className="hero-code-line">
                <span className="hero-code-num">{i + 1}</span>
                <span className="hero-code-body">
                  {renderLine(typedLines[i] || '', i)}
                  {lineIndex === i && !typingDone && <span className="caret" />}
                </span>
              </div>
            ))}
            {typingDone && (
              <div className="hero-code-line hero-code-line--prompt">
                <span className="hero-code-num"> </span>
                <span className="hero-code-body">
                  <span className="tok-prompt">➜</span> ready
                  <span className="caret" />
                </span>
              </div>
            )}
          </pre>
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-status">
          <span className="hero-status-dot" />
          <span className="hero-status-text">available for hire</span>
        </div>
        <p className="hero-brand">Muqeet Ahmad</p>
        <p className="hero-role">
          <span className="hero-role-prefix">stack/</span>
          <span className="hero-role-typed">{roleText}</span>
          <span className="caret caret--inline" />
        </p>
        <h1 className="hero-headline">
          Full-stack engineer for products that need to scale.
        </h1>
        <p className="hero-lead">
          Django, Ruby on Rails, and React — APIs, data pipelines, and interfaces shipped to production.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn--primary" onClick={(e) => scrollTo(e, 'projects')}>
            View work
          </a>
          <a href="#contact" className="btn btn--ghost" onClick={(e) => scrollTo(e, 'contact')}>
            Start a project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
