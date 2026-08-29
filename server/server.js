const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');
require('dotenv').config();

const db = require('./database/database');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = process.env.PORT || 5000;

// Security & Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    message: { error: 'Too many requests, please try again later.' }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/', limiter); // Apply rate limiter to all /api routes

// Serve Frontend Static Files
// The frontend files (HTML, CSS, JS) are one directory up from the `server` directory
app.use(express.static(path.join(__dirname, '../')));

// Health Check (Phase 1 Requirement)
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Backend service is healthy' });
});

// Routes
const hotelRoutes = require('./routes/hotels');
const bookingRoutes = require('./routes/bookings');

app.use('/api/auth', authRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/bookings', bookingRoutes);

// Fallback to index.html for unknown frontend routes (to support client-side routing if any)
app.get('*', (req, res) => {
    if (!req.path.startsWith('/api')) {
        res.sendFile(path.join(__dirname, '../index.html'));
    } else {
        res.status(404).json({ error: 'Endpoint not found' });
    }
});

// Global Error-Handling Middleware (Phase 1 Requirement)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


