import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const statsResponse = await fetch('http://localhost:5000/api/admin/stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const destinationsResponse = await fetch('http://localhost:5000/api/destinations', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (statsResponse.ok) {
        const data = await statsResponse.json();
        setStats(data.stats);
        setBookings(data.recentBookings);
      } else {
        setError('Failed to load dashboard data');
      }

      if (destinationsResponse.ok) {
        const destData = await destinationsResponse.json();
        setDestinations(destData);
      }
    } catch (error) {
      setError('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateBookingStatus = async (bookingId, newStatus) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/bookings/${bookingId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        fetchDashboardData();
      }
    } catch (error) {
      setError('Error updating booking: ' + error.message);
    }
  };

  const handleDeleteDestination = async (destinationId) => {
    try {
      const response = await fetch(`http://localhost:5000/api/admin/destinations/${destinationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setDestinations(destinations.filter(d => d._id !== destinationId));
        setDeleteConfirm(null);
      } else {
        setError('Failed to delete destination');
      }
    } catch (error) {
      setError('Error: ' + error.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      {error && <div className="error-message">{error}</div>}

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button
          className={`tab ${activeTab === 'bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('bookings')}
        >
          Bookings
        </button>
        <button
          className={`tab ${activeTab === 'destinations' ? 'active' : ''}`}
          onClick={() => setActiveTab('destinations')}
        >
          Destinations
        </button>
      </div>

      {activeTab === 'overview' && stats && (
        <div className="overview-section">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>Total Bookings</h3>
              <p className="stat-number">{stats.totalBookings}</p>
            </div>

            <div className="stat-card">
              <h3>Total Users</h3>
              <p className="stat-number">{stats.totalUsers}</p>
            </div>

            <div className="stat-card">
              <h3>Total Destinations</h3>
              <p className="stat-number">{stats.totalDestinations}</p>
            </div>

            <div className="stat-card">
              <h3>Completed Bookings</h3>
              <p className="stat-number">{stats.completedBookings}</p>
            </div>

            <div className="stat-card revenue">
              <h3>Total Revenue</h3>
              <p className="stat-number">${stats.totalRevenue?.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div className="bookings-section">
          <h2>Recent Bookings</h2>
          {bookings.length > 0 ? (
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Destination</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Payment Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking._id}>
                    <td>{booking.user.firstName} {booking.user.lastName}</td>
                    <td>{booking.destination.name}</td>
                    <td>${booking.totalPrice}</td>
                    <td>
                      <select
                        value={booking.status}
                        onChange={(e) => handleUpdateBookingStatus(booking._id, e.target.value)}
                        className="status-select"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td>{booking.paymentStatus}</td>
                    <td>
                      <button className="view-btn">View Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No bookings found</p>
          )}
        </div>
      )}

      {activeTab === 'destinations' && (
        <div className="destinations-section">
          <div className="section-header">
            <h2>Manage Destinations</h2>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/admin/add-destination')}
            >
              + Add New Destination
            </button>
          </div>

          {destinations.length > 0 ? (
            <div className="destinations-grid">
              {destinations.map(destination => (
                <div key={destination._id} className="destination-card">
                  <img src={destination.thumbnail} alt={destination.name} className="dest-thumbnail" />
                  
                  <div className="dest-content">
                    <h3>{destination.name}</h3>
                    <p className="dest-location">📍 {destination.location?.city}, {destination.location?.country}</p>
                    <p className="dest-category">
                      <span className="category-badge">{destination.category}</span>
                    </p>
                    
                    <div className="dest-info">
                      <span>${destination.price}/night</span>
                      <span>{destination.duration} days</span>
                      <span>👥 {destination.maxCapacity}</span>
                    </div>

                    <div className="dest-actions">
                      <button 
                        className="btn btn-secondary"
                        onClick={() => navigate(`/admin/edit-destination/${destination._id}`)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-danger"
                        onClick={() => setDeleteConfirm(destination._id)}
                      >
                        Delete
                      </button>
                    </div>

                    {deleteConfirm === destination._id && (
                      <div className="delete-confirm">
                        <p>Are you sure you want to delete this destination?</p>
                        <button 
                          className="btn btn-danger-confirm"
                          onClick={() => handleDeleteDestination(destination._id)}
                        >
                          Yes, Delete
                        </button>
                        <button 
                          className="btn btn-secondary"
                          onClick={() => setDeleteConfirm(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-destinations">No destinations found. <a href="/admin/add-destination">Create one</a></p>
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
