import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/DestinationCard.css';

const DestinationCard = ({ destination }) => {
  return (
    <Link to={`/destination/${destination._id}`} className="card-link">
      <div className="destination-card">
        <div className="card-image">
          <img src={destination.thumbnail} alt={destination.name} />
          <span className="category-badge">{destination.category}</span>
        </div>

        <div className="card-content">
          <h3>{destination.name}</h3>
          <p className="location">📍 {destination.location.city}, {destination.location.country}</p>
          
          <div className="card-rating">
            <span>⭐ {destination.rating.toFixed(1)}</span>
            <span>({destination.reviews} reviews)</span>
          </div>

          <div className="card-footer">
            <p className="duration">Duration: {destination.duration} days</p>
            <p className="price">${destination.price}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DestinationCard;
