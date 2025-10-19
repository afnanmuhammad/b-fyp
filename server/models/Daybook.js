const mongoose = require('mongoose');

const daybookSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  transactions: [
    {
      receiptId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Receipt', // Reference to the Receipt model
        required: true
      },
      description: {
        type: String,
        required: false,
        trim: true,
        maxlength: 255
      },
      transactionType: {
        type: String,
        enum: ['debit', 'credit'], // Define transaction types for clarity
        required: true
      },
      amount: {
        type: Number,
        required: true,
        min: 0
      }
    }
  ],
  totalAmount: {
    type: Number,
    required: false, // Calculated field (optional if dynamically calculated)
    min: 0
  }
}, {
  timestamps: true
});

const Daybook = mongoose.model('Daybook', daybookSchema);

module.exports = Daybook;
