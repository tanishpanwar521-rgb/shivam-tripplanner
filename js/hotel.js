
document.addEventListener("DOMContentLoaded", () => {
    const hotelContainer = document.querySelector("#hotelContainer");
    if (!hotelContainer) return;

    const hotels = [
        {
            name: "Mahakal Palace Hotel",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.08.52%20PM.jpeg",
            location: "Near Mahakaleshwar Temple",
            info: "Luxury rooms with temple view, complimentary breakfast, and 24/7 service.",
            price: "?2,500"
        },
        {
            name: "Ujjain Heritage Residency",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.09.49%20PM.jpeg",
            location: "Ujjain Station Road",
            info: "Comfortable stay, family rooms, pure veg restaurant, and easy access to transport.",
            price: "?1,800"
        },
        {
            name: "Shivaay Guest House",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.09.50%20PM%20(1).jpeg",
            location: "Ram Ghat",
            info: "Budget-friendly rooms near the Kshipra river, quiet environment.",
            price: "?1,200"
        },
        {
            name: "Hotel Avantika Inn",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.12.35%20PM.jpeg",
            location: "Freeganj, Ujjain",
            info: "Modern amenities, spacious AC rooms, in-house dining, and city center location.",
            price: "?2,100"
        },
        {
            name: "Kshipra View Resort",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.12.36%20PM.jpeg",
            location: "Banks of Kshipra River",
            info: "Scenic river views, traditional architecture, spa, and guided aarti tours.",
            price: "?3,500"
        },
        {
            name: "The Rudraksh Club & Resort",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.13.16%20PM%20(1).jpeg",
            location: "Indore-Ujjain Highway",
            info: "Premium resort with swimming pool, large banquet halls, and multi-cuisine restaurant.",
            price: "?4,200"
        },
        {
            name: "Bhasma Aarti Residency",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.13.16%20PM.jpeg",
            location: "Harsiddhi Marg",
            info: "Walking distance to the temple, specially tailored for early morning Darshan.",
            price: "?1,500"
        },
        {
            name: "Hotel Vikramaditya",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.13.33%20PM.jpeg",
            location: "Nanakheda, Ujjain",
            info: "Elegant decor, free Wi-Fi, business center, and excellent room service.",
            price: "?2,800"
        },
        {
            name: "Omkar Lodge",
            image: "assets/WhatsApp%20Image%202026-08-04%20at%205.14.13%20PM.jpeg",
            location: "Near Railway Station",
            info: "Economical and clean rooms perfect for backpackers and short stays.",
            price: "?900"
        }
    ];

    let html = "";
    hotels.forEach(hotel => {
        html += `
            <div class="hotel-card" style="border: 1px solid #ddd; border-radius: 8px; overflow: hidden; margin-bottom: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); background: #fff; display: flex; flex-direction: column;">
                <img src="${hotel.image}" alt="${hotel.name}" style="width: 100%; height: 250px; object-fit: cover;">
                <a href="#" class="btn-primary whatsapp-book-btn" data-hotel="${hotel.name}" style="padding: 15px 20px; text-decoration: none; display: block; text-align: center; font-size: 18px; border-radius: 0; background-color: var(--primary-color, #ff9933); color: white;">Book Now</a>
                <div style="padding: 20px; flex-grow: 1;">
                    <h3 style="margin: 0 0 10px 0; font-size: 20px;">${hotel.name}</h3>
                    <p style="margin: 0 0 10px 0; color: #555;"><i class="fa-solid fa-location-dot"></i> ${hotel.location}</p>
                    <p style="margin: 0 0 15px 0; font-size: 14px; color: #666;">${hotel.info}</p>
                    
                </div>
            </div>
        `;
    });

    hotelContainer.innerHTML = html;

    // Attach WhatsApp event to buttons
    const bookBtns = document.querySelectorAll(".whatsapp-book-btn");
    bookBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const hotelName = btn.getAttribute("data-hotel");
            const number = "917828207972"; 
            const message = encodeURIComponent(`Hello Shivam Trip Planner, I want to book a room%20at%20${hotelName} in Ujjain.`);
            window.open(`https://wa.me/${number}?text=${message}`, "_blank");
        });
    });
});
