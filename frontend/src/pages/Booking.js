import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/Booking.css';

const Booking = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { token, user } = useContext(AuthContext);
  
  const [destination, setDestination] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [specialRequests, setSpecialRequests] = useState('');
  const [guestDetails, setGuestDetails] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    fetchDestination();
  }, [id]);

  useEffect(() => {
    calculatePrice();
  }, [startDate, endDate, numberOfGuests, destination]);

  const fetchDestination = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/destinations/${id}`);
      if (response.ok) {
        const data = await response.json();
        setDestination(data);
      } else {
        setError('Destination not found');
      }
    } catch (error) {
      setError('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const calculatePrice = () => {
    if (startDate && endDate && destination) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      if (days > 0) {
        setTotalPrice(destination.price * days * numberOfGuests);
      }
    }
  };

  const handleGuestDetailsChange = (e) => {
    const { name, value } = e.target;
    setGuestDetails(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!startDate || !endDate) {
      setError('Please select dates');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          destinationId: id,
          startDate,
          endDate,
          numberOfGuests,
          guestDetails,
          specialRequests
        })
      });

      if (response.ok) {
        const data = await response.json();
        navigate(`/payment/${data.booking._id}`);
      } else {
        setError('Failed to create booking');
      }
    } catch (error) {
      setError('Error: ' + error.message);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error && !destination) {
    return <div className="error-message">{error}</div>;
  }

  return (
    <div className="booking-page">
      <div className="booking-container">
        <h1>Book: {destination?.name}</h1>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-section">
            <h2>Travel Dates</h2>
            <div className="form-group">
              <label>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Number of Guests</label>
              <input
                type="number"
                value={numberOfGuests}
                onChange={(e) => setNumberOfGuests(Math.min(parseInt(e.target.value), destination?.maxCapacity))}
                min="1"
                max={destination?.maxCapacity}
                required
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Guest Information</h2>
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={guestDetails.firstName}
                  onChange={handleGuestDetailsChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={guestDetails.lastName}
                  onChange={handleGuestDetailsChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={guestDetails.email}
                  onChange={handleGuestDetailsChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={guestDetails.phone}
                  onChange={handleGuestDetailsChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Special Requests</h2>
            <div className="form-group">
              <textarea
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any special requests?"
                rows="4"
              />
            </div>
          </div>

          <div className="booking-summary">
            <h2>Booking Summary</h2>
            <p>Price per night: ${destination?.price}</p>
            <p>Number of guests: {numberOfGuests}</p>
            <p className="total-price">Total: ${totalPrice.toFixed(2)}</p>
          </div>

          <button type="submit" className="submit-btn">
            Continue to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
