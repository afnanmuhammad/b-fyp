const express = require('express');
const SubCategory = require('../models/SubCategory');
const router = express.Router();
const auth = require('../middleware/auth')

// Create a new sub-category
router.post('/subcategories', auth, async (req, res) => {
    try {
        const subCategory = new SubCategory(req.body);
        await subCategory.save();
        res.status(201).json(subCategory);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get all sub-categories
router.get('/subcategories', auth, async (req, res) => {
    try {
        const subCategories = await SubCategory.find().populate('category','name -_id');
        res.status(200).json(subCategories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a single sub-category by ID
router.get('/subcategories/:id',auth, async (req, res) => {
    try {
        const subCategory = await SubCategory.findById(req.params.id).populate('category');
        if (!subCategory) return res.status(404).json({ error: 'SubCategory not found' });
        res.status(200).json(subCategory);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a sub-category by ID
router.put('/subcategories/:id',auth, async (req, res) => {
    try {
        const subCategory = await SubCategory.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!subCategory) return res.status(404).json({ error: 'SubCategory not found' });
        res.status(200).json(subCategory);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a sub-category by ID
router.delete('/subcategories/:id',auth, async (req, res) => {
    try {
        const subCategory = await SubCategory.findByIdAndDelete(req.params.id);
        if (!subCategory) return res.status(404).json({ error: 'SubCategory not found' });
        res.status(200).json({ message: 'SubCategory deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
