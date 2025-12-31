import React from 'react';
import '../styles/About.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const About = () => {
  const skillsData = {
    frontend: [
      { name: 'React', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg' },
      { name: 'JavaScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg' },
      { name: 'TypeScript', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/typescript/typescript-original.svg' },
      { name: 'HTML5', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg' },
      { name: 'CSS3', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' },
      { name: 'Tailwind CSS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg' },
      { name: 'Redux', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redux/redux-original.svg' },
      { name: 'Material UI', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/materialui/materialui-original.svg' }
    ],
    backend: [
      { name: 'Python', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
      { name: 'Django', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/django/django-plain.svg' },
      { name: 'FastAPI', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/fastapi/fastapi-original.svg' },
      { name: 'Ruby on Rails', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/rails/rails-original-wordmark.svg' },
      { name: 'Node.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg' },
      { name: 'GraphQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/graphql/graphql-plain.svg' },
      { name: 'REST APIs', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg' }
    ],
    database: [
      { name: 'PostgreSQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/postgresql/postgresql-original.svg' },
      { name: 'MongoDB', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg' },
      { name: 'Redis', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/redis/redis-original.svg' },
      { name: 'MySQL', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg' },
      { name: 'SQLite', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/sqlite/sqlite-original.svg' },
      { name: 'Elasticsearch', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/elasticsearch/elasticsearch-original.svg' }
    ],
    devops: [
      { name: 'AWS', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
      { name: 'Docker', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg' },
      { name: 'CI/CD', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg' },
      { name: 'Git', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/git/git-original.svg' },
      { name: 'Heroku', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/heroku/heroku-original.svg' },
      { name: 'Linux', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/linux/linux-original.svg' }
    ],
    tools: [
      { name: 'Celery', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
      { name: 'PostHog', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/google/google-original.svg' },
      { name: 'Stripe', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/stripe/stripe-original.svg' },
      { name: 'SendGrid', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/google/google-original.svg' },
      { name: 'OpenAI', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg' },
      { name: 'Cloudinary', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' }
    ]
  };
  return (
    <section id="about" className="about">
      <div className="container">
        <ScrollAnimation className="fade-down">
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">Passionate developer crafting digital solutions that make a difference</p>
        </ScrollAnimation>
        <div className="about-content">
          <ScrollAnimation className="fade-left">
            <div className="about-text">
              <div className="about-intro-card">
                <div className="about-intro-header">
                  <div className="about-avatar">
                    <span className="avatar-text">MA</span>
                  </div>
                  <div className="about-header-text">
                    <h3 className='text-start'>Muqeet Ahmad</h3>
                    <p className="about-role">Full-Stack Developer & Software Engineer</p>
                  </div>
                </div>
                <p className="about-intro">
                  I'm a passionate full-stack developer with over 5 years of experience building 
                  scalable web applications. My journey began with Python and Django, and I've 
                  expanded my expertise to include Ruby on Rails and modern frontend technologies 
                  like React. I thrive on solving complex problems and turning innovative ideas 
                  into production-ready solutions.
                </p>
                <p className="about-intro-secondary">
                  Throughout my career, I've worked on diverse projects ranging from construction 
                  management platforms to cybersecurity training systems, e-commerce solutions, and 
                  AI-powered business platforms. Each project has taught me the importance of clean 
                  code, user-centric design, and scalable architecture.
                </p>
              </div>
              <div className="about-stats">
                <div className="about-stat-item">
                  <div className="stat-icon">📊</div>
                  <div className="stat-content">
                    <span className="stat-number">15+</span>
                    <span className="stat-label">Projects Delivered</span>
                  </div>
                </div>
                <div className="about-stat-item">
                  <div className="stat-icon">👥</div>
                  <div className="stat-content">
                    <span className="stat-number">10K+</span>
                    <span className="stat-label">Active Users</span>
                  </div>
                </div>
                <div className="about-stat-item">
                  <div className="stat-icon">⏱️</div>
                  <div className="stat-content">
                    <span className="stat-number">5+</span>
                    <span className="stat-label">Years Experience</span>
                  </div>
                </div>
                <div className="about-stat-item">
                  <div className="stat-icon">🎯</div>
                  <div className="stat-content">
                    <span className="stat-number">30-90%</span>
                    <span className="stat-label">Efficiency Gains</span>
                  </div>
                </div>
              </div>
              <div className="about-highlights">
                <div className="highlight-item stagger-1">
                  <div className="highlight-icon">🚀</div>
                  <h3>Full-Stack Mastery</h3>
                  <p>Expert in both frontend and backend development, creating seamless end-to-end solutions with Django, Rails, and React.</p>
                </div>
                <div className="highlight-item stagger-2">
                  <div className="highlight-icon">💡</div>
                  <h3>Innovation Driven</h3>
                  <p>Passionate about leveraging cutting-edge technologies like AI, real-time systems, and cloud infrastructure to build next-generation applications.</p>
                </div>
                <div className="highlight-item stagger-3">
                  <div className="highlight-icon">🎯</div>
                  <h3>Results Oriented</h3>
                  <p>Delivered projects that achieved 30-90% improvements in efficiency, serving thousands of users across multiple industries.</p>
                </div>
                <div className="highlight-item stagger-4">
                  <div className="highlight-icon">🤝</div>
                  <h3>Collaborative Leader</h3>
                  <p>Experienced in working with cross-functional teams, mentoring developers, and driving projects from concept to deployment.</p>
                </div>
              </div>
            </div>
          </ScrollAnimation>
          <ScrollAnimation className="fade-right">
            <div className="about-skills">
              <h3 className="skills-title">Technical Skills</h3>
              <div className="skills-grid">
                <div className="skill-category">
                  <h4>Frontend Technologies</h4>
                  <div className="skill-logos">
                    {skillsData.frontend.map((skill, idx) => (
                      <div key={idx} className="skill-logo-item" title={skill.name}>
                        <img src={skill.logo} alt={skill.name} className="skill-logo-img" />
                        <span className="skill-logo-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Backend Technologies</h4>
                  <div className="skill-logos">
                    {skillsData.backend.map((skill, idx) => (
                      <div key={idx} className="skill-logo-item" title={skill.name}>
                        <img src={skill.logo} alt={skill.name} className="skill-logo-img" />
                        <span className="skill-logo-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Database & Caching</h4>
                  <div className="skill-logos">
                    {skillsData.database.map((skill, idx) => (
                      <div key={idx} className="skill-logo-item" title={skill.name}>
                        <img src={skill.logo} alt={skill.name} className="skill-logo-img" />
                        <span className="skill-logo-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="skill-category">
                  <h4>DevOps & Cloud</h4>
                  <div className="skill-logos">
                    {skillsData.devops.map((skill, idx) => (
                      <div key={idx} className="skill-logo-item" title={skill.name}>
                        <img src={skill.logo} alt={skill.name} className="skill-logo-img" />
                        <span className="skill-logo-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="skill-category">
                  <h4>Tools & Services</h4>
                  <div className="skill-logos">
                    {skillsData.tools.map((skill, idx) => (
                      <div key={idx} className="skill-logo-item" title={skill.name}>
                        <img src={skill.logo} alt={skill.name} className="skill-logo-img" />
                        <span className="skill-logo-name">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  );
};

export default About; 