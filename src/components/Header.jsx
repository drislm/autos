import React from 'react';

export default function Header({ loggedInUser, unreadCount, onSignInClick, onSignUpClick, onSignOut, mobileNavOpen, setMobileNavOpen, onOpenInbox, navigateTo }) {
  return (
    <header className="automechs-header">
      <div className="automechs-logo">AutoMechs</div>
      <button className="hamburger" aria-label="Toggle menu" onClick={() => setMobileNavOpen(v => !v)}>
        <span className={`hamburger-box ${mobileNavOpen ? 'open' : ''}`}>
          <span className="hamburger-inner" />
        </span>
      </button>
      <nav className={`primary-nav ${mobileNavOpen ? 'open' : ''}`}>
        <button className="automechs-btn" onClick={() => navigateTo('about')}>About Us</button>
        <button className="automechs-btn" onClick={() => navigateTo('testimony')}>Testimony</button>
        <button className="automechs-btn" onClick={() => navigateTo('contact')}>Contact Us</button>
        {!loggedInUser && <>
          <button className="automechs-btn" onClick={onSignInClick}>Sign In</button>
          <button className="automechs-btn primary" onClick={onSignUpClick}>Sign Up</button>
        </>}
        {loggedInUser && <>
          {loggedInUser.type === 'engineer' && (
            <button className="automechs-btn" onClick={onOpenInbox} style={{position:'relative'}}>
              Inbox
              {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
            </button>
          )}
          <button className="automechs-btn close" onClick={onSignOut}>Log Out</button>
        </>}
      </nav>
    </header>
  );
}
