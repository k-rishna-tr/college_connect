const express = require('express');
const router = express.Router();
const db = require('../db');
const { authenticateToken } = require('../security_middleware_mock');

// Middleware
router.use(authenticateToken);

const isAdmin = (req, res, next) => {
    // Mock Admin Check
    if (req.user && req.user.role === 'ADMIN') return next();

    // For demo purposes, allow simpler bypass or ensure user role is set
    return res.status(403).json({ error: 'Access denied. Admins only.' });
};

router.use(isAdmin);

router.get('/users', async (req, res) => {
    let users = (await db.query('SELECT * FROM users')).rows;
    // Add dummy users if empty
    if (users.length === 0) {
        users = [
            { id: 'u_1', full_name: 'Alice Wonder', email: 'alice@college.edu', account_status: 'ACTIVE' },
            { id: 'u_BAD', full_name: 'Banned Bob', email: 'bob@college.edu', account_status: 'BANNED' }
        ];
    }
    res.json(users);
});

router.post('/users/:id/ban', async (req, res) => {
    const userId = req.params.id;
    await db.query(`UPDATE users SET account_status = 'BANNED' WHERE id = $1`, [userId]);
    res.json({ message: 'User banned' });
});

router.get('/dashboard', async (req, res) => {
    res.json({
        total_users: 150,
        active_items: 45,
        active_rides: 12,
        banned_users: 3
    });
});

module.exports = router;
