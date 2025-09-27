
import { useState } from 'react';
// replaced image assets with react-icons for clearer, consistent icons
import { FaCarBattery, FaPaintRoller, FaSnowflake, FaHammer, FaPlug, FaCouch, FaWrench, FaCog, FaCar } from 'react-icons/fa';
// Helper functions for localStorage
const getAllUsers = () => {
  const data = localStorage.getItem('automechs_users');
  return data ? JSON.parse(data) : [];
};
const saveUser = (user) => {
  const users = getAllUsers();
  users.push(user);
  localStorage.setItem('automechs_users', JSON.stringify(users));
};
const findUser = (username, password) => {
  const users = getAllUsers();
  return users.find(u => u.username === username && u.password === password);
};
// Messaging helpers (localStorage-backed)
const getAllMessages = () => {
  const data = localStorage.getItem('automechs_messages');
  return data ? JSON.parse(data) : [];
};
const saveMessage = (msg) => {
  const messages = getAllMessages();
  messages.push(msg);
  localStorage.setItem('automechs_messages', JSON.stringify(messages));
};
const updateMessages = (messages) => {
  localStorage.setItem('automechs_messages', JSON.stringify(messages));
};
const markMessageRead = (id, read = true) => {
  const msgs = getAllMessages().map(m => m.id === id ? { ...m, read } : m);
  updateMessages(msgs);
};
const deleteMessage = (id) => {
  const msgs = getAllMessages().filter(m => m.id !== id);
  updateMessages(msgs);
};
const getMessagesFor = (username) => {
  return getAllMessages().filter(m => m.toUsername === username || m.fromUsername === username);
};
const getUnreadCountFor = (toUsername) => {
  return getAllMessages().filter(m => m.toUsername === toUsername && !m.read).length;
};
import './App.css';
import brakeMasterImg from './assets/icons/brake_master.png';
import carSprayerImg from './assets/icons/car_sprayer.jpg';
import hvacImg from './assets/icons/hvac.png';
import panelBeaterImg from './assets/icons/panel_beater.png';
import rewireImg from './assets/icons/rewire.jpeg';
import upholsteryImg from './assets/icons/upholstery.png';
import mechanicImg from './assets/icons/mechanic.jpeg';
import gearMasterImg from './assets/icons/gear_master.png';
import vulcanizerImg from './assets/icons/vulcanizer.jpg';
import heroMechanic from './assets/icons/hero_mechanic.png';
import Header from './components/Header';
import About from './components/About';
import Contact from './components/Contact';
import Testimony from './components/Testimony';

const ENGINEER_ROLES = [
  'Brake master',
  'Car sprayer',
  'HVAC',
  'Panel beater',
  'Rewire',
  'Upholstery',
  'Mechanic',
  'Gear master',
  'Vulcanizer',
];

// map roles to react-icon components (rendered as JSX elements)
// ROLE_ICONS values can be either a React component (icon) or a string URL to an image
const ROLE_ICONS = {
  'Brake master': brakeMasterImg,
  'Car sprayer': carSprayerImg,
  'HVAC': hvacImg,
  'Panel beater': panelBeaterImg,
  'Rewire': rewireImg,
  'Upholstery': upholsteryImg,
  'Mechanic': mechanicImg,
  'Gear master': gearMasterImg,
  'Vulcanizer': vulcanizerImg,
};

// Seed demo users (2 engineers per role + 1 demo user) if no users exist yet
function seedSampleUsers() {
  try {
    if (typeof window === 'undefined') return;
    const existing = getAllUsers();
    if (existing && existing.length > 0) return; // don't overwrite existing data

    const users = [];
    ENGINEER_ROLES.forEach(role => {
      const base = role.toLowerCase().replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '');
      for (let i = 1; i <= 2; i++) {
        const username = `${base}_${i}`;
        users.push({
          type: 'engineer',
          name: `${role} Pro ${i}`,
          username,
          password: 'password123',
          email: `${username}@example.com`,
          phone: '+234800000000',
          role,
          business: `${role} Services Ltd`,
          location: 'Lagos',
        });
      }
    });

    // add a demo user
    users.push({
      type: 'user',
      name: 'Demo User',
      username: 'demo_user',
      password: 'password123',
      email: 'demo@example.com',
      phone: '+234800111111',
      location: 'Lagos',
    });

    localStorage.setItem('automechs_users', JSON.stringify(users));
    // also ensure messages store is present
    if (!localStorage.getItem('automechs_messages')) localStorage.setItem('automechs_messages', JSON.stringify([]));
  } catch (e) {
    // ignore errors (e.g., localStorage not available in some environments)
    // console.warn('seedSampleUsers skipped', e);
  }
}

