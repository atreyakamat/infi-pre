import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">
      <section className="hero-section">
        <div className="hero-content">
          <div className="animated-background"></div>
          <h1>Empowering the Future with Intelligent Tech</h1>
          <p className="hero-subtitle">Transform your business with next-generation solutions</p>
          <div className="cta-buttons">
            <button className="cta-button primary">Get Started</button>
            <button className="cta-button secondary">Explore Services</button>
          </div>
        </div>
      </section>

      <section className="tagline-cards">
        <div className="card">
          <div className="card-icon">🛡️</div>
          <h3>Reliable IT Solutions</h3>
          <p>Enterprise-grade solutions built for scalability</p>
        </div>
        <div className="card">
          <div className="card-icon">💻</div>
          <h3>Cutting-Edge Software Products</h3>
          <p>Innovation-driven development for modern businesses</p>
        </div>
        <div className="card">
          <div className="card-icon">🌐</div>
          <h3>Global Tech Insights</h3>
          <p>Stay ahead with latest technology trends</p>
        </div>
      </section>

      <section className="tech-stack">
        <h2>Powered by Modern Technology</h2>
        <div className="tech-logos">
          <div className="logo">AWS</div>
          <div className="logo">React</div>
          <div className="logo">Node.js</div>
          <div className="logo">Python</div>
        </div>
      </section>

      <section className="about-snippet">
        <div className="about-content">
          <h2>We're not just another IT firm — we're your innovation partner.</h2>
          <p>Partner with us to transform your digital landscape and drive sustainable growth.</p>
          <Link to="/about" className="learn-more-btn">Learn More About Us</Link>
        </div>
      </section>

      <section className="featured-services">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>Cloud Solutions</h3>
            <p>Scalable cloud infrastructure for modern enterprises</p>
            <Link to="/services" className="explore-link">Explore more →</Link>
          </div>
          <div className="service-card">
            <h3>Digital Transformation</h3>
            <p>End-to-end digital transformation services</p>
            <Link to="/services" className="explore-link">Explore more →</Link>
          </div>
          <div className="service-card">
            <h3>Data Analytics</h3>
            <p>Turn your data into actionable insights</p>
            <Link to="/services" className="explore-link">Explore more →</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
