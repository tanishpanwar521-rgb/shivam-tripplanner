const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbFilePath = path.join(__dirname, 'trip_planner.json');

// Initialize database file if it doesn't exist
if (!fs.existsSync(dbFilePath)) {
    fs.writeFileSync(dbFilePath, JSON.stringify({
        users: [],
        hotels: [],
        bookings: []
    }, null, 2), 'utf8');
}

// Read database
function readDB() {
    try {
        const data = fs.readFileSync(dbFilePath, 'utf8');
        return JSON.parse(data);
    } catch (e) {
        return { users: [], hotels: [], bookings: [] };
    }
}

// Write database
function writeDB(data) {
    fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2), 'utf8');
}

const db = {
    serialize(callback) {
        callback();
    },

    run(sql, params, callback) {
        // Handle optional params
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (!callback) callback = () => {};

        const data = readDB();

        // 1. Create table queries (No-op for JSON DB)
        if (sql.toUpperCase().includes('CREATE TABLE')) {
            // If hotels table is created, ensure we seed if empty
            if (sql.toLowerCase().includes('hotels')) {
                setTimeout(() => {
                    seedHotels();
                }, 50);
            }
            if (sql.toLowerCase().includes('users')) {
                setTimeout(() => {
                    seedUsers();
                }, 50);
            }
            return callback(null);
        }

        // 2. INSERT INTO users
        if (sql.toLowerCase().includes('insert into users')) {
            const [name, email, phone, password] = params;
            const newId = data.users.length > 0 ? Math.max(...data.users.map(u => u.id)) + 1 : 1;
            const newUser = { id: newId, name, email, phone, password };
            data.users.push(newUser);
            writeDB(data);
            
            // Set context for callback (this.lastID)
            return callback.call({ lastID: newId }, null);
        }

        // 3. INSERT INTO bookings
        if (sql.toLowerCase().includes('insert into bookings')) {
            const [id, user_id, type, details_json, total_price, date_created] = params;
            const newBooking = {
                id,
                user_id: parseInt(user_id),
                type,
                details_json,
                total_price: parseFloat(total_price),
                date_created
            };
            data.bookings.push(newBooking);
            writeDB(data);
            return callback(null);
        }

        callback(null);
    },

    get(sql, params, callback) {
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (!callback) callback = () => {};

        const data = readDB();
        const sqlLower = sql.toLowerCase();

        // 1. SELECT email FROM users WHERE email = ?
        // 2. SELECT * FROM users WHERE email = ?
        if (sqlLower.includes('from users where email =')) {
            const email = params[0];
            const user = data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
            return callback(null, user || null);
        }

        // 3. SELECT id, name, email, phone FROM users WHERE id = ?
        if (sqlLower.includes('from users where id =')) {
            const id = parseInt(params[0]);
            const user = data.users.find(u => u.id === id);
            return callback(null, user || null);
        }

        // 4. SELECT COUNT(*) as count FROM hotels
        if (sqlLower.includes('count(*) as count from hotels')) {
            return callback(null, { count: data.hotels.length });
        }

        callback(null, null);
    },

    all(sql, params, callback) {
        if (typeof params === 'function') {
            callback = params;
            params = [];
        }
        if (!callback) callback = () => {};

        const data = readDB();
        const sqlLower = sql.toLowerCase();

        // 1. SELECT * FROM hotels
        if (sqlLower.includes('from hotels')) {
            return callback(null, data.hotels);
        }

        // 2. SELECT * FROM bookings WHERE user_id = ? ORDER BY date_created DESC
        if (sqlLower.includes('from bookings where user_id =')) {
            const userId = parseInt(params[0]);
            const userBookings = data.bookings
                .filter(b => b.user_id === userId)
                .sort((a, b) => new Date(b.date_created) - new Date(a.date_created));
            return callback(null, userBookings);
        }

        callback(null, []);
    },

    prepare(sql) {
        const self = this;
        return {
            run(...runParams) {
                let callback = runParams[runParams.length - 1];
                if (typeof callback === 'function') {
                    runParams.pop();
                } else {
                    callback = () => {};
                }

                const data = readDB();
                if (sql.toLowerCase().includes('insert into hotels')) {
                    const [name, location, distance, price, rating, reviews, category, image, amenities] = runParams;
                    const newId = data.hotels.length > 0 ? Math.max(...data.hotels.map(h => h.id)) + 1 : 1;
                    data.hotels.push({
                        id: newId,
                        name,
                        location,
                        distance: parseFloat(distance),
                        price: parseFloat(price),
                        rating: parseFloat(rating),
                        reviews: parseInt(reviews),
                        category,
                        image,
                        amenities
                    });
                    writeDB(data);
                }
                callback(null);
            },
            finalize() {
                // No-op for emulated statement
            }
        };
    }
};

function seedHotels() {
    const data = readDB();
    if (data.hotels.length === 0) {
        console.log('Seeding default hotels in JSON DB...');
        const defaultHotels = [
            {
                name: "Hotel Abika Elite",
                location: "Nanakheda, Ujjain",
                distance: 3,
                price: 3200,
                rating: 4.7,
                reviews: 1245,
                category: "4 Star",
                image: "assets/WhatsApp Image 2026-08-04 at 5.09.49 PM.jpeg",
                amenities: JSON.stringify(["wifi", "restaurant", "parking"])
            },
            {
                name: "Hotel Mittal Paradise",
                location: "Mahakal Road",
                distance: 1,
                price: 2400,
                rating: 4.5,
                reviews: 987,
                category: "3 Star",
                image: "assets/WhatsApp Image 2026-08-04 at 5.09.50 PM (1).jpeg",
                amenities: JSON.stringify(["wifi", "restaurant", "parking"])
            },
            {
                name: "Anjushree Hotel",
                location: "Indore Road",
                distance: 6,
                price: 4800,
                rating: 4.8,
                reviews: 2100,
                category: "5 Star",
                image: "assets/WhatsApp Image 2026-08-04 at 5.12.35 PM.jpeg",
                amenities: JSON.stringify(["wifi", "pool", "restaurant"])
            },
            {
                name: "Hotel Imperial",
                location: "Freeganj",
                distance: 2,
                price: 1800,
                rating: 4.2,
                reviews: 640,
                category: "Budget",
                image: "assets/WhatsApp Image 2026-08-04 at 5.12.36 PM.jpeg",
                amenities: JSON.stringify(["wifi", "parking"])
            }
        ];

        const stmt = db.prepare(`INSERT INTO hotels (name, location, distance, price, rating, reviews, category, image, amenities) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`);
        defaultHotels.forEach(hotel => {
            stmt.run(hotel.name, hotel.location, hotel.distance, hotel.price, hotel.rating, hotel.reviews, hotel.category, hotel.image, hotel.amenities);
        });
        stmt.finalize();
        console.log('Hotels seeded successfully.');
    }
}

function seedUsers() {
    const data = readDB();
    if (data.users.length === 0) {
        console.log('Seeding default admin user in JSON DB...');
        const salt = bcrypt.genSaltSync(10);
        const hashedPassword = bcrypt.hashSync('root', salt);

        const newId = 1;
        data.users.push({
            id: newId,
            name: 'Admin',
            email: 'admin@ujjaintripplanner.com',
            phone: '0000000000',
            password: hashedPassword
        });
        writeDB(data);
        console.log('Admin user seeded successfully.');
    }
}

// Trigger initial setup
db.run("CREATE TABLE IF NOT EXISTS users");
db.run("CREATE TABLE IF NOT EXISTS hotels");
db.run("CREATE TABLE IF NOT EXISTS bookings");

module.exports = db;
