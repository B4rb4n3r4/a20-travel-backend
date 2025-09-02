const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bookingsRoutes = require('./routes/bookings');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'https://a20-travel-gestionale.vercel.app'],
  credentials: true
}));
app.use(express.json());

// Routes di test
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'A20 Travel API is running!',
    timestamp: new Date().toISOString()
  });
});


// Start server
app.listen(PORT, () => {
  console.log(`🚀 A20 Travel Server running on port ${PORT}`);
  console.log(`🗄️ Database: ${process.env.SUPABASE_URL || 'Not configured'}`);
});


// Routes
app.use('/api/bookings', bookingsRoutes);
