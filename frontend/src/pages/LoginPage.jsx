import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import SwiftParcelLogo from '../components/SwiftParcelLogo';
import { useAuth } from '../context/AuthContext';
import { loginUser, registerCustomer } from '../services/api';

function LoginPage() {
  const { token, role, login } = useAuth();
  const navigate = useNavigate();

  const [isRegisterMode, setIsRegisterMode] = useState(false);

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [name, setName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  if (token) {
    return <Navigate to={role === 'agent' ? '/agent' : '/my-parcels'} replace />;
  }

  const switchToRegister = () => {
    setLoginError('');
    setRegError('');
    setRegSuccess('');
    setIsRegisterMode(true);
  };

  const switchToLogin = () => {
    setLoginError('');
    setRegError('');
    setIsRegisterMode(false);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    setRegSuccess('');
    setLoginLoading(true);

    try {
      const result = await loginUser({
        email: loginEmail.trim(),
        password: loginPassword,
      });

      login(result.token, result.customer);

      if (result.customer?.role === 'agent') {
        navigate('/agent', { replace: true });
      } else {
        navigate('/my-parcels', { replace: true });
      }
    } catch (err) {
      setLoginError(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');
    setRegLoading(true);

    try {
      await registerCustomer({
        name: name.trim(),
        email: regEmail.trim(),
        password: regPassword,
        phone: phone.trim(),
      });

      setRegSuccess('Account created successfully. Please sign in to continue.');
      setName('');
      setRegEmail('');
      setRegPassword('');
      setPhone('');
      setIsRegisterMode(false);
    } catch (err) {
      setRegError(err.message || 'Registration failed. Please try again.');
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <section className="auth-split">
      <div className="auth-brand-panel">
        <div className="auth-brand-top">
          <SwiftParcelLogo variant="light" size="md" />
          <h1 className="auth-headline">Delivering Possibilities.</h1>
          <p className="auth-lead">
            Book courier shipments in seconds, calculate transparent pricing upfront, and follow every parcel across our hub network.
          </p>
        </div>

        <div className="auth-illustration" aria-hidden="true">
          <svg viewBox="0 0 420 210" fill="none" xmlns="http://www.w3.org/2000/svg" className="courier-svg">
            <path
              d="M32 162C95 162 125 112 200 112C275 112 315 154 388 154"
              stroke="#93C5FD"
              strokeWidth="2.5"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
            <circle cx="42" cy="162" r="7" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="3" />
            <circle cx="200" cy="112" r="7" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="3" />
            <circle cx="378" cy="154" r="7" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="3" />

            <rect x="38" y="88" width="52" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.16" stroke="#BFDBFE" strokeWidth="2" />
            <path d="M38 103H90M64 88V132" stroke="#BFDBFE" strokeWidth="1.8" />

            <rect x="130" y="54" width="106" height="66" rx="8" fill="#FFFFFF" />
            <path d="M236 74H272L292 94V120H236V74Z" fill="#DBEAFE" />
            <path d="M244 82H268L282 96H244V82Z" fill="#1E3A8A" fillOpacity="0.85" />
            <rect x="148" y="70" width="42" height="32" rx="4" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
            <path d="M148 80H190M169 70V102" stroke="#2563EB" strokeWidth="1.8" />
            <path d="M104 72H122M98 86H122" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />

            <circle cx="164" cy="122" r="13" fill="#0F172A" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="164" cy="122" r="4.5" fill="#93C5FD" />
            <circle cx="264" cy="122" r="13" fill="#0F172A" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="264" cy="122" r="4.5" fill="#93C5FD" />

            <rect x="328" y="84" width="48" height="44" rx="6" fill="#FFFFFF" fillOpacity="0.18" stroke="#DBEAFE" strokeWidth="2" />
            <path d="M342 106L349 113L364 98" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        <div className="auth-highlights">
          <div className="auth-highlight-item">
            <span className="highlight-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
            </span>
            <div>
              <strong>Instant Booking</strong>
              <span>Standard &amp; Express dispatch</span>
            </div>
          </div>

          <div className="auth-highlight-item">
            <span className="highlight-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </span>
            <div>
              <strong>Live Status Tracking</strong>
              <span>Milestone updates at every hub</span>
            </div>
          </div>

          <div className="auth-highlight-item">
            <span className="highlight-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </span>
            <div>
              <strong>Reliable Delivery</strong>
              <span>Operational hub validation</span>
            </div>
          </div>
        </div>
      </div>

      <div className="auth-form-panel">
        <div className="auth-card">
          {!isRegisterMode ? (
            <>
              <div className="auth-card-header">
                <h2>Welcome back</h2>
                <p>Enter your credentials to access your SwiftParcel dashboard.</p>
              </div>

              {regSuccess && <p className="alert alert-success">{regSuccess}</p>}
              {loginError && <p className="alert alert-error">{loginError}</p>}

              <form onSubmit={handleLoginSubmit} className="form-stack">
                <div className="form-group">
                  <label htmlFor="login-email">Email Address</label>
                  <input
                    id="login-email"
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="login-password">Password</label>
                  <input
                    id="login-password"
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter your password"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={loginLoading}>
                  {loginLoading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <p className="auth-switch-text">
                New to SwiftParcel?{' '}
                <button type="button" className="btn-link" onClick={switchToRegister}>
                  Create an account
                </button>
              </p>
            </>
          ) : (
            <>
              <div className="auth-card-header">
                <h2>Create your account</h2>
                <p>Register as a customer to book and track parcel shipments.</p>
              </div>

              {regError && <p className="alert alert-error">{regError}</p>}

              <form onSubmit={handleRegisterSubmit} className="form-stack">
                <div className="form-group">
                  <label htmlFor="reg-name">Full Name</label>
                  <input
                    id="reg-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Aarav Patel"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="reg-email">Email Address</label>
                  <input
                    id="reg-email"
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="aarav@example.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="reg-phone">Phone Number</label>
                  <input
                    id="reg-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="9876543210"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="reg-password">Password</label>
                  <input
                    id="reg-password"
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Create a strong password"
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-block" disabled={regLoading}>
                  {regLoading ? 'Creating account...' : 'Create Account'}
                </button>
              </form>

              <p className="auth-switch-text">
                Already have an account?{' '}
                <button type="button" className="btn-link" onClick={switchToLogin}>
                  Sign in
                </button>
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default LoginPage;
