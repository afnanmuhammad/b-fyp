const mongoose = require('mongoose');

const ledgerSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now,
  },
  
  transactions: [
    {
      description: {
        type: String,
        required: true,
        trim: true,
        maxlength: 255, // Limit description length for clarity
      },
      amount: {
        type: Number,
        required: true,
        min: 0, // Prevent negative values if only positive transactions are needed
      },
      transactionType: {
        type: String,
        enum: ['debit', 'credit'], // Classify transactions as debit or credit
        required: true,
      },
      referenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Receipt', // Optional reference to a related document, e.g., a receipt
        required: true
      },
      customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',  // This links the Ledger to a specific Customer
        required: true,  // Make it required if you need every ledger to be associated with a customer
      },
      category: {
        type: String,
        enum: ['income', 'expense', 'investment', 'other'], // Categorize transactions
        required: true,
      },
    },
  ],
  totalBalance: {
    type: Number,
    required: false,
    default: 0, // Optional, calculated based on transactions if required
  },
}, {
  timestamps: true,
});

const Ledger = mongoose.model('Ledger', ledgerSchema);

module.exports = Ledger;
