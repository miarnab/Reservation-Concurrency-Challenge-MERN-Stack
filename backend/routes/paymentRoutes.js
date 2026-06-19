const express = require('express');
const paymentController = require('../controllers/paymentController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Create payment intent
router.post('/create-intent', authMiddleware, paymentController.createPaymentIntent);

// Confirm payment
router.post('/confirm', authMiddleware, paymentController.confirmPayment);

// Get payment history
router.get('/history', authMiddleware, paymentController.getPaymentHistory);

// Refund payment
router.post('/refund', authMiddleware, paymentController.refundPayment);

module.exports = router;
