import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/AddDestination.css';

const EditDestination = () => {
  const navigate = useNavigate();
  const { destinationId } = useParams();
  const { token } = useContext(AuthContext);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    location: {
      city: '',
      country: '',
      latitude: '',
      longitude: ''
    },
    thumbnail: '',
    images: '',
    category: 'beach',
    price: '',
    duration: '',
    maxCapacity: '',
    amenities: '',
    availability: true
  });

  const categories = ['beach', 'mountain', 'city', 'cultural', 'adventure', 'wellness', 'luxury'];

  // Fetch destination data on mount
  useEffect(() => {
    fetchDestination();
  }, [destinationId]);

  const fetchDestination = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/destinations/${destinationId}`);
      if (response.ok) {
        const data = await response.json();
        setFormData({
          name: data.name || '',
          description: data.description || '',
          location: {
            city: data.location?.city || '',
            country: data.location?.country || '',
            latitude: data.location?.latitude?.toString() || '',
            longitude: data.location?.longitude?.toString() || ''
          },
          thumbnail: data.thumbnail || '',
          images: (data.images && data.images.join(', ')) || '',
          category: data.category || 'beach',
          price: data.price?.toString() || '',
          duration: data.duration?.toString() || '',
          maxCapacity: data.maxCapacity?.toString() || '',
          amenities: (data.amenities && data.amenities.join(', ')) || '',
          availability: data.availability !== false
        });
      } else {
        setError('Failed to load destination');
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setFetching(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.startsWith('location.')) {
      const locationField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        location: {
          ...prev.location,
          [locationField]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        duration: parseInt(formData.duration),
        maxCapacity: parseInt(formData.maxCapacity),
        location: {
          ...formData.location,
          latitude: formData.location.latitude ? parseFloat(formData.location.latitude) : null,
          longitude: formData.location.longitude ? parseFloat(formData.location.longitude) : null
        },
        thumbnail: formData.thumbnail || '',
        images: formData.images ? formData.images.split(',').map(img => img.trim()) : [],
        amenities: formData.amenities ? formData.amenities.split(',').map(a => a.trim()) : []
      };

      const response = await fetch(`http://localhost:5000/api/admin/destinations/${destinationId}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(submitData)
      });

      if (response.ok) {
        setSuccess('Destination updated successfully!');
        setTimeout(() => {
          navigate('/admin');
        }, 2000);
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update destination');
      }
    } catch (err) {
      setError('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <div className="loading">Loading destination...</div>;
  }

  return (
    <div className="add-destination-container">
      <div className="add-destination-card">
        <h1>Edit Destination</h1>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}

        <form onSubmit={handleSubmit} className="destination-form">
          <div className="form-section">
            <h2>Basic Information</h2>
            
            <div className="form-group">
              <label htmlFor="name">Destination Name *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="e.g., Bali Beach Resort"
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                placeholder="Detailed description of the destination"
                rows="4"
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-section">
            <h2>Location</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="city">City *</label>
                <input
                  type="text"
                  id="city"
                  name="location.city"
                  value={formData.location.city}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Bali"
                />
              </div>

              <div className="form-group">
                <label htmlFor="country">Country *</label>
                <input
                  type="text"
                  id="country"
                  name="location.country"
                  value={formData.location.country}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., Indonesia"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="latitude">Latitude (optional)</label>
                <input
                  type="number"
                  id="latitude"
                  name="location.latitude"
                  value={formData.location.latitude}
                  onChange={handleInputChange}
                  placeholder="e.g., -8.6500"
                  step="0.0001"
                />
              </div>

              <div className="form-group">
                <label htmlFor="longitude">Longitude (optional)</label>
                <input
                  type="number"
                  id="longitude"
                  name="location.longitude"
                  value={formData.location.longitude}
                  onChange={handleInputChange}
                  placeholder="e.g., 115.2167"
                  step="0.0001"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Pricing & Capacity</h2>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Price (per night) *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., 150"
                  step="0.01"
                  min="0"
                />
              </div>

              <div className="form-group">
                <label htmlFor="duration">Duration (days) *</label>
                <input
                  type="number"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., 3"
                  min="1"
                />
              </div>

              <div className="form-group">
                <label htmlFor="maxCapacity">Max Capacity *</label>
                <input
                  type="number"
                  id="maxCapacity"
                  name="maxCapacity"
                  value={formData.maxCapacity}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., 6"
                  min="1"
                />
              </div>
            </div>
          </div>

          <div className="form-section">
            <h2>Images & Media</h2>
            
            <div className="form-group">
              <label htmlFor="thumbnail">Thumbnail URL *</label>
              <input
                type="url"
                id="thumbnail"
                name="thumbnail"
                value={formData.thumbnail}
                onChange={handleInputChange}
                required
                placeholder="https://example.com/image.jpg"
              />
              {formData.thumbnail && (
                <div className="image-preview">
                  <img src={formData.thumbnail} alt="Thumbnail preview" />
                  <p>Thumbnail Preview</p>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="images">Additional Images (comma-separated URLs)</label>
              <textarea
                id="images"
                name="images"
                value={formData.images}
                onChange={handleInputChange}
                placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                rows="3"
              />
            </div>
          </div>

          <div className="form-section">
            <h2>Amenities</h2>
            
            <div className="form-group">
              <label htmlFor="amenities">Amenities (comma-separated)</label>
              <textarea
                id="amenities"
                name="amenities"
                value={formData.amenities}
                onChange={handleInputChange}
                placeholder="WiFi, Swimming Pool, Air Conditioning, Beach Access"
                rows="3"
              />
              <small>Enter each amenity separated by commas</small>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={() => navigate('/admin')}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Updating...' : 'Update Destination'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDestination;
