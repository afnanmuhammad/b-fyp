const express = require('express');
const Category = require('../models/Category');
const router = express.Router();
const auth = require('../middleware/auth');
// Create a new category
router.post('/categories',auth, async (req, res) => {
    try {
        const category = new Category(req.body);
        await category.save();
        res.status(201).json(category);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


// Route to get all categories with subcategories and products
router.get('/categories/all', auth, async (req, res) => {
    try {
      const categories = await Category.find({})
        // .populate({
        //   path: 'subcategories',
        //   populate: {
        //     path: 'products',
        //     model: 'Product'
        //   }
        // });
  
      // Check if categories or subcategories are empty
      if (!categories || categories.length === 0) {
        return res.status(404).json({ message: 'No categories found' });
      }
  
      res.status(200).json(categories);
    } catch (error) {
      console.error('Error fetching categories:', error);  // Log error to console
      res.status(500).json({ message: 'Error fetching categories', error: error.message });
    }
  });
  
  

// Get a single category by ID
router.get('/categories/:id', auth, async (req, res) => {
    try {
        const category = await Category.findById(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.status(200).json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a category by ID
router.put('/categories/:id',auth, async (req, res) => {
    try {
        const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.status(200).json(category);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a category by ID
router.delete('/categories/:id', auth, async (req, res) => {
    try {
        const category = await Category.findByIdAndDelete(req.params.id);
        if (!category) return res.status(404).json({ error: 'Category not found' });
        res.status(200).json({ message: 'Category deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
