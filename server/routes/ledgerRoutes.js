const express = require('express');
const Ledger = require('../models/Ledger');
const router = express.Router();
const auth = require("../middleware/auth")

// Create a new ledger entry
router.post('/ledgers', auth, async (req, res) => {
    try {
        const ledger = new Ledger(req.body);
        await ledger.save();
        res.status(201).json(ledger);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Get all ledger entries with populated data
router.get('/ledgers', auth, async (req, res) => {
    try {
        const ledgers = await Ledger.find()
            .populate({
                path: 'transactions.referenceId', // Assuming referenceId is referring to the Receipt model
    
            })
            .populate({
                path: 'transactions.customer',  // Assuming transactions in Ledger are linked to customers

            });

        res.status(200).json(ledgers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});


// Get a single ledger entry by ID
router.get('/ledgers/:id', auth, async (req, res) => {
    try {
        const ledger = await Ledger.findById(req.params.id);
        if (!ledger) return res.status(404).json({ error: 'Ledger entry not found' });
        res.status(200).json(ledger);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update a ledger entry by ID
router.put('/ledgers/:id', auth, async (req, res) => {
    try {
        const ledger = await Ledger.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!ledger) return res.status(404).json({ error: 'Ledger entry not found' });
        res.status(200).json(ledger);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

// Delete a ledger entry by ID
router.delete('/ledgers/:id', auth, async (req, res) => {
    try {
        const ledger = await Ledger.findByIdAndDelete(req.params.id);
        if (!ledger) return res.status(404).json({ error: 'Ledger entry not found' });
        res.status(200).json({ message: 'Ledger entry deleted' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
