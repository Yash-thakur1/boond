const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const donationsFile = path.join(__dirname, '../data/donations.json');

// Ensure file exists
if (!fs.existsSync(donationsFile)) {
  fs.writeFileSync(donationsFile, JSON.stringify([], null, 2));
}

// POST /api/donations - Submit a donation inquiry
router.post('/', (req, res) => {
  try {
    const { name, email, phone, amount, cause, paymentMethod, message } = req.body;

    if (!name || !email || !amount) {
      return res.status(400).json({ error: 'Name, email, and amount are required' });
    }

    const donations = JSON.parse(fs.readFileSync(donationsFile, 'utf8'));
    const newDonation = {
      id: Date.now(),
      name,
      email,
      phone: phone || '',
      amount: parseFloat(amount),
      cause: cause || 'General',
      paymentMethod: paymentMethod || 'UPI',
      message: message || '',
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    donations.push(newDonation);
    fs.writeFileSync(donationsFile, JSON.stringify(donations, null, 2));

    res.status(201).json({
      success: true,
      message: 'Donation recorded successfully. Thank you for your generosity!',
      donationId: newDonation.id
    });
  } catch (error) {
    console.error('Donation error:', error);
    res.status(500).json({ error: 'Failed to process donation' });
  }
});

// GET /api/donations - Get all donations (admin)
router.get('/', (req, res) => {
  try {
    const donations = JSON.parse(fs.readFileSync(donationsFile, 'utf8'));
    res.json(donations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch donations' });
  }
});

module.exports = router;
