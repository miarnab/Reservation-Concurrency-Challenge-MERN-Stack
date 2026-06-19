const express = require('express');
const bookingController = require('../controllers/bookingController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Create booking (authenticated users)
router.post('/', authMiddleware, bookingController.createBooking);

// Get user bookings
router.get('/my-bookings', authMiddleware, bookingController.getUserBookings);

// Get single booking
router.get('/:id', authMiddleware, bookingController.getBooking);

// Update booking
router.put('/:id', authMiddleware, bookingController.updateBooking);

// Cancel booking
router.delete('/:id', authMiddleware, bookingController.cancelBooking);

// Get all bookings (admin only)
router.get('/', authMiddleware, adminMiddleware, bookingController.getAllBookings);

module.exports = router;
