import React from 'react';

export default function Features() {
  const list = [
    { title: 'Climate Sync', desc: 'Maintain perfect climate schedules for each room with automated energy conserving modes.' },
    { title: 'Smart Lighting', desc: 'Simulate sunset, focus modes, or ambient party lighting with infinite spectrum custom palettes.' },
    { title: 'Fortified Security', desc: 'Secure entry locks and track physical activity in real-time with automatic alerts.' },
  ];

  return (
    <section id="features" className="features-section">
      <h2>Crafted Features</h2>
      <p className="features-sub">All components built to work in perfect sync.</p>
      
      <div className="features-grid">
        {list.map((item, idx) => (
          <div key={idx} className="feature-card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>

      <style>{`
        .features-section {
          padding: 80px 40px;
          background: #fafafa;
          text-align: center;
        }
        .features-section h2 {
          font-size: 2.2rem;
          color: #111;
          margin-bottom: 8px;
        }
        .features-sub {
          color: #666;
          margin-bottom: 50px;
          font-size: 1rem;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          max-width: 1100px;
          margin: 0 auto;
        }
        .feature-card {
          background: #fff;
          border: 1px solid #eaeaea;
          border-radius: 12px;
          padding: 30px 24px;
          text-align: left;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
        }
        .feature-card h3 {
          font-size: 1.25rem;
          color: #111;
          margin-bottom: 12px;
        }
        .feature-card p {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.5;
        }
        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
