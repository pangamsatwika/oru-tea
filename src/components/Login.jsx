import { useState } from 'react';
import './AuthModal.css';

function Login({ isOpen, onClose, onSwitchToRegister, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email address and password.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const derivedName = email.split('@')[0].replace(/[._-]/g, ' ');
    const formattedName = derivedName.charAt(0).toUpperCase() + derivedName.slice(1);

    setError('');
    onLoginSuccess({ name: formattedName, email: email.trim() });
    setEmail('');
    setPassword('');
  };

  return (
    <div className="oru-modal-backdrop" onClick={onClose} role="presentation">
      <div
        className="oru-modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-heading"
      >
        <button type="button" className="oru-modal-close" onClick={onClose} aria-label="Close login">
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="auth-header">
          <span className="auth-eyebrow">Welcome Back</span>
          <h2 id="login-heading">Sign in to Orū Tea</h2>
          <p>Access saved favorites and quicker tea kadai checkouts.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          {error && <div className="auth-error">{error}</div>}

          <div className="auth-field">
            <label htmlFor="login-email">Email Address</label>
            <div className="auth-input-wrap">
              <i className="fa-regular fa-envelope" />
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <div className="auth-input-wrap">
              <i className="fa-solid fa-lock" />
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-cream-pill w-100 mt-2">
            Login
          </button>
        </form>

        <p className="auth-switch mb-0">
          New to Orū Tea?{' '}
          <button type="button" onClick={onSwitchToRegister}>
            Create an account
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;