seedSampleUsers();


function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activePage, setActivePage] = useState('home'); // 'home' | 'about' | 'contact' | 'testimony'
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [signUpType, setSignUpType] = useState(null); // 'engineer' or 'user'

  // Form state (for demonstration, not submitting anywhere)
  const [engineerForm, setEngineerForm] = useState({
    name: '',
    username: '',
    password: '',
    email: '',
    phone: '',
    role: '',
    business: '',
    location: '',
  });
  const [userForm, setUserForm] = useState({
    name: '',
    username: '',
    password: '',
    email: '',
    phone: '',
    location: '',
  });


  const handleEngineerChange = (e) => {
    setEngineerForm({ ...engineerForm, [e.target.name]: e.target.value });
  };
  const handleUserChange = (e) => {
    setUserForm({ ...userForm, [e.target.name]: e.target.value });
  };

  // Sign up submit handlers
  const handleEngineerSignUp = (e) => {
    e.preventDefault();
    saveUser({ ...engineerForm, type: 'engineer' });
    alert('Engineer account created! You can now sign in.');
    setEngineerForm({ name: '', username: '', password: '', email: '', phone: '', role: '', business: '', location: '' });
    closeModal();
  };
  const handleUserSignUp = (e) => {
    e.preventDefault();
    saveUser({ ...userForm, type: 'user' });
    alert('User account created! You can now sign in.');
    setUserForm({ name: '', username: '', password: '', email: '', phone: '', location: '' });
    closeModal();
  };

  // Sign in state and logic
  const [signInForm, setSignInForm] = useState({ username: '', password: '' });
  const [signInError, setSignInError] = useState('');
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleSignInChange = (e) => {
    setSignInForm({ ...signInForm, [e.target.name]: e.target.value });
  };
  const handleSignIn = (e) => {
    e.preventDefault();
    const user = findUser(signInForm.username, signInForm.password);
    if (user) {
      setLoggedInUser(user);
      setShowSignInModal(false);
      setSignInForm({ username: '', password: '' });
      setSignInError('');
    } else {
      setSignInError('Invalid username or password');
    }
  };

  const closeModal = () => {
    setShowSignUpModal(false);
    setSignUpType(null);
    setSignInError('');
  };

  const navigateTo = (page) => {
    setActivePage(page);
    setMobileNavOpen(false);
  };

  // If logged in, show profile/dashboard
  if (loggedInUser) {
    const unreadCount = getAllMessages().filter(m => m.toUsername === loggedInUser.username && !m.read).length;
    return (
      <div className="automechs-root">
        <Header
          loggedInUser={loggedInUser}
          unreadCount={unreadCount}
          onSignInClick={() => setShowSignInModal(true)}
          onSignUpClick={() => setShowSignUpModal(true)}
          onSignOut={() => setLoggedInUser(null)}
          mobileNavOpen={mobileNavOpen}
          setMobileNavOpen={setMobileNavOpen}
          onOpenInbox={() => window.dispatchEvent(new CustomEvent('open-inbox'))}
          navigateTo={navigateTo}
        />
        <section className="automechs-hero">
          <h1>Welcome, {loggedInUser.name}!</h1>
          <p>You are logged in as <b>{loggedInUser.type === 'engineer' ? 'Automobile Engineer' : 'Automobile User'}</b>.</p>
        </section>
        <section className="automechs-profile">
          <h2>Profile Details</h2>
          <div className="profile-details">
            <div><b>Full Name:</b> {loggedInUser.name}</div>
            <div><b>Username:</b> {loggedInUser.username}</div>
            <div><b>Email:</b> {loggedInUser.email}</div>
            <div><b>Phone:</b> {loggedInUser.phone}</div>
            <div><b>Location:</b> {loggedInUser.location}</div>
            {loggedInUser.type === 'engineer' && <>
              <div><b>Business:</b> {loggedInUser.business}</div>
              <div><b>Role:</b> {loggedInUser.role}</div>
            </>}
          </div>

          {/* If engineer show inbox */}
          {loggedInUser.type === 'engineer' && (
            <div className="inbox">
              <h3>Inbox</h3>
              <MessagesList username={loggedInUser.username} />
              <InboxModal username={loggedInUser.username} />
            </div>
          )}
          {/* If user show quick actions */}
          {loggedInUser.type === 'user' && (
            <div className="user-actions">
              <h3>Which service do you need today?</h3>
              <p>Select a service below and we'll show available local engineers you can contact.</p>
              <UserHome loggedInUser={loggedInUser} />
            </div>
          )}
        </section>
      </div>
    );
  }

  // Otherwise, show homepage
  return (
    <div className="automechs-root">
      <Header
        loggedInUser={loggedInUser}
        unreadCount={getUnreadCountFor(loggedInUser ? loggedInUser.username : '')}
        onSignInClick={() => setShowSignInModal(true)}
        onSignUpClick={() => setShowSignUpModal(true)}
        onSignOut={() => setLoggedInUser(null)}
        mobileNavOpen={mobileNavOpen}
        setMobileNavOpen={setMobileNavOpen}
        onOpenInbox={() => window.dispatchEvent(new CustomEvent('open-inbox'))}
        navigateTo={navigateTo}
      />

      {/* Simple page routing */}
      {activePage === 'home' && (
        <>
          <section className="automechs-hero">
            <div className="hero-inner">
              <div className="hero-left">
                <h1>Find Qualified Automobile Engineers Near You</h1>
                <p>AutoMechs is a platform where all AutoMobile Engineers for several works can be found at every location in Nigeria. Its purpose is to releive stress and connect with highly qualified personnels at several fields of work.</p>
              </div>
              <div className="hero-right">
                <img src={heroMechanic} alt="mechanic hero" className="hero-image" />
              </div>
            </div>
          </section>

          {/* Engineer Roles Grid */}
          <section className="automechs-engineers">
            <h2>Our Automobile Engineer Roles</h2>
            <div className="engineer-grid">
              {ENGINEER_ROLES.map((role) => (
                <div className="engineer-card" key={role}>
                  <div className="engineer-icon" aria-label={role}>
                    {(() => {
                      const IconOrUrl = ROLE_ICONS[role];
                      if (!IconOrUrl) return null;
                      if (typeof IconOrUrl === 'string') {
                        return <img src={IconOrUrl} alt={role} className="icon-img" />;
                      }
                      const Icon = IconOrUrl;
                      return <Icon className="icon" />;
                    })()}
                  </div>
                  <div className="engineer-role">{role}</div>
                  {/* find a sample engineer for this role to message */}
                  <MessageButtonForRole role={role} loggedInUser={loggedInUser} />
                </div>
              ))}
            </div>
          </section>
        </>
      )}

  {activePage === 'about' && <About navigateTo={navigateTo} />}
  {activePage === 'contact' && <Contact navigateTo={navigateTo} />}
  {activePage === 'testimony' && <Testimony navigateTo={navigateTo} />}

      {/* Engineer Roles Grid */}
      <section className="automechs-engineers">
        <h2>Our Automobile Engineer Roles</h2>
        <div className="engineer-grid">
          {ENGINEER_ROLES.map((role) => (
            <div className="engineer-card" key={role}>
              <div className="engineer-icon" aria-label={role}>
                {(() => {
                  const IconOrUrl = ROLE_ICONS[role];
                  if (!IconOrUrl) return null;
                  if (typeof IconOrUrl === 'string') {
                    return <img src={IconOrUrl} alt={role} className="icon-img" />;
                  }
                  const Icon = IconOrUrl;
                  return <Icon className="icon" />;
                })()}
              </div>
              <div className="engineer-role">{role}</div>
              {/* find a sample engineer for this role to message */}
              <MessageButtonForRole role={role} loggedInUser={loggedInUser} />
            </div>
          ))}
        </div>
      </section>

      {/* Registered Accounts List */}
      <section className="automechs-accounts">
        <h2>Registered Accounts</h2>
        <AccountsList />
      </section>

      {/* Sign Up Modal Logic */}
      {showSignUpModal && !signUpType && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Sign Up As</h3>
            <button className="automechs-btn" style={{marginBottom: '1rem'}} onClick={() => setSignUpType('engineer')}>Automobile Engineer</button>
            <button className="automechs-btn" onClick={() => setSignUpType('user')}>Automobile User</button>
            <button className="automechs-btn close" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}

      {/* Engineer Sign Up Form */}
      {showSignUpModal && signUpType === 'engineer' && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Engineer Sign Up</h3>
            <form className="automechs-form" onSubmit={handleEngineerSignUp} autoComplete="off">
              <input name="name" type="text" placeholder="Full Name" value={engineerForm.name} onChange={handleEngineerChange} required />
              <input name="username" type="text" placeholder="Username" value={engineerForm.username} onChange={handleEngineerChange} required />
              <input name="password" type="password" placeholder="Password" value={engineerForm.password} onChange={handleEngineerChange} required />
              <input name="email" type="email" placeholder="Email" value={engineerForm.email} onChange={handleEngineerChange} required />
              <input name="phone" type="tel" placeholder="Phone Number" value={engineerForm.phone} onChange={handleEngineerChange} required />
              <input name="business" type="text" placeholder="Business Name" value={engineerForm.business} onChange={handleEngineerChange} required />
              <input name="location" type="text" placeholder="Location" value={engineerForm.location} onChange={handleEngineerChange} required />
              <select name="role" value={engineerForm.role} onChange={handleEngineerChange} required>
                <option value="">Select Role</option>
                {ENGINEER_ROLES.map((role) => (
                  <option value={role} key={role}>{role}</option>
                ))}
              </select>
              <button className="automechs-btn primary" type="submit" style={{marginTop: '1rem'}}>Sign Up</button>
            </form>
            <button className="automechs-btn close" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}

      {/* User Sign Up Form */}
      {showSignUpModal && signUpType === 'user' && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>User Sign Up</h3>
            <form className="automechs-form" onSubmit={handleUserSignUp} autoComplete="off">
              <input name="name" type="text" placeholder="Full Name" value={userForm.name} onChange={handleUserChange} required />
              <input name="username" type="text" placeholder="Username" value={userForm.username} onChange={handleUserChange} required />
              <input name="password" type="password" placeholder="Password" value={userForm.password} onChange={handleUserChange} required />
              <input name="email" type="email" placeholder="Email" value={userForm.email} onChange={handleUserChange} required />
              <input name="phone" type="tel" placeholder="Phone Number" value={userForm.phone} onChange={handleUserChange} required />
              <input name="location" type="text" placeholder="Location" value={userForm.location} onChange={handleUserChange} required />
              <button className="automechs-btn primary" type="submit" style={{marginTop: '1rem'}}>Sign Up</button>
            </form>
            <button className="automechs-btn close" onClick={closeModal}>Close</button>
          </div>
        </div>
      )}

      {/* Sign In Modal */}
      {showSignInModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Sign In</h3>
            <form className="automechs-form" onSubmit={handleSignIn} autoComplete="off">
              <input name="username" type="text" placeholder="Username" value={signInForm.username} onChange={handleSignInChange} required />
              <input name="password" type="password" placeholder="Password" value={signInForm.password} onChange={handleSignInChange} required />
              <button className="automechs-btn primary" type="submit">Sign In</button>
            </form>
            {signInError && <div style={{color:'#b23b3b', marginTop:'0.5rem'}}>{signInError}</div>}
            <button className="automechs-btn close" onClick={() => setShowSignInModal(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

// AccountsList component (reads localStorage and displays accounts)
function AccountsList() {
  const [accounts, setAccounts] = useState(getAllUsers());
  const [showPasswords, setShowPasswords] = useState(false);

  // Refresh when localStorage changes (other tabs) or when accounts are updated
  window.addEventListener('storage', () => setAccounts(getAllUsers()));

  const refresh = () => setAccounts(getAllUsers());

  if (!accounts.length) {
    return (
      <div className="accounts-empty">No registered accounts yet.</div>
    );
  }

  return (
    <div className="accounts-list">
      <div className="accounts-controls">
        <label>
          <input type="checkbox" checked={showPasswords} onChange={(e) => setShowPasswords(e.target.checked)} /> Show passwords
        </label>
        <div style={{display:'flex', gap:'0.5rem', alignItems:'center', marginLeft:'1rem'}}>
          <button className="automechs-btn" onClick={refresh}>Refresh</button>
          <button className="automechs-btn close" onClick={() => {
            const ok = window.confirm('Delete ALL registered accounts? This cannot be undone.');
            if (!ok) return;
            localStorage.removeItem('automechs_users');
            setAccounts([]);
          }}>Delete all users</button>
        </div>
      </div>
      <div className="accounts-grid">
        {accounts.map((a, idx) => (
          <div className="account-card" key={idx}>
            <div><b>Type:</b> {a.type}</div>
            <div><b>Name:</b> {a.name}</div>
            <div><b>Username:</b> {a.username}</div>
            <div><b>Password:</b> {showPasswords ? a.password : '••••••••'}</div>
            <div><b>Email:</b> {a.email}</div>
            <div><b>Location:</b> {a.location}</div>
            {a.type === 'engineer' && <div><b>Role:</b> {a.role}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// MessagesList component: shows messages for a given username (inbox)
function MessagesList({ username }) {
  const [messages, setMessages] = useState(getMessagesFor(username));

  // Listen for storage changes
  window.addEventListener('storage', () => setMessages(getMessagesFor(username)));

  if (!messages.length) return <div>No messages yet.</div>;

  return (
    <div className="messages-list">
      {messages.map((m, i) => (
        <div className="message-item" key={i}>
          <div className="message-meta"><b>From:</b> {m.fromUsername} <span className="message-time">{new Date(m.timestamp).toLocaleString()}</span></div>
          <div className="message-text">{m.text}</div>
        </div>
      ))}
    </div>
  );
}

// MessageModal: simple modal to send a message to a toUsername
function MessageModal({ toUsername, onClose, fromUsername }) {
  const [text, setText] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const msg = { id: Date.now(), fromUsername: fromUsername || 'anonymous', toUsername, text, timestamp: Date.now() };
    saveMessage(msg);
    // trigger storage event fallback
    window.dispatchEvent(new Event('storage'));
    alert('Message sent');
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Message {toUsername}</h3>
        <form onSubmit={send} className="automechs-form">
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Write your message..." rows={4} />
          <button className="automechs-btn primary" type="submit">Send</button>
        </form>
        <button className="automechs-btn close" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// MessageButtonForRole: finds a sample engineer with that role and provides a message button
function MessageButtonForRole({ role, loggedInUser }) {
  const users = getAllUsers();
  const engineer = users.find(u => u.type === 'engineer' && u.role === role);
  const [composerOpen, setComposerOpen] = useState(false);
  const [text, setText] = useState('');

  if (!engineer) return <div style={{marginTop:'0.5rem', color:'#98a0a6'}}>No registered engineer</div>;

  const unread = getUnreadCountFor(engineer.username);

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const msg = { id: Date.now(), fromUsername: loggedInUser ? loggedInUser.username : 'anonymous', toUsername: engineer.username, text, timestamp: Date.now(), read: false };
    saveMessage(msg);
    setText('');
    setComposerOpen(false);
    // notify UI
    window.dispatchEvent(new Event('storage'));
    alert('Message sent');
  };

  return (
    <div style={{marginTop:'0.6rem'}}>
      <div style={{display:'flex', gap:'0.5rem', alignItems:'center'}}>
        <button className="automechs-btn" onClick={() => setComposerOpen(o => !o)}>Message {engineer.username}</button>
        {unread > 0 && <span className="badge">{unread}</span>}
      </div>
      {composerOpen && (
        <form onSubmit={send} style={{marginTop:'0.6rem'}} className="automechs-form">
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={`Message ${engineer.username}...`} rows={3} />
          <div style={{display:'flex', gap:'0.5rem', marginTop:'0.5rem'}}>
            <button className="automechs-btn primary" type="submit">Send</button>
            <button type="button" className="automechs-btn" onClick={() => setComposerOpen(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}

// InboxModal: opens when engineer clicks Inbox; allows mark read/unread and delete
function InboxModal({ username }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(getAllMessages().filter(m => m.toUsername === username));

  const refresh = () => setMessages(getAllMessages().filter(m => m.toUsername === username));

  window.addEventListener('open-inbox', () => setOpen(true));
  window.addEventListener('storage', refresh);

  const handleMark = (id, val) => {
    markMessageRead(id, val);
    refresh();
  };
  const handleDelete = (id) => {
    if (!confirm('Delete this message?')) return;
    deleteMessage(id);
    refresh();
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Inbox</h3>
        {messages.length === 0 ? <div>No messages.</div> : (
          <div className="messages-list">
            {messages.map(m => (
              <div className="message-item" key={m.id} style={{opacity: m.read ? 0.7 : 1}}>
                <div className="message-meta"><b>From:</b> {m.fromUsername} <span className="message-time">{new Date(m.timestamp).toLocaleString()}</span></div>
                <div className="message-text">{m.text}</div>
                <div style={{marginTop:'0.5rem', display:'flex', gap:'0.5rem'}}>
                  <button className="automechs-btn" onClick={() => handleMark(m.id, !m.read)}>{m.read ? 'Mark Unread' : 'Mark Read'}</button>
                  <button className="automechs-btn close" onClick={() => handleDelete(m.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <button className="automechs-btn" onClick={() => setOpen(false)}>Close</button>
      </div>
    </div>
  );
}

// Helper: get engineers by role
const getEngineersByRole = (role) => getAllUsers().filter(u => u.type === 'engineer' && u.role === role);

// UserHome: shows services grid and opens modal with engineers for a chosen role
function UserHome({ loggedInUser }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const openRole = (role) => {
    setSelectedRole(role);
    setModalOpen(true);
  };

  return (
    <div>
      <div className="services-grid">
        {ENGINEER_ROLES.map(role => (
          <div className="service-card" key={role} onClick={() => openRole(role)}>
            <div className="service-icon">{(() => {
              const IconOrUrl = ROLE_ICONS[role];
              if (!IconOrUrl) return null;
              if (typeof IconOrUrl === 'string') return <img src={IconOrUrl} alt={role} className="icon-img" />;
              const Icon = IconOrUrl;
              return <Icon className="icon" />;
            })()}</div>
            <div className="service-name">{role}</div>
            <div className="service-count">{getEngineersByRole(role).length} available</div>
          </div>
        ))}
      </div>
      {modalOpen && <RoleEngineersModal role={selectedRole} onClose={() => setModalOpen(false)} loggedInUser={loggedInUser} />}
    </div>
  );
}

// RoleEngineersModal: lists engineers for a role with direct message buttons
function RoleEngineersModal({ role, onClose, loggedInUser }) {
  const engineers = getEngineersByRole(role);

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{role} - Available Engineers</h3>
        {engineers.length === 0 ? <div>No engineers registered for this role.</div> : (
          <div className="engineers-list">
            {engineers.map(e => (
              <div className="engineer-list-item" key={e.username}>
                <div><b>{e.name}</b> ({e.username})</div>
                <div>{e.business} — {e.location}</div>
                <div style={{marginTop:'0.5rem'}}>
                  <InlineComposer toUsername={e.username} fromUsername={loggedInUser.username} />
                </div>
              </div>
            ))}
          </div>
        )}
        <button className="automechs-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

// InlineComposer: small inline form to send a message without opening a modal
function InlineComposer({ toUsername, fromUsername }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');

  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const msg = { id: Date.now(), fromUsername: fromUsername || 'anonymous', toUsername, text, timestamp: Date.now(), read: false };
    saveMessage(msg);
    window.dispatchEvent(new Event('storage'));
    setText('');
    setOpen(false);
    alert('Message sent');
  };

  return (
    <div>
      {!open && <button className="automechs-btn" onClick={() => setOpen(true)}>Message</button>}
      {open && (
        <form onSubmit={send} className="automechs-form">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} placeholder={`Message ${toUsername}...`} />
          <div style={{display:'flex', gap:'0.5rem', marginTop:'0.5rem'}}>
            <button className="automechs-btn primary" type="submit">Send</button>
            <button type="button" className="automechs-btn" onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}
