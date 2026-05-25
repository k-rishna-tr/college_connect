const express = require('express');
const router = express.Router();
const db = require('../db');
const { calculatePrice, holdFunds, releaseFunds } = require('../utils/all_mocks');
const { authenticateToken } = require('../security_middleware_mock');

// Middleware
router.use(authenticateToken);

// --- Products ---

router.post('/products', async (req, res) => {
    try {
        const { title, description, category, price_amount, price_unit, images } = req.body;
        const ownerId = req.user.id;

        const result = await db.query(
            `INSERT INTO products (owner_id, title, description, category, price_amount, price_unit, images, status)
             VALUES ($1, $2, $3, $4, $5, $6, $7, 'AVAILABLE') RETURNING *`,
            [ownerId, title, description, category, price_amount, price_unit, JSON.stringify(images)]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to list product' });
    }
});

router.get('/products', async (req, res) => {
    // Mock Search - Return all products or dummy data if empty
    let products = (await db.query('SELECT * FROM products')).rows;
    if (products.length === 0) {
        // Return dummy data for frontend demo
        products = [
            { id: 'p_1', title: 'Canon DSLR Camera', category: 'Electronics', price_amount: 15, price_unit: 'DAY', images: '[]', owner_id: 'u_1' },
            { id: 'p_2', title: 'TI-84 Graphing Calc', category: 'Electronics', price_amount: 2, price_unit: 'HOUR', images: '[]', owner_id: 'u_2' }
        ];
    }
    res.json(products);
});

// --- Rentals ---

router.post('/rentals', async (req, res) => {
    const { product_id, start_time, end_time } = req.body;
    const renterId = req.user.id;

    try {
        // Simplified Logic for Demo
        const totalPrice = 50; // Mock Caluclation

        // Create Rental
        const rental = await db.query(
            `INSERT INTO rentals (product_id, renter_id, start_time, end_time, total_price, status)
             VALUES ($1, $2, $3, $4, $5, 'PENDING') RETURNING *`,
            [product_id, renterId, start_time, end_time, totalPrice]
        );

        res.status(201).json(rental.rows[0]);

    } catch (err) {
        res.status(500).json({ error: 'Booking failed: ' + err.message });
    }
});

module.exports = router;
