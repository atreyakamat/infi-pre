import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      title: 'Web Development',
      description: 'Custom web solutions built for scalability and performance',
      image: '/assets/services/web-dev.svg',
      features: ['Responsive Design', 'Modern Frameworks', 'SEO Optimization']
    },
    {
      title: 'App Development',
      description: 'Native and cross-platform mobile applications',
      image: '/assets/services/app-dev.svg',
      features: ['iOS & Android', 'Real-time Updates', 'Offline Support']
    },
    {
      title: 'UI/UX Design',
      description: 'User-centered design that drives engagement',
      image: '/assets/services/uiux.svg',
      features: ['User Research', 'Prototyping', 'Usability Testing']
    },
    {
      title: 'Cloud Integration',
      description: 'Seamless cloud solutions for your business',
      image: '/assets/services/cloud.svg',
      features: ['AWS/Azure/GCP', 'Migration', 'Management']
    },
    {
      title: 'AI & ML Solutions',
      description: 'Intelligent solutions for complex problems',
      image: '/assets/services/ai-ml.svg',
      features: ['Data Analysis', 'Predictive Models', 'Automation']
    }
  ];

  const benefits = [
    { text: 'On-time delivery', icon: '✓' },
    { text: 'Scalable Solutions', icon: '✓' },
    { text: 'Custom-Built', icon: '✓' }
  ];

  return (
    <div className="services-container">
      <section className="services-hero">
        <h1>Tailored IT Solutions for Every Business Stage</h1>
        <p>Empowering your digital transformation journey with cutting-edge technology</p>
      </section>

      <section className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">
              <img src={service.image} alt={service.title} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <ul>
              {service.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="benefits-section">
        <h2>Why Our Services Work</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <span className="benefit-icon">{benefit.icon}</span>
              <h3>{benefit.text}</h3>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Services;