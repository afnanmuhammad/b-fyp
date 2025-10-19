const express = require('express');
const Receipt = require('../models/Receipt');
const Customer = require('../models/Customer');
const router = express.Router();
const auth = require("../middleware/auth");

// Create a new receipt
router.post('/receipts', auth, async (req, res) => {
    try {
        const receipt = new Receipt(req.body);
        await receipt.save();
        res.status(201).json(receipt);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get all receipts
router.get('/receipts', auth, async (req, res) => {
    try {
        const receipts = await Receipt.find().populate('items.product').populate('customer');
        res.status(200).json(receipts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get all receipts
router.get('/receipts/customers', auth, async (req, res) => {
    try {
        const receipts = await Receipt.find().populate('customer');
        res.status(200).json(receipts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get a single receipt by ID
router.get('/receipts/:id', auth, async (req, res) => {
    try {
        const customerId = req.params.id;
        const receipt = await Receipt.find({customer:customerId}).populate('items.product').populate('customer', 'name');
        if (!receipt) return res.status(404).json({ error: 'Receipt not found' });
        res.status(200).json(receipt);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get a single receipt by ID
router.get('/receipt/:id', auth, async (req, res) => {
    try {
        const receipt = await Receipt.findById(req.params.id).populate('items.product').populate('customer');
        if (!receipt) return res.status(404).json({ error: 'Receipt not found' });
        res.status(200).json(receipt);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a receipt by ID
router.put('/receipts/:id', auth, async (req, res) => {
    try {
        const receipt = await Receipt.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!receipt) return res.status(404).json({ error: 'Receipt not found' });
        res.status(200).json(receipt);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a receipt by ID
router.delete('/receipts/:id', auth, async (req, res) => {
    try {
        const receipt = await Receipt.findByIdAndDelete(req.params.id);
        if (!receipt) return res.status(404).json({ error: 'Receipt not found' });
        res.status(200).json({ message: 'Receipt deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
