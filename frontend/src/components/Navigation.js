import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navigation.css';

const Navigation = ({ user, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          ✈️ Tourism Hub
        </Link>

        <div className="nav-menu">
          <Link to="/" className="nav-link">
            Home
          </Link>

          {user ? (
            <>
              <Link to="/my-bookings" className="nav-link">
                My Bookings
              </Link>
              <Link to="/profile" className="nav-link">
                {user.firstName}
              </Link>
              {user.role === 'admin' && (
                <>
                  <Link to="/admin" className="nav-link admin-link">
                    Admin Dashboard
                  </Link>
                  <Link to="/admin/add-destination" className="nav-link admin-link">
                    + Add Destination
                  </Link>
                </>
              )}
              <button onClick={handleLogout} className="nav-link logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/register" className="nav-link register-btn">
                Register
              </Link>
              <div className="nav-divider">•</div>
              <Link to="/admin-login" className="nav-link admin-nav-link">
                🛡️ Admin Login
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
