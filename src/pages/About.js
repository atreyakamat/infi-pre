import React from 'react';
import './About.css';

function About() {
  const timelineEvents = [
    { year: 2020, title: 'Founded', description: 'Started with a vision to transform businesses' },
    { year: 2021, title: 'Product Launch', description: 'Launched our flagship SaaS platform' },
    { year: 2023, title: 'Growth', description: 'Reached milestone of 20+ enterprise clients' }
  ];

  const teamMembers = [
    {
      name: 'Yatin Kanekar',
      role: 'CEO & Founder',
      quote: 'Innovation is not just about ideas, it\'s about making things happen.',
      image: '/assets/austin-distel-7uoMmzPd2JA-unsplash.jpg'  // Updated image path
    },
    {
      name: 'Nilkhant Patil',
      role: 'CTO',
      quote: 'We build technology that builds businesses.',
      image: '/assets/team/jane-smith.jpg'
    },
    {
      name: 'Suresh Singh',
      role: 'Head of Innovation',
      quote: 'The future belongs to those who dare to imagine it.',
      image: '/assets/austin-distel-7uoMmzPd2JA-unsplash.jpg'
    }
  ];

  return (
    <div className="about-container">
      <section className="hero-section">
        <div className="hero-content">
          <h1>Our Story</h1>
          <p className="hero-text">CrateX exists to bridge business challenges with smart technology.</p>
          <div className="mission-statement">
            <h2>Our Mission</h2>
            <div className="mission-pillars">
              <span>Innovate</span>
              <span className="separator">•</span>
              <span>Solve</span>
              <span className="separator">•</span>
              <span>Scale</span>
            </div>
          </div>
        </div>
      </section>

      <section className="timeline-section">
        <h2>Our Journey</h2>
        <div className="timeline">
          {timelineEvents.map((event, index) => (
            <div key={index} className="timeline-event">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h3>{event.year}</h3>
                <h4>{event.title}</h4>
                <p>{event.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="team-section">
        <h2>Meet Our Leadership</h2>
        <div className="team-grid">
          {teamMembers.map((member, index) => (
            <div key={index} className="team-card">
              <div className="card-inner">
                <div className="card-front">
                  <div 
                    className="member-photo" 
                    style={{ 
                      backgroundImage: `url(${member.image})`,
                      backgroundPosition: 'center',
                      backgroundSize: 'cover'
                    }}
                  ></div>
                  <h3>{member.name}</h3>
                  <p className="role">{member.role}</p>
                </div>
                <div className="card-back">
                  <p className="quote">"{member.quote}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="why-choose-us">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature">
            <div className="feature-icon">
              <img src="/assets/icons/process.svg" alt="Process" />
            </div>
            <h3>Transparent Process</h3>
            <p>Clear communication and visibility at every step</p>
          </div>
          <div className="feature">
            <div className="feature-icon">
              <img src="/assets/icons/support.svg" alt="Support" />
            </div>
            <h3>Dedicated Support</h3>
            <p>24/7 expert assistance for your business needs</p>
          </div>
          <div className="feature">
            <div className="feature-icon">
              <img src="/assets/icons/agile.svg" alt="Agile" />
            </div>
            <h3>Agile Methodology</h3>
            <p>Flexible and adaptive development approach</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
