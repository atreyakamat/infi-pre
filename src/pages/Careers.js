import React, { useState, useEffect } from 'react';
import './Careers.css';

function Careers() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    message: '',
    resume: null
  });
  const [imageError, setImageError] = useState({});

  useEffect(() => {
    if (selectedRole) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedRole]);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted:', formData);
    setSelectedRole(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      message: '',
      resume: null
    });
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleImageError = (index) => {
    setImageError(prev => ({
      ...prev,
      [index]: true
    }));
  };

  const roles = [
    {
      title: 'Frontend Developer',
      type: 'Full-time',
      location: 'Remote/Hybrid',
      description: 'Build beautiful, responsive web applications using React',
      requirements: [
        'Experience with React and modern JavaScript',
        'Strong CSS and responsive design skills',
        'Understanding of web performance optimization'
      ]
    },
    {
      title: 'Backend Engineer',
      type: 'Full-time',
      location: 'Remote/Hybrid',
      description: 'Develop scalable backend solutions and APIs',
      requirements: [
        'Strong Node.js/Python experience',
        'Database design and optimization',
        'Microservices architecture knowledge'
      ]
    },
    {
      title: 'Sales Intern',
      type: 'Internship',
      location: 'On-site',
      description: 'Learn and grow in a dynamic sales environment',
      requirements: [
        'Excellent communication skills',
        'Basic understanding of SaaS',
        'Self-motivated learner'
      ]
    }
  ];

  const benefits = [
    {
      title: 'Learning Culture',
      icon: '📚',
      description: 'Continuous learning through workshops and courses'
    },
    {
      title: 'Flexible Timings',
      icon: '⏰',
      description: 'Work when you\'re most productive'
    },
    {
      title: 'Diverse Team',
      icon: '🌍',
      description: 'Collaborate with talent from around the world'
    }
  ];

  return (
    <div className="careers-container">
      <section className="hero-section">
        <h1>Build the Future With Us</h1>
        <p>Join our team of innovators and problem solvers</p>
        <a href="#openings" className="cta-button">View Open Positions</a>
      </section>

      <section className="culture-section">
        <h2>Life at CrateX</h2>
        <div className="culture-carousel">
          <div className="carousel-track">
            {[1, 2, 3].map((num, index) => (
              !imageError[index] && (
                <img
                  key={num}
                  src={`/assets/careers/team-${num}.jpg`}
                  alt={`Team culture ${num}`}
                  onError={() => handleImageError(index)}
                />
              )
            ))}
          </div>
        </div>
      </section>

      <section className="benefits-section">
        <h2>Why Join CrateX?</h2>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <span className="benefit-icon">{benefit.icon}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="openings" className="openings-section">
        <h2>Open Positions</h2>
        <div className="roles-grid">
          {roles.map((role, index) => (
            <div key={index} className="role-card">
              <div className="role-header">
                <h3>{role.title}</h3>
                <div className="role-tags">
                  <span className="tag">{role.type}</span>
                  <span className="tag">{role.location}</span>
                </div>
              </div>
              <p>{role.description}</p>
              <ul className="requirements-list">
                {role.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
              <button 
                className="apply-button"
                onClick={() => setSelectedRole(role)}
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {selectedRole && (
        <div 
          className="application-modal" 
          role="dialog" 
          aria-modal="true"
          onClick={(e) => {
            if (e.target.className === 'application-modal') {
              setSelectedRole(null);
            }
          }}
        >
          <div className="modal-content">
            <button 
              className="close-modal"
              onClick={() => setSelectedRole(null)}
              aria-label="Close modal"
            >
              ×
            </button>
            <h2>Apply for {selectedRole.title}</h2>
            <form className="application-form" onSubmit={handleFormSubmit}>
              <input 
                type="text" 
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Full Name" 
                required 
              />
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Email" 
                required 
              />
              <input 
                type="tel" 
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="Phone" 
                pattern="[0-9]{10}"
                title="Please enter a valid 10-digit phone number"
              />
              <textarea 
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Why would you like to join CrateX?" 
                required
              ></textarea>
              <div className="file-upload">
                <label htmlFor="resume">Upload Resume (PDF)</label>
                <input 
                  type="file" 
                  id="resume"
                  name="resume"
                  onChange={handleInputChange}
                  accept=".pdf"
                  required 
                />
              </div>
              <button type="submit" className="submit-button">Submit Application</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Careers;