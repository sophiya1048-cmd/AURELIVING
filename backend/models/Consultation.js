const mongoose = require('mongoose');

const consultationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    name: { type: String, required: true },
    email: { type: String, required: true },
    roomType: { type: String, required: true },
    roomDimensions: { type: String, required: true },
    preferredStyle: { type: String, required: true },
    budget: { type: String, required: true },
    requirements: { type: String, default: '' },
    status: { type: String, enum: ['New', 'Reviewed', 'Scheduled', 'Completed'], default: 'New' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Consultation', consultationSchema);
