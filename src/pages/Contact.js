import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [activeAccordion, setActiveAccordion] = useState(null);

  const faqs = [
    {
      question: "How do we start?",
      answer: "We begin with a consultation to understand your needs. Our team will then create a tailored proposal within 48 hours."
    },
    {
      question: "What's the pricing model?",
      answer: "We offer flexible pricing models including project-based, subscription, and custom enterprise solutions to suit your needs."
    }
  ];

  return (
    <div className="contact-container">
      <section className="hero-section">
        <h1>Let's build something incredible together</h1>
        <p>Transform your ideas into reality with our expertise</p>
      </section>

      <section className="contact-content">
        <div className="contact-form">
          <form>
            <div className="form-group">
              <input type="text" placeholder="Name" required />
              <span className="focus-border"></span>
            </div>
            <div className="form-group">
              <input type="email" placeholder="Email" required />
              <span className="focus-border"></span>
            </div>
            <div className="form-group">
              <select defaultValue="" required>
                <option value="" disabled>Select Budget Range</option>
                <option value="10-50k">$10,000 - $50,000</option>
                <option value="50-100k">$50,000 - $100,000</option>
                <option value="100k+">$100,000+</option>
              </select>
              <span className="focus-border"></span>
            </div>
            <div className="form-group">
              <textarea placeholder="Tell us about your project" required></textarea>
              <span className="focus-border"></span>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </div>

        <div className="contact-info">
          <div className="info-item">
            <i className="icon location-icon">📍</i>
            <h3>Address</h3>
            <p>First Floor, Krishna Kunj Apartments, above Kanekar corner, Opposite Radha Krishna Temple, Gokulwadi Sanquelim, Goa.</p>
          </div>
          <div className="info-item">
            <i className="icon email-icon">✉️</i>
            <h3>Email</h3>
            <p>contact@infipre.com</p>
          </div>
          <div className="info-item">
            <i className="icon phone-icon">📞</i>
            <h3>Phone</h3>
            <p>+91 7474020601</p>
          </div>
          <div className="map-container">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.8905246273827!2d74.00074731537657!3d15.495929889251618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbf7a9e0000001f%3A0x2b2e8e8c242d23e2!2sGokulwadi%2C%20Sanquelim%2C%20Goa%20403505!5m2!1m1!1s" 
              width="100%" 
              height="300" 
              style={{ border: 0 }} 
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="InfiPre office location"
              aria-label="InfiPre office location in Sanquelim, Goa"
            ></iframe>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="accordion">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`accordion-item ${activeAccordion === index ? 'active' : ''}`}
              onClick={() => setActiveAccordion(activeAccordion === index ? null : index)}
            >
              <div className="accordion-header">
                <h3>{faq.question}</h3>
                <span className="accordion-icon">+</span>
              </div>
              <div className="accordion-content">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Contact;