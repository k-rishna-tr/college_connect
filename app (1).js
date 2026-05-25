const express = require('express');
const router = express.Router();
const db = require('../db');
const { holdFunds, releaseFunds } = require('../utils/all_mocks');
const { authenticateToken } = require('../security_middleware_mock');

// Middleware
router.use(authenticateToken);

router.post('/rides', async (req, res) => {
    try {
        const { origin, destination, departure_time, seats_available, price_per_seat } = req.body;
        const driverId = req.user.id;

        const ride = await db.query(
            `INSERT INTO rides (driver_id, origin, destination, departure_time, seats_available, price_per_seat, status)
             VALUES ($1, $2, $3, $4, $5, $6, 'SCHEDULED') RETURNING *`,
            [driverId, origin, destination, departure_time, seats_available, price_per_seat]
        );

        res.status(201).json(ride.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create ride' });
    }
});

router.get('/rides', async (req, res) => {
    // Return dummy data if DB empty
    let rides = (await db.query('SELECT * FROM rides')).rows;
    if (rides.length === 0) {
        rides = [
            { id: 'r_1', origin: 'Main Campus Gate', destination: 'Downtown Transit Hub', departure_time: '2026-02-18T14:00:00', seats_available: 3, price_per_seat: 5, driver_id: 'u_3' },
            { id: 'r_2', origin: 'Student Dorms A', destination: 'Shopping Mall', departure_time: '2026-02-19T09:00:00', seats_available: 2, price_per_seat: 3, driver_id: 'u_4' }
        ];
    }
    res.json(rides);
});

router.post('/rides/:id/request', async (req, res) => {
    const rideId = req.params.id;
    const passengerId = req.user.id;
    const { seats_requested } = req.body;

    try {
        // Assume ride exists for demo
        const totalPrice = 15; // Mock
        const escrowId = await holdFunds(passengerId, totalPrice);

        const booking = await db.query(
            `INSERT INTO ride_requests (ride_id, passenger_id, seats_requested, status, escrow_transaction_id)
             VALUES ($1, $2, $3, 'APPROVED', $4) RETURNING *`,
            [rideId, passengerId, seats_requested, escrowId]
        );

        res.status(201).json({ message: 'Seat booked successfully', booking: booking.rows[0] });

    } catch (err) {
        res.status(500).json({ error: 'Booking failed: ' + err.message });
    }
});

module.exports = router;
