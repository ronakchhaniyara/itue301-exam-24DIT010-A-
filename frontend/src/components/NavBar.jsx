import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function NavBar() {
  const { token, customer, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/', { replace: true });
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={token ? (role === 'agent' ? '/agent' : '/my-parcels') : '/'} className="navbar-brand">
          SwiftParcel
        </Link>

        <nav className="navbar-links">
          {!token && (
            <Link to="/" className="nav-link">
              Login
            </Link>
          )}

          {token && role !== 'agent' && (
            <>
              <Link to="/book" className="nav-link">
                Book Parcel
              </Link>
              <Link to="/my-parcels" className="nav-link">
                My Parcels
              </Link>
            </>
          )}

          {token && role === 'agent' && (
            <>
              <Link to="/agent" className="nav-link">
                Agent Panel
              </Link>
              <Link to="/my-parcels" className="nav-link">
                My Parcels
              </Link>
            </>
          )}

          {token && (
            <div className="nav-user">
              <span className="nav-user-name">
                {customer?.name} ({role})
              </span>
              <button type="button" className="btn btn-outline-light" onClick={handleLogout}>
                Logout
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}

export default NavBar;
