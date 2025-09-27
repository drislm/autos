import React from 'react';
import alice from '../assets/team/alice.svg';
import brian from '../assets/team/brian.svg';
import chioma from '../assets/team/chioma.svg';

const TEAM = [
  { name: 'Alice Okoro', role: 'Founder & Product', bio: 'Ex-mechanic turned product builder, Alice leads product and partnerships.' , img: alice},
  { name: 'Brian Ade', role: 'Lead Engineer', bio: 'Brian builds resilient frontends and loves a fast dev loop.', img: brian},
  { name: 'Chioma N', role: 'Community', bio: 'Chioma focuses on community and local engineer outreach.', img: chioma},
];

export default function About({ navigateTo }) {
  return (
    <section className="page about-page">
      <div className="container">
        <h2>About AutoMechs</h2>
        <p>
          AutoMechs connects automobile owners with qualified local engineers across many specialties — from mechanics and panel beaters to upholsterers and vulcanizers. Our goal is to make finding reliable help fast and transparent.
        </p>
        <p>
          This demo uses localStorage for data persistence. In a production application, accounts and messaging would be backed by a secure API and a real database.
        </p>

        <h3>Meet the team</h3>
        <div className="team-grid">
          {TEAM.map((m) => (
            <div className="team-card" key={m.name}>
              <img src={m.img} alt={m.name} className="team-avatar" />
              <div className="team-meta">
                <strong>{m.name}</strong>
                <div className="muted">{m.role}</div>
                <p>{m.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="automechs-btn" onClick={() => navigateTo('home')}>Back to homepage</button>
      </div>
    </section>
  );
}
