import React from 'react';

export default function Hero() {
  return (
    <header className="hero-section">
      <div className="hero-content">
        <h1>Smart Living, Simplified.</h1>
        <p>Control your atmosphere, secure your space, and optimize your energy consumption in one beautifully designed, unified experience.</p>
        <div className="hero-ctas">
          <a href="#contact" className="hero-primary-btn">Start Free Trial</a>
          <a href="#features" className="hero-secondary-btn">Learn More &rarr;</a>
        </div>
      </div>
      <style>{`
        .hero-section {
          padding: 100px 40px;
          text-align: center;
          background: radial-gradient(circle at top, rgba(139, 92, 246, 0.05) 0%, transparent 60%);
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .hero-content {
          max-width: 700px;
        }
        .hero-content h1 {
          font-size: 3.5rem;
          font-weight: 700;
          color: #111;
          line-height: 1.15;
          margin-bottom: 20px;
          letter-spacing: -1px;
        }
        .hero-content p {
          font-size: 1.15rem;
          color: #555;
          line-height: 1.6;
          margin-bottom: 40px;
        }
        .hero-ctas {
          display: flex;
          justify-content: center;
          gap: 15px;
        }
        .hero-primary-btn {
          background: #8b5cf6;
          color: #fff;
          padding: 14px 28px;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          box-shadow: 0 4px 15px rgba(139, 92, 246, 0.25);
          transition: all 0.2s;
        }
        .hero-primary-btn:hover {
          background: #7c3aed;
          transform: translateY(-2px);
        }
        .hero-secondary-btn {
          color: #555;
          padding: 14px 28px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
        }
        .hero-secondary-btn:hover {
          color: #111;
        }
        @media (max-width: 600px) {
          .hero-section {
            padding: 60px 20px;
          }
          .hero-content h1 {
            font-size: 2.3rem;
          }
          .hero-content p {
            font-size: 1rem;
          }
          .hero-ctas {
            flex-direction: column;
            gap: 10px;
          }
        }
      `}</style>
    </header>
  );
}
