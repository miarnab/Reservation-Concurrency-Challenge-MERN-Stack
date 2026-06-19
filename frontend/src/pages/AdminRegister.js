import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/AdminAuth.css';

const AdminRegister = ({ onLogin }) => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [step, setStep] = useState('info'); // 'info' or 'confirmation'
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const [adminCreated, setAdminCreated] = useState(false);

  // Redirect if already logged in and is admin
  React.useEffect(() => {
    if (user && user.role === 'admin') {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      setError('First name and last name are required');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/init-admin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccess('✓ Admin account created successfully!');
        setAdminCreated(true);
        setStep('confirmation');
        
        // Auto-login after 2 seconds
        setTimeout(() => {
          onLogin(data.user, data.token);
          navigate('/admin');
        }, 2000);
      } else {
        setError(data.message || 'Failed to create admin account');
      }
    } catch (error) {
      setError('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-auth-container">
      <div className="admin-auth-card">
        <div className="auth-header">
          <h1>⚙️ Create Admin Account</h1>
          <p>Initialize your system administrator account</p>
        </div>

        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        {step === 'info' && (
          <form onSubmit={handleSubmit} className="admin-form">
            <div className="form-info-box">
              <p>📌 <strong>First Admin Setup</strong></p>
              <p>Create the initial administrator account for your reservation system. This account will have full access to manage destinations, bookings, and users.</p>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="e.g., John"
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="e.g., Doe"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a strong password (min 6 characters)"
                required
                disabled={loading}
              />
              <small>Use a combination of letters, numbers, and symbols for security</small>
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirm your password"
                required
                disabled={loading}
              />
            </div>

            <button type="submit" className="btn-submit" disabled={loading || adminCreated}>
              {loading ? 'Creating Admin Account...' : 'Create Admin Account'}
            </button>
          </form>
        )}

        {step === 'confirmation' && adminCreated && (
          <div className="confirmation-box">
            <div className="success-icon">✓</div>
            <h2>Admin Account Created!</h2>
            <p>Welcome to the Reservation System Administration Console.</p>
            <p className="redirect-info">Redirecting to admin dashboard...</p>
            
            <div className="quick-links">
              <p><strong>Quick Access:</strong></p>
              <ul>
                <li>🏠 Dashboard - View system statistics</li>
                <li>🗺️ Destinations - Manage travel destinations</li>
                <li>📅 Bookings - Manage reservations</li>
                <li>👥 Users - Manage system users</li>
              </ul>
            </div>
          </div>
        )}

        {!adminCreated && (
          <div className="auth-footer">
            <p>Already have an admin account?</p>
            <Link to="/admin-login" className="link">
              Login Here
            </Link>
          </div>
        )}

        {!adminCreated && (
          <div className="auth-links">
            <Link to="/login" className="back-link">← Back to User Login</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminRegister;
