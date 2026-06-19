import React, { useState, useEffect } from 'react';
import DestinationCard from '../components/DestinationCard';
import SearchBar from '../components/SearchBar';
import '../styles/Home.css';

const Home = () => {
  const [destinations, setDestinations] = useState([]);
  const [filteredDestinations, setFilteredDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDestinations();
  }, []);

  const fetchDestinations = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/destinations');
      if (response.ok) {
        const data = await response.json();
        setDestinations(data);
        setFilteredDestinations(data);
      } else {
        setError('Failed to load destinations');
      }
    } catch (error) {
      setError('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (search, category) => {
    let filtered = destinations;

    if (search) {
      filtered = filtered.filter(d =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.location.city.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      filtered = filtered.filter(d => d.category === category);
    }

    setFilteredDestinations(filtered);
  };

  if (loading) {
    return <div className="loading">Loading destinations...</div>;
  }

  return (
    <div className="home">
      <div className="hero-section">
        <h1>Explore Amazing Destinations</h1>
        <p>Find and book your dream vacation</p>
      </div>

      <SearchBar onSearch={handleSearch} onCategoryChange={(cat) => handleSearch('', cat)} />

      {error && <div className="error-message">{error}</div>}

      <div className="destinations-grid">
        {filteredDestinations.length > 0 ? (
          filteredDestinations.map(destination => (
            <DestinationCard key={destination._id} destination={destination} />
          ))
        ) : (
          <p className="no-results">No destinations found. Try a different search.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
