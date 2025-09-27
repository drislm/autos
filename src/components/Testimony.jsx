import React from 'react';

import alice from '../assets/team/alice.svg';
import brian from '../assets/team/brian.svg';
import chioma from '../assets/team/chioma.svg';

const SAMPLE = [
  { name: 'Chinedu', text: 'Great service — found a reliable mechanic within an hour.', img: alice },
  { name: 'Aisha', text: 'The messaging made it easy to explain the issue beforehand.', img: brian },
  { name: 'Emmanuel', text: 'Highly recommended for quick repairs.', img: chioma },
];

export default function Testimony({ navigateTo }) {
  return (
    <section className="page testimony-page">
      <div className="container">
        <h2>What users say</h2>
        <div className="testimony-grid">
          {SAMPLE.map((t, i) => (
            <div key={i} className="testimony-card">
              <div className="testimony-head">
                <img src={t.img} alt={t.name} className="testimony-avatar" />
                <strong>{t.name}</strong>
              </div>
              <p>{t.text}</p>
            </div>
          ))}
        </div>
        <div style={{marginTop:'1rem'}}>
          <button className="automechs-btn" onClick={() => navigateTo('home')}>Back to homepage</button>
        </div>
      </div>
    </section>
  );
}
