const express = require('express');
const router = express.Router();
const Property = require('../models/Property');
const verifyAdmin = require('../middleware/authMiddleware'); // Security ke liye

// 1. GET All Properties (Public Website & Admin dono ke liye)
router.get('/', async (req, res) => {
  try {
    const properties = await Property.find().sort({ createdAt: -1 });
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST Add New Property (Sirf Admin ke liye)
router.post('/', verifyAdmin, async (req, res) => {
  try {
    const newProperty = new Property(req.body);
    const saved = await newProperty.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 3. PUT Update Property (Sirf Admin ke liye)
router.put('/:id', verifyAdmin, async (req, res) => {
  try {
    const updated = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// 4. DELETE Property (Sirf Admin ke liye)
router.delete('/:id', verifyAdmin, async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
