import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/DestinationDetail.css';

const DestinationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDestination();
  }, [id]);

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

  const handleBookNow = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      navigate(`/booking/${id}`);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (!destination) {
    return <div className="error-message">Destination not found</div>;
  }

  return (
    <div className="destination-detail">
      <div className="detail-hero">
        <img src={destination.thumbnail} alt={destination.name} />
      </div>

      <div className="detail-content">
        <div className="detail-header">
          <h1>{destination.name}</h1>
          <span className="category">{destination.category}</span>
        </div>

        <div className="detail-location">
          📍 {destination.location.city}, {destination.location.country}
        </div>

        <div className="detail-rating">
          <span>⭐ {destination.rating.toFixed(1)} ({destination.reviews} reviews)</span>
        </div>

        <div className="detail-description">
          <h2>About</h2>
          <p>{destination.description}</p>
        </div>

        <div className="detail-amenities">
          <h2>Amenities</h2>
          <ul>
            {destination.amenities && destination.amenities.map((amenity, idx) => (
              <li key={idx}>✓ {amenity}</li>
            ))}
          </ul>
        </div>

        <div className="detail-booking-info">
          <div className="booking-details">
            <p><strong>Duration:</strong> {destination.duration} days</p>
            <p><strong>Max Capacity:</strong> {destination.maxCapacity} guests</p>
            <p><strong>Price per night:</strong> ${destination.price}</p>
          </div>

          <button onClick={handleBookNow} className="book-btn">
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default DestinationDetail;
