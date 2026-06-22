import React from 'react';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">AETHERIA</div>
      <div className="navbar-links">
        <a href="#features">Features</a>
        <a href="#testimonials">Reviews</a>
        <a href="#contact" className="nav-btn">Get Started</a>
      </div>
      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px 40px;
          background: rgba(255, 255, 255, 0.8);
          backdrop-filter: blur(10px);
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }
        .navbar-logo {
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 1px;
          color: #111;
        }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 30px;
        }
        .navbar-links a {
          text-decoration: none;
          color: #555;
          font-size: 0.95rem;
          font-weight: 500;
          transition: color 0.2s;
        }
        .navbar-links a:hover {
          color: #111;
        }
        .nav-btn {
          background: #111;
          color: #fff !important;
          padding: 8px 18px;
          border-radius: 6px;
          transition: background-color 0.2s;
        }
        .nav-btn:hover {
          background: #333;
        }
        @media (max-width: 600px) {
          .navbar {
            padding: 15px 20px;
          }
          .navbar-links {
            gap: 15px;
          }
          .navbar-links a:not(.nav-btn) {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
