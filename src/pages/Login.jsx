import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to={user.role === 'dean' ? '/dean' : '/faculty'} replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const loggedInUser = await login(email, password);
      navigate(loggedInUser.role === 'dean' ? '/dean' : '/faculty', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemo = (demoEmail) => {
    setEmail(demoEmail);
    setPassword('password123');
    setError('');
  };

  return (
    <div className="split-login-page">
      <div className="split-login-container">
        {/* Left Column: Form */}
        <div className="split-login-left">
          <div className="brand-pill">SilidCheck</div>

          <div className="split-login-form-box">
            <h1>Sign in to SilidCheck</h1>
            <p className="split-login-subtitle">
              Faculty room check &amp; attendance monitoring portal
            </p>

            {error && <div className="alert-error">{error}</div>}

            <form onSubmit={handleSubmit} className="split-form">
              <div className="pill-field">
                <label htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dean@lcc.edu.ph"
                />
              </div>

              <div className="pill-field">
                <label htmlFor="password">Password</label>
                <div className="pill-password-wrap">
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                  />
                  <button
                    type="button"
                    className="eye-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                        <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                        <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              <button type="submit" className="btn-yellow-pill" disabled={submitting}>
                {submitting ? 'Signing in...' : 'Submit'}
              </button>
            </form>

            {/* Quick Demo Account Pills (Password: password123) */}
            <div className="demo-pill-row">
              <button
                type="button"
                className="btn-outline-pill"
                onClick={() => fillDemo('dean@lcc.edu.ph')}
              >
                Dean (Maria)
              </button>
              <button
                type="button"
                className="btn-outline-pill"
                onClick={() => fillDemo('juan@lcc.edu.ph')}
              >
                Faculty (Juan)
              </button>
              <button
                type="button"
                className="btn-outline-pill"
                onClick={() => fillDemo('ana@lcc.edu.ph')}
              >
                Faculty (Ana)
              </button>
              <button
                type="button"
                className="btn-outline-pill"
                onClick={() => fillDemo('pedro@lcc.edu.ph')}
              >
                Faculty (Pedro)
              </button>
            </div>
          </div>

          <div className="split-login-footer">
            <span>IT 304 • SilidCheck System</span>
            <span>Demo password: password123</span>
          </div>
        </div>

        {/* Right Column: Visual Showcase with Floating Cards */}
        <div className="split-login-right">
          <div className="showcase-card">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
              alt="Faculty team collaborating"
              className="showcase-bg-img"
            />
            <div className="showcase-overlay" />

            {/* Top Floating Yellow Task Pill */}
            <div className="float-yellow-card">
              <div className="float-card-header">
                <strong>Room Check Round • Room 201</strong>
                <span className="float-dot" />
              </div>
              <div className="float-card-time">08:00 AM - 10:00 AM</div>
            </div>

            {/* Middle-Right Floating Faculty Avatars */}
            <div className="float-avatar-cluster">
              <div className="avatar-bubble av-1">MS</div>
              <div className="avatar-bubble av-2">JD</div>
              <div className="avatar-bubble av-3">AR</div>
            </div>

            {/* Bottom Translucent Schedule Strip */}
            <div className="float-glass-calendar">
              <div className="glass-cal-title">Weekly Monitoring</div>
              <div className="glass-cal-days">
                <span>Mon<br /><strong>16</strong></span>
                <span className="active-day">Tue<br /><strong>17</strong></span>
                <span>Wed<br /><strong>18</strong></span>
                <span>Thu<br /><strong>19</strong></span>
                <span>Fri<br /><strong>20</strong></span>
              </div>
              <div className="glass-meeting-bar">
                <div>
                  <strong>IT 301 Web Systems</strong>
                  <small>BSIT-3B • Room 201 Verified</small>
                </div>
                <span className="badge-pill-live">Live</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}