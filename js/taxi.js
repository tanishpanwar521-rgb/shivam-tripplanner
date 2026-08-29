/*==========================================================
    UJJAIN TRIP PLANNER
    TAXI MODULE

    File : taxi.js
    Part : 1A
==========================================================*/

"use strict";

/*==========================================================
                    CONFIGURATION
==========================================================*/

const TAXI_CONFIG = {

    currency: "₹",

    defaultRate: 14,

    minimumFare: 199,

    bookingFee: 0,

    gst: 0.05,

    supportNumber: "+91 98765 43210"

};

/*==========================================================
                    TAXI DATABASE
==========================================================*/

const taxiDatabase = [

    {
        id: 1,
        name: "Hatchback",
        type: "hatchback",
        seats: 4,
        luggage: 2,
        rate: 11,
        baseFare: 199,
        image: "assets/images/taxi/hatchback.jpg",
        available: true,
        features: [
            "AC",
            "Music System",
            "Local Trips",
            "City Ride"
        ]
    },

    {
        id: 2,
        name: "Sedan",
        type: "sedan",
        seats: 4,
        luggage: 2,
        rate: 14,
        baseFare: 299,
        image: "assets/images/taxi/sedan.jpg",
        available: true,
        features: [
            "AC",
            "Premium Seats",
            "Airport Pickup",
            "Temple Tour"
        ]
    },

    {
        id: 3,
        name: "SUV",
        type: "suv",
        seats: 6,
        luggage: 4,
        rate: 18,
        baseFare: 499,
        image: "assets/images/taxi/suv.jpg",
        available: true,
        features: [
            "Premium AC",
            "Large Boot",
            "Family Trip",
            "Outstation"
        ]
    },

    {
        id: 4,
        name: "Luxury Car",
        type: "luxury",
        seats: 4,
        luggage: 3,
        rate: 30,
        baseFare: 999,
        image: "assets/images/taxi/luxury.jpg",
        available: true,
        features: [
            "Luxury Interior",
            "Wi-Fi",
            "Water Bottle",
            "Professional Chauffeur"
        ]
    },

    {
        id: 5,
        name: "Tempo Traveller",
        type: "tempo",
        seats: 17,
        luggage: 12,
        rate: 35,
        baseFare: 1999,
        image: "assets/images/taxi/tempo.jpg",
        available: true,
        features: [
            "Group Tour",
            "Deluxe AC",
            "Comfort Seats",
            "Large Luggage Space"
        ]
    }

];

/*==========================================================
                TEMPLE TOUR PACKAGES
==========================================================*/

const templePackages = [

    {
        id: 1,
        name: "Mahakal Darshan",
        price: 1499,
        duration: "4 Hours",
        temples: 4
    },

    {
        id: 2,
        name: "Ujjain Full Day Tour",
        price: 2499,
        duration: "8 Hours",
        temples: 10
    },

    {
        id: 3,
        name: "Ujjain + Omkareshwar",
        price: 4999,
        duration: "1 Day",
        temples: 12
    }

];

/*==========================================================
                POPULAR ROUTES
==========================================================*/

const popularRoutes = [

    {
        from: "Mahakaleshwar Temple",
        to: "Indore Airport",
        distance: 58,
        fare: 899
    },

    {
        from: "Ujjain Railway Station",
        to: "Mahakaleshwar Temple",
        distance: 4,
        fare: 199
    },

    {
        from: "Mahakaleshwar Temple",
        to: "Omkareshwar",
        distance: 140,
        fare: 2199
    },

    {
        from: "Mahakaleshwar Temple",
        to: "Dewas",
        distance: 40,
        fare: 699
    }

];

/*==========================================================
                    DOM REFERENCES
==========================================================*/

const taxiSearchForm = document.getElementById("taxiSearchForm");

const distanceInput = document.getElementById("distance");

const vehicleType = document.getElementById("vehicleType");

const fareResult = document.getElementById("fareResult");

const calculateFareBtn = document.getElementById("calculateFare");

const faqButtons = document.querySelectorAll(".faq-question");

const newsletterForm = document.querySelector(".newsletter-form");

const backToTop = document.getElementById("backToTop");

const pageLoader = document.getElementById("pageLoader");

const bookTaxiButtons = document.querySelectorAll(".book-taxi");

/*==========================================================
                GLOBAL VARIABLES
==========================================================*/

let selectedTaxi = null;

let calculatedFare = 0;

let bookingHistory = [];

let currentUserLocation = null;

let pageLoaded = false;

/*==========================================================
        TAXI.JS – PART 1B
        Taxi Search + Fare Calculator
        Taxi Booking Simulation
==========================================================*/

/*==========================================================
                TAXI SEARCH
==========================================================*/

