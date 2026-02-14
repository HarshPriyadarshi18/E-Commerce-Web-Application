const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middleware/auth');

// Get user orders (protected)
router.get('/', authMiddleware, orderController.getUserOrders);

// Get order by ID (protected)
router.get('/:id', authMiddleware, orderController.getOrderById);

// Create order (protected)
router.post('/', authMiddleware, orderController.createOrder);

// Update order status (admin - protected)
router.put('/:id/status', authMiddleware, orderController.updateOrderStatus);

// Cancel order (protected)
router.post('/:id/cancel', authMiddleware, orderController.cancelOrder);

module.exports = router;
