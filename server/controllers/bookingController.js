const db = require('../database/database');
const crypto = require('crypto');

exports.createBooking = (req, res) => {
    const { type, details, total_price } = req.body;
    
    if (!type || !details || total_price === undefined) {
        return res.status(400).json({ error: 'Missing required booking fields (type, details, total_price)' });
    }

    const validTypes = ['HOTEL', 'TAXI', 'VIP_DARSHAN'];
    if (!validTypes.includes(type)) {
        return res.status(400).json({ error: 'Invalid booking type' });
    }

    const userId = req.user.id;
    const bookingId = crypto.randomUUID(); // Unique ID for the booking
    const detailsJson = JSON.stringify(details);
    const dateCreated = new Date().toISOString();

    db.run(
        'INSERT INTO bookings (id, user_id, type, details_json, total_price, date_created) VALUES (?, ?, ?, ?, ?, ?)',
        [bookingId, userId, type, detailsJson, total_price, dateCreated],
        (err) => {
            if (err) {
                console.error('Error creating booking:', err);
                return res.status(500).json({ error: 'Failed to create booking' });
            }

            res.status(201).json({
                message: 'Booking successful',
                booking: {
                    id: bookingId,
                    type,
                    total_price,
                    date_created: dateCreated
                }
            });
        }
    );
};

exports.getUserBookings = (req, res) => {
    const userId = req.user.id;

    db.all('SELECT * FROM bookings WHERE user_id = ? ORDER BY date_created DESC', [userId], (err, rows) => {
        if (err) {
            console.error('Error fetching bookings:', err);
            return res.status(500).json({ error: 'Failed to fetch bookings' });
        }

        // Parse details_json for the frontend
        const bookings = rows.map(booking => {
            return {
                ...booking,
                details: booking.details_json ? JSON.parse(booking.details_json) : {}
            };
        });

        res.json({ bookings });
    });
};
