const express = require('express');
const userController = require('../controllers/userController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get user profile
router.get('/profile', authMiddleware, userController.getUserProfile);

// Update user profile
router.put('/profile', authMiddleware, userController.updateUserProfile);

// Get user bookings
router.get('/bookings', authMiddleware, userController.getUserBookings);

// Change password
router.post('/change-password', authMiddleware, userController.changePassword);

module.exports = router;