function searchTaxi() {

    if (!taxiSearchForm) return;

    taxiSearchForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const pickup = document.getElementById("pickup")?.value.trim();
        const destination = document.getElementById("destination")?.value.trim();
        const taxiType = document.getElementById("taxiType")?.value;

        if (!pickup || !destination) {

            alert("Please enter pickup and destination.");

            return;

        }

        const availableTaxi = taxiDatabase.find(

            taxi => taxi.type === taxiType

        );

        if (availableTaxi) {

            alert(

                `🚖 ${availableTaxi.name} is available!\n\n` +
                `Seats : ${availableTaxi.seats}\n` +
                `Rate : ₹${availableTaxi.rate}/km`

            );

        } else {

            alert("No taxi available.");

        }

    });

}

/*==========================================================
            LIVE FARE CALCULATOR
==========================================================*/

function calculateFare() {

    if (!calculateFareBtn) return;

    calculateFareBtn.addEventListener("click", function () {

        const distance = Number(distanceInput.value);

        const rate = Number(vehicleType.value);

        if (!distance || distance <= 0) {

            alert("Enter valid distance.");

            return;

        }

        const fare = Math.max(

            TAXI_CONFIG.minimumFare,

            distance * rate

        );

        const gst = fare * TAXI_CONFIG.gst;

        const total = fare + gst;

        calculatedFare = total;

        fareResult.value =

            `${TAXI_CONFIG.currency}${total.toFixed(0)}`;

    });

}

/*==========================================================
            BOOK TAXI BUTTON
==========================================================*/

function initializeBookingButtons() {

    if (!bookTaxiButtons.length) return;

    bookTaxiButtons.forEach(button => {

        button.addEventListener("click", function (e) {

            e.preventDefault();

            const card = this.closest(".taxi-card");

            const taxiName =

                card.querySelector("h3").textContent;

            selectedTaxi = taxiName;

            openBookingDialog();

        });

    });

}

/*==========================================================
            BOOKING DIALOG
==========================================================*/

function openBookingDialog() {

    const passenger = prompt(

        `Booking ${selectedTaxi}\n\nEnter Passenger Name`

    );

    if (!passenger) return;

    const phone = prompt(

        "Enter Mobile Number"

    );

    if (!phone) return;

    confirmBooking(passenger, phone);

}

/*==========================================================
            BOOKING CONFIRMATION
==========================================================*/

async function confirmBooking(name, phone) {
    const token = localStorage.getItem('authToken');
    if (!token) {
        alert('Please login to book a taxi.');
        window.location.href = 'login.html';
        return;
    }

    const fare = calculatedFare || TAXI_CONFIG.minimumFare;
    const details = {
        customer: name,
        phone: phone,
        taxi: selectedTaxi,
        fare: fare
    };

    try {
        const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                type: 'TAXI',
                details: details,
                total_price: fare
            })
        });

        const data = await res.json();
        
        if (res.ok) {
            alert(`✅ Taxi Booked Successfully!\n\nBooking ID : ${data.booking.id}\n\nPassenger : ${name}\n\nTaxi : ${selectedTaxi}\n\nEstimated Fare : ₹${fare}\n\nDriver will contact you shortly.\n\nSupport : ${TAXI_CONFIG.supportNumber}`);
            window.location.href = 'dashboard.html';
        } else {
            alert(`Booking Failed: ${data.error}`);
        }
    } catch (e) {
        console.error(e);
        alert('An error occurred during booking.');
    }
}

/*==========================================================
            TEMPLE PACKAGE BOOKING
==========================================================*/

document.querySelectorAll(".package-card .btn-primary")

.forEach(button=>{

    button.addEventListener("click",function(e){

        e.preventDefault();

        const packageName=

        this.closest(".package-card")

        .querySelector("h3").textContent;

        alert(

            `🛕 ${packageName}

Package selected.

Our travel team will contact you within 5 minutes.`

        );

    });

});

/*==========================================================
            ROUTE CARD CLICK
==========================================================*/

document.querySelectorAll(".route-card")

.forEach(card=>{

    card.addEventListener("click",function(){

        const route=

        this.querySelector("h3").textContent;

        alert(

            "Selected Route\n\n"+route

        );

    });

});

/*==========================================================
            INITIALIZE PART 1B
==========================================================*/

searchTaxi();

calculateFare();

initializeBookingButtons();

/*==========================================================
        TAXI.JS – PART 1C
        FAQ + Newsletter + Back To Top + Loader
==========================================================*/

/*==========================================================
                    FAQ ACCORDION
==========================================================*/

function initializeFAQ() {

    if (!faqButtons.length) return;

    faqButtons.forEach(button => {

        button.addEventListener("click", function () {

            const faqItem = this.parentElement;

            const isActive = faqItem.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(item => {
                item.classList.remove("active");
            });

            if (!isActive) {
                faqItem.classList.add("active");
            }

        });

    });

}

/*==========================================================
                NEWSLETTER SUBSCRIPTION
==========================================================*/

