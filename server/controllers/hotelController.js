const db = require('../database/database');

exports.getHotels = (req, res) => {
    db.all('SELECT * FROM hotels', [], (err, rows) => {
        if (err) {
            console.error('Error fetching hotels:', err);
            return res.status(500).json({ error: 'Failed to fetch hotels' });
        }
        
        // Parse the amenities JSON for the frontend
        const hotels = rows.map(hotel => {
            return {
                ...hotel,
                amenities: hotel.amenities ? JSON.parse(hotel.amenities) : []
            };
        });
        
        res.json({ hotels });
    });
};
