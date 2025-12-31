import React from 'react';
import '../styles/Services.css';
import '../styles/ScrollAnimation.css';
import ScrollAnimation from '../utils/ScrollAnimation';

const Services = () => {
  const services = [
    {
      icon: '💻',
      title: 'Full-Stack Development',
      description: 'End-to-end web application development using Django, Ruby on Rails, and React. From concept to deployment, I build scalable solutions that grow with your business.',
      features: ['RESTful API Development', 'Database Design & Optimization', 'Frontend & Backend Integration', 'Third-party API Integration']
    },
    {
      icon: '⚡',
      title: 'Performance Optimization',
      description: 'Optimize your applications for speed and efficiency. I specialize in database query optimization, caching strategies, and code refactoring.',
      features: ['Database Query Optimization', 'Caching Implementation', 'Code Refactoring', 'Load Time Reduction']
    },
    {
      icon: '🔒',
      title: 'Security & Best Practices',
      description: 'Implement robust security measures and follow industry best practices to protect your applications and user data.',
      features: ['Authentication & Authorization', 'Data Encryption', 'Security Audits', 'Best Practices Implementation']
    },
    {
      icon: '☁️',
      title: 'Cloud Deployment & DevOps',
      description: 'Deploy and manage applications on cloud platforms like AWS, Heroku, and VPS. Set up CI/CD pipelines and monitoring systems.',
      features: ['AWS Deployment', 'CI/CD Pipeline Setup', 'Docker Containerization', 'Monitoring & Analytics']
    },
    {
      icon: '🤖',
      title: 'AI Integration',
      description: 'Integrate AI capabilities into your applications using OpenAI, Gemini, and other AI services to enhance user experience.',
      features: ['OpenAI Integration', 'AI-Powered Features', 'Natural Language Processing', 'Machine Learning Models']
    },
    {
      icon: '🔄',
      title: 'Maintenance & Support',
      description: 'Ongoing maintenance, bug fixes, and feature enhancements to keep your applications running smoothly and up-to-date.',
      features: ['Bug Fixes & Updates', 'Feature Enhancements', 'Code Reviews', 'Technical Support']
    }
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <ScrollAnimation className="fade-down">
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">What I can do for you</p>
        </ScrollAnimation>
        <div className="services-grid">
          {services.map((service, index) => (
            <ScrollAnimation key={index} className={`fade-up stagger-${(index % 6) + 1}`}>
              <div className="service-card">
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <div className="service-features">
                  <h4 className='text-start'>Key Features:</h4>
                  <ul className='text-start'>
                    {service.features.map((feature, idx) => (
                      <li key={idx}>{feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

