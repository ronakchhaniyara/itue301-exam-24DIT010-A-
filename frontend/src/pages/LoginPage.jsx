import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { loginUser, registerCustomer } from '../services/api';

function LoginPage() {
  const { token, role, login } = useAuth();
  const navigate = useNavigate();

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

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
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

      setRegSuccess('Registration successful. You can now sign in with your account.');
      setName('');
      setRegEmail('');
      setRegPassword('');
      setPhone('');
    } catch (err) {
      setRegError(err.message || 'Registration failed. Please try again.');
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <h1>SwiftParcel Courier Booking &amp; Tracking</h1>
        <p className="page-subtitle">Sign in to your account or register as a new customer.</p>
      </div>

      <div className="auth-grid">
        <div className="card">
          <h2>Login</h2>
          <form onSubmit={handleLoginSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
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
                placeholder="Enter password"
                required
              />
            </div>

            {loginError && <p className="alert alert-error">{loginError}</p>}

            <button type="submit" className="btn btn-primary" disabled={loginLoading}>
              {loginLoading ? 'Signing in...' : 'Login'}
            </button>
          </form>
        </div>

        <div className="card">
          <h2>Customer Registration</h2>
          <form onSubmit={handleRegisterSubmit} className="form-stack">
            <div className="form-group">
              <label htmlFor="reg-name">Full Name</label>
              <input
                id="reg-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-email">Email</label>
              <input
                id="reg-email"
                type="email"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="john@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="reg-phone">Phone</label>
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
                placeholder="Create a password"
                required
              />
            </div>

            {regError && <p className="alert alert-error">{regError}</p>}
            {regSuccess && <p className="alert alert-success">{regSuccess}</p>}

            <button type="submit" className="btn btn-primary" disabled={regLoading}>
              {regLoading ? 'Registering...' : 'Register'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default LoginPage;
