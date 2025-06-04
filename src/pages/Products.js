import React, { useState } from 'react';
import './Products.css';

function Products() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: 'Smart HR Tool',
      description: 'AI-powered HR management platform',
      image: '/assets/products/hr-tool.png',
      features: [
        'Employee Performance Analytics',
        'Automated Recruitment Pipeline',
        'Leave Management System',
        'Real-time Reporting'
      ],
      techStack: ['React', 'Node.js', 'MongoDB', 'AI/ML'],
      testimonial: {
        quote: "Transformed our HR operations completely",
        author: "Sarah Chen",
        company: "TechCorp Inc"
      }
    },
    {
      id: 2,
      name: 'Ecom Analytics Engine',
      description: 'Comprehensive e-commerce analytics solution',
      image: '/assets/products/ecom-analytics.png',
      features: [
        'Sales Performance Tracking',
        'Customer Behavior Analysis',
        'Inventory Optimization',
        'Predictive Analytics'
      ],
      techStack: ['Python', 'AWS', 'TensorFlow', 'PostgreSQL'],
      testimonial: {
        quote: "Doubled our conversion rate in 3 months",
        author: "Mike Wilson",
        company: "ShopRight"
      }
    },
    {
      id: 3,
      name: 'Healthcare Scheduler',
      description: 'Smart scheduling system for healthcare facilities',
      image: '/assets/products/healthcare-scheduler.png',
      features: [
        'Automated Appointment Booking',
        'Resource Management',
        'Patient Portal',
        'Integration with EMR Systems'
      ],
      techStack: ['Vue.js', 'Java Spring', 'MySQL', 'Docker'],
      testimonial: {
        quote: "Reduced wait times by 60%",
        author: "Dr. Lisa Park",
        company: "MedCenter Plus"
      }
    }
  ];

  return (
    <div className="products-container">
      <section className="hero-section">
        <h1>From Code to Complete Platforms</h1>
        <p>Enterprise solutions that drive business growth</p>
      </section>

      <section className="products-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="card-inner">
              <div className="card-front">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <button 
                  className="learn-more"
                  onClick={() => setSelectedProduct(product)}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>

      {selectedProduct && (
        <div className="product-modal">
          <div className="modal-content">
            <button 
              className="close-modal"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h2>{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>
            
            <div className="features-section">
              <h3>Key Features</h3>
              <ul>
                {selectedProduct.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="tech-stack">
              <h3>Technology Stack</h3>
              <div className="tech-tags">
                {selectedProduct.techStack.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="testimonial">
              <blockquote>
                "{selectedProduct.testimonial.quote}"
                <footer>
                  — {selectedProduct.testimonial.author}, 
                  <cite>{selectedProduct.testimonial.company}</cite>
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Products;