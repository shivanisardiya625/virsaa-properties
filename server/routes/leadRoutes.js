const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const verifyAdmin = require('../middleware/authMiddleware');

// Public Route: Contact form submit karne ke liye
router.post('/', async (req, res) => {
  try {
    const newLead = new Lead(req.body);
    const saved = await newLead.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Admin Route: Saari inquiries dekhne ke liye
router.get('/', verifyAdmin, async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
