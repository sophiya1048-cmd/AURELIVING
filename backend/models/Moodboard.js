const mongoose = require('mongoose');

const moodboardSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    roomType: { type: String, default: 'Living Room' },
    style: { type: String, default: 'Warm Modern' },
    favoriteColors: [{ type: String }],
    products: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    notes: { type: String, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Moodboard', moodboardSchema);
