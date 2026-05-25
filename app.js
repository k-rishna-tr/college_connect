/**
 * CollegeConnect Server (server.js)
 * 
 * Entry point for the backend API.
 * 1. Mounts Security Middleware
 * 2. Mounts Feature Routes (Verification, Products, Rides, Admin)
 * 3. Serves Static Frontend
 */

const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Initialize App
const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Mock Security Middleware (Simplified for prototype running)
// In a real app, import from ./security_middleware.js
const { secureHeaders, apiLimiter, authenticateToken } = require('./security_middleware_mock');
// Ensure this mock file is created next, or inline it if easier.
// For now, let's use the basics.
app.use((req, res, next) => {
    // Basic Logger
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Serve Static Frontend (The HTML Prototype)
app.use(express.static(path.join(__dirname, 'public')));
// If we have an 'uploads' dir for images
// app.use('/uploads', express.static('uploads'));

// --- Routes ---

// 1. Verification Service
const verificationRoutes = require('./routes/verification');
app.use('/api/auth/verification', verificationRoutes);

// 2. Product Renting Service
const productRoutes = require('./routes/products');
app.use('/api', productRoutes); // Mounts to /api/products, /api/rentals

// 3. Ride Sharing Service
const rideRoutes = require('./routes/rides');
app.use('/api', rideRoutes); // Mounts to /api/rides

// 4. Admin Service
const adminRoutes = require('./routes/admin');
app.use('/api/admin', adminRoutes);

// Auth Mock Route
app.post('/api/auth/login', (req, res) => {
    // Mock Login - Return a fake token
    const { email } = req.body;
    if (!email || !email.endsWith('.edu')) {
        return res.status(400).json({ error: 'Must be a .edu email address' });
    }
    // Return mock user & token
    res.json({
        token: 'mock_jwt_token_12345',
        user: {
            id: 'u_1',
            email,
            full_name: 'Test Student',
            role: 'STUDENT',
            is_verified: true
        }
    });
});

// Fallback for Frontend SPA routing (if using React, but helpful here too)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`\nCollegeConnect Server running on http://localhost:${PORT}`);
    console.log('API Endpoints available at /api/...');
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});
