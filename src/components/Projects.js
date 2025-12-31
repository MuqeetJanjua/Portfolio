import React from 'react';
import '../styles/Projects.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const Projects = () => {
  const projects = [
    {
      title: 'GanarPro',
      description: 'A comprehensive construction project management platform that revolutionizes how construction teams collaborate and manage projects. Features real-time tracking, AI-powered insights, automated workflows, and comprehensive analytics.',
      technologies: ['Django', 'React', 'PostgreSQL', 'PostHog', 'Heroku', 'Cloudinary', 'Celery', 'Redis', 'Stripe', 'SendGrid', 'Open AI', 'Gemini'],
      stats: '30% reduction in project completion time, 500+ active projects',
      link: 'https://app.ganarpro.com/'
    },
    {
      title: 'MovSentry',
      description: 'An enterprise-grade cybersecurity training platform that helps organizations build human firewalls. Features realistic phishing simulations, interactive micro-training modules, Outlook integration, and comprehensive threat analytics.',
      technologies: ['Django', 'React', 'PostgreSQL', 'PostHog', 'VPS Hosting', 'Cloudinary', 'Outlook Add-in', 'AWS SES', 'Redis', 'Celery', 'PostHog', 'Open AI'],
      stats: '75% reduction in phishing attempts, 50+ organizations, 10,000+ active users',
      link: 'http://admin.movsentry.com/'
    },
    {
      title: 'CraftPositions',
      description: 'A modern job marketplace connecting skilled craftsmen with employers. Features intelligent matching algorithms, real-time video interviews via Jitsi, secure payment processing, and comprehensive job management tools.',
      technologies: ['Django', 'React', 'PostgreSQL', 'Redis', 'Celery', 'Stripe', 'SendGrid', 'Jitsi', 'Render', 'Firebase'],
      stats: '500+ successful job matches, 60% faster hiring process, 10,000+ registered users',
      link: 'https://craftpositions.com/'
    },
    {
      title: 'Express Subscription Manager',
      description: 'A Shopify subscription management system that automates recurring payments and order processing.',
      technologies: ['Ruby on Rails', 'React', 'PostgreSQL', 'Heroku'],
      stats: '40% increase in subscription retention',
      link: 'https://github.com/yourusername/express-subscription'
    },
    {
      title: 'Supplier Sync Application',
      description: 'A comprehensive dropshipping inventory synchronization tool that automates product updates, pricing adjustments, and stock management across multiple e-commerce platforms.',
      technologies: ['Ruby on Rails', 'React', 'MongoDB', 'AWS', 'Redis', 'Sidekiq', 'Shopify API'],
      stats: '90% reduction in manual updates, 50+ connected stores, 100,000+ products synced daily'
    },
    {
      title: 'La Beau POS Dashboard',
      description: 'A comprehensive shop management system for beauty salons and spas. Features appointment scheduling, inventory management, customer profiles, and sales analytics.',
      technologies: ['Ruby on Rails', 'React', 'PostgreSQL', 'Heroku', 'AWS S3', 'Bitbucket'],
      stats: '50% increase in operational efficiency',
      link: 'https://labeaupos.com/'
    },
    {
      title: 'BusinessMajlis.ai',
      description: 'An innovative AI-powered business intelligence platform that helps professionals leverage artificial intelligence for business growth. Features AI insights, resource library, community discussions, and practical AI implementation guides.',
      technologies: ['Django', 'React', 'PostgreSQL', 'VPS Hosting', 'Vercel', 'Cloudinary', 'SendGrid', 'PostHog'],
      stats: 'AI-powered insights and business intelligence platform',
      link: 'https://businessmajlis.ai/'
    },
    {
      title: 'e-MedicalCertificate.com',
      description: 'A digital healthcare platform revolutionizing medical certificate management in Pakistan. Provides secure, fast, and efficient digital medical certificates with government compliance and seamless user experience.',
      technologies: ['Django', 'React', 'PostgreSQL', 'VPS Hosting', 'Vercel', 'Cloudinary', 'PostHog'],
      stats: 'Streamlined digital healthcare documentation',
      link: 'https://e-medicalcertificate.com/'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <ScrollAnimation className="fade-down">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">A showcase of my recent work and achievements</p>
        </ScrollAnimation>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollAnimation key={index} className={`fade-up stagger-${(index % 6) + 1}`}>
              <div className="project-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  {project.stats && (
                    <div className="project-stats">
                      <p>{project.stats}</p>
                    </div>
                  )}
                  {project.link && (
                    <div className="project-links">
                      <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                        View Project
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects; 