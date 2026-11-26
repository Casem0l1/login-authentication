const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Serve the frontend folder
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// API welcome route (moved off '/')
app.get('/api', (req, res) => {
    res.status(200).json({
        message: 'Login App API is running!'
    });
});

// Authentication routes
app.use('/api/auth', authRoutes);

module.exports = app;

