const express = require('express');
const router = express.Router();
const usersControllers = require('../controllers/product.controller');

// Create
router.post('/', usersControllers.createProduct);

// Read all
router.get('/', usersControllers.getProducts);

// Read one
router.get('/:id', usersControllers.getProductById);

// Update
router.put('/:id', usersControllers.updateProduct);

// Delete
router.delete('/:id', usersControllers.deleteProduct);

module.exports = router;