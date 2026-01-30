const express = require('express');
const Daybook = require('../models/Daybook');
const router = express.Router();
const auth = require("../middleware/auth")
// Create a new daybook entry
router.post('/daybooks', auth, async (req, res) => {
    try {
        const daybook = new Daybook(req.body);
        await daybook.save();
        res.status(201).json(daybook);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});
// Get all daybook entries with populated transactions, receipts, and customer details
router.get('/daybooks', auth, async (req, res) => {
    try {
        const daybooks = await Daybook.find()
            .populate({
                path: 'transactions.receiptId', // Populate the receiptId in transactions
                model: 'Receipt', // The referenced model
                populate: [
                    {
                        path: 'items.product', // Populate products in each item
                        model: 'Product'
                    },
                    {
                        path: 'customer', // Populate customer details in each receipt
                        model: 'Customer'
                    }
                ]
            });
        res.status(200).json(daybooks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Get a single daybook entry by ID with populated transactions, receipts, and customer details
router.get('/daybooks/:id', auth, async (req, res) => {
    try {
        const daybook = await Daybook.findById(req.params.id)
            .populate({
                path: 'transactions.receiptId', // Populate receiptId in transactions
                model: 'Receipt', // Referenced model
                populate: [
                    {
                        path: 'items.product', // Populate products in each item
                        model: 'Product'
                    },
                    {
                        path: 'customer', // Populate customer details in each receipt
                        model: 'Customer'
                    }
                ]
            });

        if (!daybook) return res.status(404).json({ error: 'Daybook entry not found' });
        res.status(200).json(daybook);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Update a daybook entry by ID
router.put('/daybooks/:id', auth, async (req, res) => {
    try {
        const daybook = await Daybook.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!daybook) return res.status(404).json({ error: 'Daybook entry not found' });
        res.status(200).json(daybook);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a daybook entry by ID
router.delete('/daybooks/:id', auth, async (req, res) => {
    try {
        const daybook = await Daybook.findByIdAndDelete(req.params.id);
        if (!daybook) return res.status(404).json({ error: 'Daybook entry not found' });
        res.status(200).json({ message: 'Daybook entry deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
