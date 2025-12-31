import React from 'react';
import '../styles/Experience.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Full-Stack Developer',
      company: 'Freelance / Contract',
      period: '2020 - Present',
      location: 'Remote',
      description: 'Leading development of enterprise-level web applications for clients across various industries including construction, cybersecurity, healthcare, and e-commerce.',
      achievements: [
        'Built and deployed 15+ production applications serving 10,000+ users',
        'Reduced project completion times by 30-90% through optimized architecture',
        'Integrated AI/ML features using OpenAI and Gemini APIs',
        'Managed end-to-end development from requirements to deployment'
      ],
      technologies: ['Django', 'Ruby on Rails', 'React', 'PostgreSQL', 'AWS', 'Docker']
    },
    {
      title: 'Full-Stack Developer',
      company: 'Various Projects',
      period: '2019 - 2020',
      location: 'Remote',
      description: 'Developed full-stack applications focusing on scalable architecture and user experience optimization.',
      achievements: [
        'Implemented real-time features using WebSockets and Celery',
        'Optimized database queries resulting in 50% faster load times',
        'Built RESTful APIs and integrated third-party services'
      ],
      technologies: ['Python', 'Django', 'React', 'PostgreSQL', 'Redis']
    }
  ];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <ScrollAnimation className="fade-down">
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle">My professional journey and key achievements</p>
        </ScrollAnimation>
        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <ScrollAnimation key={index} className={`fade-up stagger-${index + 1}`}>
              <div className="experience-item">
                <div className="experience-header">
                  <div className="experience-title-section">
                    <h3 className="experience-title">{exp.title}</h3>
                    <h4 className="experience-company">{exp.company}</h4>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-period">{exp.period}</span>
                    <span className="experience-location">{exp.location}</span>
                  </div>
                </div>
                <p className="experience-description">{exp.description}</p>
                <div className="experience-achievements">
                  <h5>Key Achievements:</h5>
                  <ul>
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx}>{achievement}</li>
                    ))}
                  </ul>
                </div>
                <div className="experience-tech">
                  {exp.technologies.map((tech, techIdx) => (
                    <span key={techIdx} className="tech-badge">{tech}</span>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

