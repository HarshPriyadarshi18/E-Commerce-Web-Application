const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authMiddleware = require('../middleware/auth');

// Get all products
router.get('/', productController.getAllProducts);

// Search products
router.get('/search', productController.searchProducts);

// Get product by ID
router.get('/:id', productController.getProductById);

// Create product (admin - protected)
router.post('/', authMiddleware, productController.createProduct);

// Update product (admin - protected)
router.put('/:id', authMiddleware, productController.updateProduct);

// Delete product (admin - protected)
router.delete('/:id', authMiddleware, productController.deleteProduct);

module.exports = router;
