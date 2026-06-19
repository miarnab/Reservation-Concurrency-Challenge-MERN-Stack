const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  location: {
    city: String,
    country: String,
    latitude: Number,
    longitude: Number
  },
  images: [String],
  thumbnail: String,
  category: {
    type: String,
    enum: ['beach', 'mountain', 'city', 'cultural', 'adventure', 'wellness', 'luxury'],
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  duration: {
    type: Number,
    required: true,
    description: 'Duration in days'
  },
  maxCapacity: {
    type: Number,
    required: true
  },
  amenities: [String],
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  reviews: {
    type: Number,
    default: 0
  },
  availability: {
    type: Boolean,
    default: true
  },
  availableDates: [{
    startDate: Date,
    endDate: Date,
    bookedSlots: Number,
    totalSlots: Number
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Destination', destinationSchema);
