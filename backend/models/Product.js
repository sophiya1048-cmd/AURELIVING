const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0, max: 90 },
    images: [{ type: String }],
    dimensions: { type: String, required: true },
    material: { type: String, required: true },
    colors: [{ type: String }],
    stock: { type: Number, required: true, min: 0, default: 10 },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    roomType: { type: String, enum: ['Living Room', 'Bedroom', 'Dining Room', 'Home Office', 'Outdoor', 'Any'], default: 'Any' },
    style: { type: String, enum: ['Minimalist', 'Warm Modern', 'Scandinavian', 'Organic Luxury'], default: 'Warm Modern' },
    features: [{ type: String }],
    isFeatured: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
    rating: { type: Number, default: 4.8, min: 0, max: 5 },
    numReviews: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
