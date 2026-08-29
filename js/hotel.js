
document.addEventListener("DOMContentLoaded", () => {
    const hotelContainer = document.querySelector("#hotelContainer");
    if (!hotelContainer) return;

    const hotels = [
        {
            name: "Mahakal Palace Hotel",
            image: "assets/WhatsApp Image 2026-08-04 at 5.08.52 PM.jpeg",
            location: "Near Mahakaleshwar Temple",
            info: "Luxury rooms with temple view, complimentary breakfast, and 24/7 service.",
            price: "?2,500"
        },
        {
            name: "Ujjain Heritage Residency",
            image: "assets/WhatsApp Image 2026-08-04 at 5.09.49 PM.jpeg",
            location: "Ujjain Station Road",
            info: "Comfortable stay, family rooms, pure veg restaurant, and easy access to transport.",
            price: "?1,800"
        },
        {
            name: "Shivaay Guest House",
            image: "assets/WhatsApp Image 2026-08-04 at 5.09.50 PM (1).jpeg",
            location: "Ram Ghat",
            info: "Budget-friendly rooms near the Kshipra river, quiet environment.",
            price: "?1,200"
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
                    <div style="font-size: 18px; font-weight: bold; color: var(--primary-color, #ff9933);">${hotel.price} / night</div>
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
            // Assuming config.js provides appConfig.whatsappNumber
            const number = (typeof appConfig !== "undefined") ? appConfig.whatsappNumber : "+919876543210";
            const message = encodeURIComponent(`Hello, I want to book a room at ${hotelName} in Ujjain.`);
            window.open(`https://wa.me/${number}?text=${message}`, "_blank");
        });
    });
});

