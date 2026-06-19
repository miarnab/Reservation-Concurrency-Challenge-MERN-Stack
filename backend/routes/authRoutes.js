const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Register
router.post('/register', [
  body('firstName', 'First name is required').notEmpty(),
  body('lastName', 'Last name is required').notEmpty(),
  body('email', 'Please enter a valid email').isEmail(),
  body('password', 'Password must be at least 6 characters').isLength({ min: 6 })
], authController.register);

// Login
router.post('/login', [
  body('email', 'Please enter a valid email').isEmail(),
  body('password', 'Password is required').notEmpty()
], authController.login);

// Initialize first admin (only works if no admins exist)
router.post('/init-admin', [
  body('firstName', 'First name is required').notEmpty(),
  body('lastName', 'Last name is required').notEmpty(),
  body('email', 'Please enter a valid email').isEmail(),
  body('password', 'Password must be at least 6 characters').isLength({ min: 6 })
], authController.initializeAdmin);

// Get current user (requires authentication)
router.get('/me', authMiddleware, authController.getCurrentUser);

module.exports = router;
