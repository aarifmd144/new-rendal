const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  landlord: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Please add a title'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
  },
  location: {
    type: String,
    required: [true, 'Please add a location'],
  },
  amenities: {
    type: [String],
    default: [],
  },
  images: {
    type: [String],
    default: [],
  },
  isApproved: {
    type: Boolean,
    default: false,
  },
  status: {
    type: String,
    enum: ['available', 'rented'],
    default: 'available',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

// Optimization: Add indexes to frequently queried fields for better performance
roomSchema.index({ landlord: 1 });
roomSchema.index({ isApproved: 1 });
roomSchema.index({ location: 1 }); // Supports filtering by location
roomSchema.index({ price: 1 });    // Supports range filtering by price

module.exports = mongoose.model('Room', roomSchema);
