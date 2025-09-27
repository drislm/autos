import React from 'react';

export default function Contact({ navigateTo }) {
  return (
    <section className="page contact-page">
      <div className="container">
        <h2>Contact Us</h2>
        <p>Have questions or want to partner with AutoMechs? Reach out to us at:</p>
        <ul>
          <li>Email: support@automechs.example</li>
          <li>Phone: +234 800 000 0000</li>
        </ul>
        <p>Or send a message below (demo-only):</p>
        <form className="automechs-form" onSubmit={(e) => { e.preventDefault(); alert('Message sent (demo)'); }}>
          <input name="name" placeholder="Your name" />
          <input name="email" placeholder="Your email" />
          <textarea name="message" placeholder="Your message" />
          <button className="automechs-btn primary" type="submit">Send</button>
        </form>
        <div style={{marginTop:'1rem'}}>
          <button className="automechs-btn" onClick={() => navigateTo('home')}>Back to homepage</button>
        </div>
      </div>
    </section>
  );
}
