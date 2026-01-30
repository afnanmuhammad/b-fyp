const mongoose = require('mongoose');

const subCategorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',  // Reference to Category model
    required: true
  },
  description: {
    type: String
  }
}, {
  timestamps: true,
  collection: 'subcategories'
});

// Virtual field to populate products
subCategorySchema.virtual('products', {
  ref: 'Product',  // Make sure the model name matches the one in Product definition
  localField: '_id',
  foreignField: 'subcategory_id'
});

subCategorySchema.set('toObject', { virtuals: true });
subCategorySchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('SubCategory', subCategorySchema);
