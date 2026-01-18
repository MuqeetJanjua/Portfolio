import React from 'react';
import '../styles/Projects.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const Projects = () => {
  const projects = [
    {
      title: 'GanarPro',
      role: 'Full-Stack Developer',
      description: 'Joined this construction project management startup when they were struggling with a monolithic codebase and slow feature delivery. Rebuilt core modules, set up proper CI/CD, and introduced background job processing with Celery.',
      myContributions: [
        'Integrated AI-powered bid analysis that helped contractors win 40% more projects',
        'Built real-time notifications and project tracking dashboards from scratch',
        'Migrated payment processing to Stripe, reducing failed transactions by 60%',
        'Set up PostHog analytics to identify UX bottlenecks'
      ],
      technologies: ['Django', 'React', 'PostgreSQL', 'PostHog', 'Heroku', 'Cloudinary', 'Celery', 'Redis', 'Stripe', 'SendGrid', 'OpenAI', 'Gemini'],
      impact: '500+ active projects managed through the platform',
      link: 'https://app.ganarpro.com/'
    },
    {
      title: 'MovSentry',
      role: 'Lead Backend Developer',
      description: 'Built this cybersecurity training platform from the ground up. The challenge was creating realistic phishing simulations that actually train employees without tipping them off.',
      myContributions: [
        'Designed the entire phishing simulation engine—tracks opens, clicks, and credential submissions',
        'Built an Outlook add-in so users can report suspicious emails with one click',
        'Created adaptive training modules that adjust difficulty based on user performance',
        'Implemented multi-tenant architecture supporting 50+ organizations'
      ],
      technologies: ['Django', 'React', 'PostgreSQL', 'PostHog', 'VPS', 'Cloudinary', 'Outlook Add-in', 'AWS SES', 'Redis', 'Celery', 'OpenAI'],
      impact: '10,000+ users trained, 75% reduction in click-through rates on phishing tests',
      link: 'http://admin.movsentry.com/'
    },
    {
      title: 'CraftPositions',
      role: 'Full-Stack Developer',
      description: 'A job marketplace for skilled tradespeople. Came on board to solve their matching problem—employers were getting flooded with irrelevant applications.',
      myContributions: [
        'Developed a matching algorithm weighing skills, location, experience, and availability',
        'Integrated Jitsi for in-app video interviews (saved employers from back-and-forth scheduling)',
        'Built the entire payment escrow system for milestone-based hiring',
        'Added Firebase push notifications for instant job alerts'
      ],
      technologies: ['Django', 'React', 'PostgreSQL', 'Redis', 'Celery', 'Stripe', 'SendGrid', 'Jitsi', 'Render', 'Firebase'],
      impact: '60% faster time-to-hire, 10,000+ registered craftsmen',
      link: 'https://craftpositions.com/'
    },
    {
      title: 'Express Subscription Manager',
      role: 'Backend Developer',
      description: 'Shopify merchants needed a way to handle subscriptions without the complexity of existing apps. Built a lightweight solution focused on reliability.',
      myContributions: [
        'Developed recurring billing logic that handles edge cases like card failures and retries',
        'Built subscription pause/resume and swap features merchants actually asked for',
        'Created webhooks for inventory sync and order fulfillment',
        'Reduced churn by implementing smart dunning management'
      ],
      technologies: ['Ruby on Rails', 'React', 'PostgreSQL', 'Heroku', 'Shopify API'],
      impact: '40% improvement in subscription retention rates'
    },
    {
      title: 'Supplier Sync Application',
      role: 'Backend Developer',
      description: 'Dropshippers were manually updating inventory across multiple stores. This tool automates everything—pricing, stock levels, product descriptions.',
      myContributions: [
        'Built robust API integrations with multiple supplier feeds (CSV, XML, REST)',
        'Implemented intelligent pricing rules with markup strategies and MAP compliance',
        'Created conflict resolution for products from multiple suppliers',
        'Optimized Sidekiq jobs to handle 100K+ daily product updates without timeouts'
      ],
      technologies: ['Ruby on Rails', 'React', 'MongoDB', 'AWS', 'Redis', 'Sidekiq', 'Shopify API'],
      impact: '90% reduction in manual work, syncing 100K+ products daily'
    },
    {
      title: 'La Beau POS Dashboard',
      role: 'Full-Stack Developer',
      description: 'Built a POS system specifically for beauty salons. The tricky part was handling complex appointment scheduling with overlapping services and multiple staff.',
      myContributions: [
        'Designed the appointment calendar with drag-drop rescheduling and conflict detection',
        'Built inventory tracking with low-stock alerts and reorder automation',
        'Created customer profiles with visit history and product preferences',
        'Implemented end-of-day reporting and cash drawer reconciliation'
      ],
      technologies: ['Ruby on Rails', 'React', 'PostgreSQL', 'Heroku', 'AWS S3', 'Bitbucket'],
      impact: 'Reduced scheduling conflicts by 80%, 50% faster checkout',
      link: 'https://labeaupos.com/'
    },
    {
      title: 'BusinessMajlis',
      role: 'Full-Stack Developer',
      description: 'A platform helping Middle Eastern businesses adopt AI. The focus was on practical, actionable content rather than hype.',
      myContributions: [
        'Built the AI tools recommendation engine based on business type and size',
        'Created the community discussion forums with moderation tools',
        'Implemented content CMS for publishing guides and case studies',
        'Set up analytics to track which resources drive the most engagement'
      ],
      technologies: ['Django', 'React', 'PostgreSQL', 'VPS', 'Vercel', 'Cloudinary', 'SendGrid', 'PostHog'],
      impact: 'Growing community of business professionals exploring AI',
      link: 'https://businessmajlis.ai/'
    },
    {
      title: 'E-Medical',
      role: 'Full-Stack Developer',
      description: 'Digital medical certificates for Pakistan. The challenge was making it trustworthy—certificates need to be verifiable and tamper-proof.',
      myContributions: [
        'Built the certificate generation system with unique QR codes for verification',
        'Integrated doctor verification and digital signatures',
        'Created the employer verification portal for authenticity checks',
        'Designed a mobile-first flow since most users access via phones'
      ],
      technologies: ['Django', 'React', 'PostgreSQL', 'VPS', 'Vercel', 'Cloudinary', 'PostHog'],
      impact: 'Streamlined medical documentation for patients across Pakistan',
      link: 'https://e-medicalcertificate.com/'
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <ScrollAnimation className="fade-down">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Real problems I've solved, not just code I've written</p>
        </ScrollAnimation>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollAnimation key={index} className={`fade-up stagger-${(index % 6) + 1}`}>
              <div className="project-card">
                <div className="project-content">
                  <div className="project-header">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-role">{project.role}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-contributions">
                    <h4>What I Built</h4>
                    <ul className="contributions-list text-start">
                      {project.myContributions.map((contribution, idx) => (
                        <li key={idx}>{contribution}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-tech">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">{tech}</span>
                    ))}
                  </div>

                  {project.impact && (
                    <div className="project-stats">
                      <span className="impact-label">Impact:</span> {project.impact}
                    </div>
                  )}

                  {project.link && (
                    <div className="project-links">
                      <a href={project.link} className="project-link" target="_blank" rel="noopener noreferrer">
                        See it Live →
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
