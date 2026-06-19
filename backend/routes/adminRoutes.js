const express = require('express');
const adminController = require('../controllers/adminController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// ===== DASHBOARD & ANALYTICS =====
router.get('/stats', authMiddleware, adminMiddleware, adminController.getDashboardStats);
router.get('/analytics', authMiddleware, adminMiddleware, adminController.getBookingAnalytics);

// ===== USER MANAGEMENT =====
router.get('/users', authMiddleware, adminMiddleware, adminController.getAllUsers);
router.get('/admins', authMiddleware, adminMiddleware, adminController.getAllAdmins);
router.put('/users/:userId/promote', authMiddleware, adminMiddleware, adminController.promoteUserToAdmin);
router.put('/users/:userId/demote', authMiddleware, adminMiddleware, adminController.demoteAdminToUser);
router.delete('/users/:userId', authMiddleware, adminMiddleware, adminController.deleteUser);

// ===== BOOKING MANAGEMENT =====
router.get('/bookings', authMiddleware, adminMiddleware, adminController.getAllBookings);
router.put('/bookings/:id', authMiddleware, adminMiddleware, adminController.updateBookingStatus);
router.put('/bookings/:bookingId/refund', authMiddleware, adminMiddleware, adminController.refundBooking);

// ===== DESTINATION MANAGEMENT =====
router.post('/destinations', authMiddleware, adminMiddleware, adminController.createDestination);
router.put('/destinations/:destinationId', authMiddleware, adminMiddleware, adminController.updateDestination);
router.delete('/destinations/:destinationId', authMiddleware, adminMiddleware, adminController.deleteDestination);

module.exports = router;
