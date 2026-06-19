const Booking = require('../models/Booking');
const Destination = require('../models/Destination');
const User = require('../models/User');

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const totalUsers = await User.countDocuments({ role: 'user' });
    const totalDestinations = await Destination.countDocuments();
    
    const completedBookings = await Booking.countDocuments({ status: 'completed' });
    const totalRevenue = await Booking.aggregate([
      { $match: { paymentStatus: 'completed' } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);
    
    const recentBookings = await Booking.find()
      .populate('user', 'firstName lastName email')
      .populate('destination', 'name')
      .sort({ createdAt: -1 })
      .limit(10);
    
    res.json({
      stats: {
        totalBookings,
        totalUsers,
        totalDestinations,
        completedBookings,
        totalRevenue: totalRevenue[0]?.total || 0
      },
      recentBookings
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user' }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'firstName lastName email')
      .populate('destination', 'name price')
      .sort({ createdAt: -1 });
    
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update booking status
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status, updatedAt: Date.now() },
      { new: true }
    );
    
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get booking analytics
exports.getBookingAnalytics = async (req, res) => {
  try {
    const bookingsByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    const bookingsByDestination = await Booking.aggregate([
      { $group: { _id: '$destination', count: { $sum: 1 } } },
      { $lookup: {
          from: 'destinations',
          localField: '_id',
          foreignField: '_id',
          as: 'destination'
        }
      }
    ]);
    
    const monthlyRevenue = await Booking.aggregate([
      { $match: { paymentStatus: 'completed' } },
      { $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$createdAt' } },
          revenue: { $sum: '$totalPrice' }
        }
      },
      { $sort: { _id: 1 } }
    ]);
    
    res.json({
      bookingsByStatus,
      bookingsByDestination,
      monthlyRevenue
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Promote user to admin
exports.promoteUserToAdmin = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findByIdAndUpdate(
      userId,
      { role: 'admin', updatedAt: Date.now() },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'User promoted to admin successfully',
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Demote admin to user
exports.demoteAdminToUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Prevent demoting self
    if (userId === req.user.userId) {
      return res.status(400).json({ message: 'Cannot demote yourself' });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { role: 'user', updatedAt: Date.now() },
      { new: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      message: 'Admin demoted to user successfully',
      user
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Prevent deleting self
    if (userId === req.user.userId) {
      return res.status(400).json({ message: 'Cannot delete yourself' });
    }

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Delete all bookings by this user
    await Booking.deleteMany({ user: userId });

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all admins
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await User.find({ role: 'admin' }).select('-password');
    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Manage destinations (create)
exports.createDestination = async (req, res) => {
  try {
    const {
      name,
      description,
      location,
      images = [],
      thumbnail,
      category,
      price,
      duration,
      amenities = [],
      maxCapacity,
      availability
    } = req.body;

    const destinationImages = Array.isArray(images) ? images : [];

    const destination = new Destination({
      name,
      description,
      location,
      images: destinationImages,
      thumbnail: thumbnail || destinationImages[0] || '',
      category,
      price,
      duration,
      amenities,
      maxCapacity,
      availability,
      createdBy: req.user.userId
    });

    await destination.save();

    res.status(201).json({
      message: 'Destination created successfully',
      destination
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message, error: error.message });
    }

    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update destination
exports.updateDestination = async (req, res) => {
  try {
    const { destinationId } = req.params;
    const updateData = req.body;

    const destination = await Destination.findByIdAndUpdate(
      destinationId,
      { ...updateData, updatedAt: Date.now() },
      { new: true }
    );

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    res.json({
      message: 'Destination updated successfully',
      destination
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete destination
exports.deleteDestination = async (req, res) => {
  try {
    const { destinationId } = req.params;

    const destination = await Destination.findByIdAndDelete(destinationId);

    if (!destination) {
      return res.status(404).json({ message: 'Destination not found' });
    }

    // Delete all bookings for this destination
    await Booking.deleteMany({ destination: destinationId });

    res.json({ message: 'Destination deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Refund booking
exports.refundBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { 
        paymentStatus: 'refunded',
        status: 'cancelled',
        updatedAt: Date.now()
      },
      { new: true }
    ).populate('user').populate('destination');

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({
      message: 'Booking refunded successfully',
      booking
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
