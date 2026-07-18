const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const contactFile = path.join(__dirname, '../data/contacts.json');

if (!fs.existsSync(contactFile)) {
  fs.writeFileSync(contactFile, JSON.stringify([], null, 2));
}

// POST /api/contact
router.post('/', (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }

    const contacts = JSON.parse(fs.readFileSync(contactFile, 'utf8'));
    const newContact = {
      id: Date.now(),
      name,
      email,
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
      createdAt: new Date().toISOString()
    };

    contacts.push(newContact);
    fs.writeFileSync(contactFile, JSON.stringify(contacts, null, 2));

    res.status(201).json({
      success: true,
      message: 'Message received! We will get back to you within 24 hours.'
    });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

module.exports = router;
