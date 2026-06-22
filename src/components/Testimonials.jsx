import React from 'react';

export default function Testimonials() {
  const reviews = [
    { text: "Aetheria completely unified my smart home devices. The UI is simple and incredibly satisfying.", author: "Jane Cooper", role: "Homeowner" },
    { text: "Setting up custom ambiance lighting took seconds. Highly recommend this landing page system.", author: "Marcus Vance", role: "Smart Home Enthusiast" },
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <h2>Loved by Homeowners</h2>
      <div className="testimonials-list">
        {reviews.map((r, idx) => (
          <div key={idx} className="testimonial-card">
            <p className="quote">"{r.text}"</p>
            <div className="author-info">
              <span className="name">{r.author}</span>
              <span className="role">{r.role}</span>
            </div>
          </div>
        ))}
      </div>
      <style>{`
        .testimonials-section {
          padding: 80px 40px;
          text-align: center;
          background: #ffffff;
        }
        .testimonials-section h2 {
          font-size: 2.2rem;
          color: #111;
          margin-bottom: 50px;
        }
        .testimonials-list {
          display: flex;
          justify-content: center;
          gap: 40px;
          max-width: 1000px;
          margin: 0 auto;
        }
        .testimonial-card {
          flex: 1;
          background: #fafafa;
          border: 1px solid #f0f0f0;
          border-radius: 12px;
          padding: 30px;
          text-align: left;
        }
        .quote {
          font-style: italic;
          color: #444;
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .author-info {
          display: flex;
          flex-direction: column;
        }
        .name {
          font-weight: 600;
          color: #111;
          font-size: 0.95rem;
        }
        .role {
          font-size: 0.8rem;
          color: #777;
        }
        @media (max-width: 768px) {
          .testimonials-list {
            flex-direction: column;
            gap: 20px;
          }
        }
      `}</style>
    </section>
  );
}
