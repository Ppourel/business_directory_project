const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: String,
  rating: Number,
  comment: String,
  date: { type: Date, default: Date.now }
});

const businessSchema = new mongoose.Schema({
  name: String,
  category: String,
  description: String,
  address: String,
  phone: String,
  location: {
    lat: Number,
    lng: Number
  },
  reviews: [reviewSchema]
});

module.exports = mongoose.model('Business', businessSchema);
