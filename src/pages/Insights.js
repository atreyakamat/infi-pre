import React, { useState } from 'react';
import './Insights.css';

function Insights() {
  const [selectedTag, setSelectedTag] = useState('all');

  const tags = ['All', 'AI', 'DevOps', 'UX', 'Security', 'Cloud'];

  const posts = [
    {
      id: 1,
      title: 'The Future of Cloud Computing',
      excerpt: 'Exploring emerging trends in cloud technology and what it means for businesses.',
      image: '/assets/insights/cloud-computing.jpg',
      tags: ['Cloud', 'DevOps'],
      date: '2025-06-01'
    },
    {
      id: 2,
      title: 'AI in Enterprise Solutions',
      excerpt: 'How artificial intelligence is transforming business operations.',
      image: '/assets/insights/ai-enterprise.jpg',
      tags: ['AI', 'Security'],
      date: '2025-05-28'
    },
    {
      id: 3,
      title: 'UX Design Principles for SaaS',
      excerpt: 'Best practices for designing user-friendly SaaS applications.',
      image: '/assets/insights/ux-design.jpg',
      tags: ['UX'],
      date: '2025-05-25'
    }
  ];

  const filteredPosts = selectedTag === 'All' 
    ? posts 
    : posts.filter(post => post.tags.includes(selectedTag));

  return (
    <div className="insights-container">
      <section className="hero-section">
        <h1>CrateX Insights – Tech That Matters</h1>
        <p>Driving innovation through knowledge sharing and industry expertise</p>
      </section>

      <section className="tags-section">
        <div className="tags-container">
          {tags.map(tag => (
            <button 
              key={tag}
              className={`tag-button ${selectedTag === tag ? 'active' : ''}`}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      <section className="blog-grid">
        {filteredPosts.map(post => (
          <div key={post.id} className="blog-card">
            <div 
              className="blog-image" 
              style={{ backgroundImage: `url(${post.image})` }}
            />
            <div className="blog-content">
              <div className="blog-tags">
                {post.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <div className="blog-footer">
                <span className="date">{new Date(post.date).toLocaleDateString()}</span>
                <a href="#" className="read-more">Read More →</a>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="subscribe-section">
        <div className="subscribe-content">
          <h2>Get our insights straight to your inbox</h2>
          <p>Stay ahead of the curve with our weekly tech insights</p>
          <form className="subscribe-form">
            <input type="email" placeholder="Enter your email" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Insights;