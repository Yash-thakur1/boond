const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const donationsRouter = require('./routes/donations');
const contactRouter = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;
const frontendDistPath = path.join(__dirname, '../frontend/dist');
const frontendIndexPath = path.join(frontendDistPath, 'index.html');

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(',').map(origin => origin.trim()) : true,
  credentials: false
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

if (fs.existsSync(frontendDistPath)) {
  app.use(express.static(frontendDistPath));
}

// Routes
app.use('/api/donations', donationsRouter);
app.use('/api/contact', contactRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Boond Foundation API is running', timestamp: new Date().toISOString() });
});

// Data endpoints
app.get('/api/members', (req, res) => {
  const members = require('./data/members.json');
  res.json(members);
});

app.get('/api/certifications', (req, res) => {
  const certifications = require('./data/certifications.json');
  res.json(certifications);
});

app.get('/api/gallery', (req, res) => {
  const gallery = require('./data/gallery.json');
  res.json(gallery);
});

app.get('/api/campaigns', (req, res) => {
  const campaigns = require('./data/campaigns.json');
  res.json(campaigns);
});

app.get('/api/stats', (req, res) => {
  res.json({
    livesTouched: 15000,
    projectsCompleted: 120,
    yearsActive: 8,
    volunteers: 350,
    villagesCovered: 45,
    scholarshipsGiven: 800
  });
});

if (fs.existsSync(frontendIndexPath)) {
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) {
      return next();
    }

    res.sendFile(frontendIndexPath);
  });
}

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🌊 Boond Foundation API Server running on http://localhost:${PORT}`);
  console.log(`   Health check: http://localhost:${PORT}/api/health\n`);
});
