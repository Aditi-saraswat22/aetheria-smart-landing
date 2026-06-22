import React from 'react';

export default function Footer() {
  return (
    <footer id="contact" className="footer-section">
      <div className="footer-content">
        <div className="footer-left">
          <h3>AETHERIA</h3>
          <p>Unifying home intelligence, one click at a time.</p>
        </div>
        <div className="footer-right">
          <span className="footer-email">support@aetheria.io</span>
          <span className="footer-copy">&copy; {new Date().getFullYear()} Aetheria Inc. All rights reserved.</span>
        </div>
      </div>
      <style>{`
        .footer-section {
          background: #111;
          color: #888;
          padding: 60px 40px;
          border-top: 1px solid #222;
        }
        .footer-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1100px;
          margin: 0 auto;
        }
        .footer-left h3 {
          color: #fff;
          font-size: 1.3rem;
          margin-bottom: 8px;
          letter-spacing: 0.5px;
        }
        .footer-left p {
          font-size: 0.9rem;
        }
        .footer-right {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
        }
        .footer-email {
          color: #fff;
          font-weight: 500;
          font-size: 0.95rem;
        }
        .footer-copy {
          font-size: 0.8rem;
        }
        @media (max-width: 600px) {
          .footer-content {
            flex-direction: column;
            align-items: flex-start;
            gap: 30px;
          }
          .footer-right {
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
