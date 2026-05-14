const express = require('express');
const router = express.Router();
const Business = require('../models/Business');

// Get all businesses
router.get('/', async (req, res) => {
  const businesses = await Business.find();
  res.json(businesses);
});

// Add a new business
router.post('/', async (req, res) => {
  const newBusiness = new Business(req.body);
  const savedBusiness = await newBusiness.save();
  res.status(201).json(savedBusiness);
});

// Get single business by ID
router.get('/:id', async (req, res) => {
  const business = await Business.findById(req.params.id);
  res.json(business);
});

// Add review to business
router.post('/:id/reviews', async (req, res) => {
  const business = await Business.findById(req.params.id);
  business.reviews.push(req.body);
  await business.save();
  res.status(201).json(business);
});

module.exports = router;
