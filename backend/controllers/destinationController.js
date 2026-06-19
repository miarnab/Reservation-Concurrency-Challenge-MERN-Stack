const Destination = require('../models/Destination');

// Get all destinations
exports.getAllDestinations = async (req, res) => {
  try {
    const { category, search, sortBy } = req.query;
    
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { 'location.city': { $regex: search, $options: 'i' } }
      ];
    }
    
    let destinations = await Destination.find(query);
    
    if (sortBy === 'price-low') {
      destinations.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      destinations.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      destinations.sort((a, b) => b.rating - a.rating);
    }
    
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single destination
exports.getDestination = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id);
    
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    
    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Create destination (admin only)
exports.createDestination = async (req, res) => {
  try {
    const { name, description, location, images, category, price, duration, maxCapacity, amenities } = req.body;
    
    const destination = new Destination({
      name,
      description,
      location,
      images,
      thumbnail: images[0] || '',
      category,
      price,
      duration,
      maxCapacity,
      amenities
    });
    
    await destination.save();
    res.status(201).json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update destination (admin only)
exports.updateDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    
    res.json(destination);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete destination (admin only)
exports.deleteDestination = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndDelete(req.params.id);
    
    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }
    
    res.json({ message: 'Destination deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get destinations by category
exports.getByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const destinations = await Destination.find({ category });
    res.json(destinations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