function initializeNewsletter() {

    if (!newsletterForm) return;

    newsletterForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const emailInput = this.querySelector("input[type='email']");

        const email = emailInput.value.trim();

        if (!email) {

            alert("Please enter your email address.");

            return;

        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        alert(
            "🎉 Thank you for subscribing!\n\nYou'll receive taxi offers and travel updates soon."
        );

        this.reset();

    });

}

/*==========================================================
                    BACK TO TOP
==========================================================*/

function initializeBackToTop() {

    if (!backToTop) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            backToTop.style.display = "flex";

        } else {

            backToTop.style.display = "none";

        }

    });

    backToTop.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*==========================================================
                PAGE LOADER
==========================================================*/

function initializeLoader() {

    if (!pageLoader) return;

    window.addEventListener("load", () => {

        setTimeout(() => {

            pageLoader.style.opacity = "0";

            pageLoader.style.visibility = "hidden";

            pageLoader.style.pointerEvents = "none";

            pageLoaded = true;

        }, 700);

    });

}

/*==========================================================
                SCROLL EFFECTS
==========================================================*/

function initializeScrollEffects() {

    const animatedCards = document.querySelectorAll(

        ".taxi-card, .driver-card, .route-card, .package-card, .feature-card, .testimonial-card"

    );

    if (!animatedCards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold: 0.15

        }

    );

    animatedCards.forEach(card => {

        observer.observe(card);

    });

}

/*==========================================================
            INITIALIZE PART 1C
==========================================================*/

initializeFAQ();

initializeNewsletter();

initializeBackToTop();

initializeLoader();

initializeScrollEffects();

/*==========================================================
        TAXI.JS – PART 1D
        GSAP + AOS + Counter Animation
        Complete Page Initialization
==========================================================*/

/*==========================================================
                    AOS INITIALIZATION
==========================================================*/

function initializeAOS() {

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 1000,

            once: true,

            offset: 80,

            easing: "ease-in-out"

        });

    }

}

/*==========================================================
                    GSAP ANIMATIONS
==========================================================*/

function initializeGSAP() {

    if (typeof gsap === "undefined") return;

    gsap.from(".hero-badge", {

        y: -40,

        opacity: 0,

        duration: 1

    });

    gsap.from(".hero-content h1", {

        y: 60,

        opacity: 0,

        duration: 1.2,

        delay: 0.2

    });

    gsap.from(".hero-content p", {

        y: 40,

        opacity: 0,

        duration: 1,

        delay: 0.5

    });

    gsap.from(".taxi-search-box", {

        y: 70,

        opacity: 0,

        duration: 1,

        delay: 0.8

    });

    gsap.from(".hero-buttons", {

        y: 40,

        opacity: 0,

        duration: 1,

        delay: 1

    });

}

/*==========================================================
                ANIMATED COUNTERS
==========================================================*/

function initializeCounters() {

    const counters = document.querySelectorAll(".stat-card h2");

    if (!counters.length) return;

    const observer = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const counter = entry.target;

            const text = counter.textContent;

            const target = parseFloat(text.replace(/[^\d.]/g, ""));

            if (isNaN(target)) return;

            let current = 0;

            const increment = target / 80;

            const timer = setInterval(() => {

                current += increment;

                if (current >= target) {

                    clearInterval(timer);

                    counter.textContent = text;

                    return;

                }

                if (text.includes("★")) {

                    counter.textContent = current.toFixed(1) + "★";

                } else if (text.includes("+")) {

                    counter.textContent = Math.floor(current) + "+";

                } else if (text.includes("×")) {

                    counter.textContent = "24×7";

                } else {

                    counter.textContent = Math.floor(current);

                }

            }, 20);

            observer.unobserve(counter);

        });

    }, {

        threshold: 0.5

    });

    counters.forEach(counter => observer.observe(counter));

}

/*==========================================================
            SMOOTH SECTION SCROLL
==========================================================*/

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        });

    });

}

/*==========================================================
                PAGE INITIALIZATION
==========================================================*/

function initializeTaxiPage() {

    console.log("🚖 Ujjain Trip Planner - Taxi Module Loaded");

    initializeAOS();

    initializeGSAP();

    initializeCounters();

    initializeSmoothScroll();

}

/*==========================================================
                START APPLICATION
==========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initializeTaxiPage();

});
document.addEventListener("DOMContentLoaded", () => {
    const bookBtns = document.querySelectorAll(".book-taxi");
    bookBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const taxiType = e.target.closest(".taxi-card").querySelector("h3").innerText.trim();
            const number = (typeof appConfig !== "undefined") ? appConfig.whatsappNumber : "+917828207972";
            const message = encodeURIComponent(`Hello, I want to book a ${taxiType} taxi in Ujjain.`);
            window.open(`https://wa.me/${number}?text=${message}`, "_blank");
        });
    });
});

