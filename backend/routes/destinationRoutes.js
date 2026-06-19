const express = require('express');
const destinationController = require('../controllers/destinationController');
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

// Get all destinations (public)
router.get('/', destinationController.getAllDestinations);

// Get single destination (public)
router.get('/:id', destinationController.getDestination);

// Get by category (public)
router.get('/category/:category', destinationController.getByCategory);

// Create destination (admin only)
router.post('/', authMiddleware, adminMiddleware, destinationController.createDestination);

// Update destination (admin only)
router.put('/:id', authMiddleware, adminMiddleware, destinationController.updateDestination);

// Delete destination (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, destinationController.deleteDestination);

module.exports = router;
