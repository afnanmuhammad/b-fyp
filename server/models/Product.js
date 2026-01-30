const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  product_name: {
    type: String,
    required: true,
    trim: true
  },
  subcategory_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SubCategory',  // Reference to SubCategory model
    required: true
  },
  description: {
    type: String,
    default: ''
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  quantity_in_stock: {
    type: Number,
    default: 0,
    min: 0
  },

  created_at: {
    type: Date,
    default: Date.now
  },
  updated_at: {
    type: Date,
    default: Date.now
  }
});
// Virtual field to populate products
productSchema.virtual('subcategories', {
  ref: 'SubCategory',  // Make sure the model name matches the one in Product definition
  localField: '_id',
  foreignField: 'subcategory_id'
});

productSchema.set('toObject', { virtuals: true });
productSchema.set('toJSON', { virtuals: true });

// Middleware to update `updated_at` field before saving
productSchema.pre('save', function (next) {
  this.updated_at = Date.now();
  next();
});

module.exports = mongoose.model('Product', productSchema);
