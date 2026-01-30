const express = require('express');
const Product = require('../models/Product');
const router = express.Router();
const auth = require("../middleware/auth")

// Create a new product
router.post('/products', auth, async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get all products
router.get('/products', auth, async (req, res) => {
    try {
        const products = await Product.find({})
            .populate({
                path: 'subcategory_id', // Field to populate in Product model
                // model: 'SubCategory',    // The model to populate
                populate:{
                    path: 'category',
                    model:'Category'
                }
            })
            .exec();

        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Get a single product by ID
router.get('/products/:id', auth, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id)
        .populate({
            path:'subcategory_id',
            populate: {
                path:'category'
            }
        });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a product by ID
router.put('/products/:id', auth, async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.status(200).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a product by ID
router.delete('/products/:id', auth, async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.status(200).json({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
