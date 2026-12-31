import { useState } from 'react';
import './AuthModal.css';

function Register({ isOpen, onClose, onSwitchToLogin, onRegisterSuccess }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill out all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setError('');
    onRegisterSuccess({ name: name.trim(), email: email.trim() });
    setName('');
    setEmail('');
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="oru-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="oru-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="register-heading"
      >
        <button
          type="button"
          className="oru-modal-close"
          onClick={onClose}
          aria-label="Close registration"
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="auth-header">
          <span className="auth-eyebrow">Join the Kadai</span>
          <h2 id="register-heading">Create Account</h2>
          <p>Fresh first-flush releases and warm daily pours await.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="auth-error">{error}</div>}

          <div className="auth-field">
            <label htmlFor="reg-name">Full Name</label>
            <div className="auth-input-wrap">
              <i className="fa-regular fa-user" />
              <input
                id="reg-name"
                type="text"
                placeholder="Arjun Nair"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="reg-email">Email Address</label>
            <div className="auth-input-wrap">
              <i className="fa-regular fa-envelope" />
              <input
                id="reg-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="reg-password">Password</label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-lock" />
              <input
                id="reg-password"
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="reg-confirm">Confirm Password</label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-shield-halved" />
              <input
                id="reg-confirm"
                type="password"
                placeholder="Repeat password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-cream-pill w-100 mt-2">
            Register
          </button>
        </form>

        <p className="auth-switch mb-0">
          Already have an account?{' '}
          <button type="button" onClick={onSwitchToLogin}>
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}

export default Register;
