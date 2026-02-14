const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const authMiddleware = require('../middleware/auth');

// Get cart (protected)
router.get('/', authMiddleware, cartController.getCart);

// Add to cart (protected)
router.post('/add', authMiddleware, cartController.addToCart);

// Remove from cart (protected)
router.post('/remove', authMiddleware, cartController.removeFromCart);

// Update cart item (protected)
router.put('/update', authMiddleware, cartController.updateCartItem);

// Clear cart (protected)
router.delete('/clear', authMiddleware, cartController.clearCart);

module.exports = router;
