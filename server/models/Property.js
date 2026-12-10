
const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: String, required: true },        // e.g., "₹1.45 Cr"
  location: { type: String, required: true },     // e.g., "Vijay Nagar, Indore"
  category: { type: String, required: true },     // Villa, Plot, Apartment, Commercial
  status: { type: String, default: 'Available' }, // Available, Sold, Under Construction
  area: { type: String },                         // e.g., "2400 sq.ft"
  bedrooms: { type: Number },
  bathrooms: { type: Number },
  description: { type: String },
  image: { type: String, required: true },        // Cloudinary URL
  isFeatured: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);
