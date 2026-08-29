/*==========================================================
    UJJAIN TRIP PLANNER
    RESTAURANT MODULE
    Part 1A
==========================================================*/

"use strict";

/*==========================================================
    CONFIGURATION
==========================================================*/

const RESTAURANT_CONFIG = {

    currency: "₹",

    defaultRating: 4.5,

    animationDuration: 400,

    newsletterMessage: "Thank you for subscribing!",

    reservationMessage: "Your reservation request has been received.",

    scrollOffset: 120

};

/*==========================================================
    RESTAURANT DATABASE
==========================================================*/

const restaurantDatabase = [

    {
        id: 1,
        name: "Empire Restaurant",
        cuisine: "North Indian",
        category: "family",
        rating: 4.8,
        reviews: 1245,
        price: 600,
        distance: "1.2 km",
        status: "Open",
        vegetarian: true
    },

    {
        id: 2,
        name: "Shree Ganga Restaurant",
        cuisine: "Pure Veg",
        category: "traditional",
        rating: 4.7,
        reviews: 986,
        price: 450,
        distance: "900 m",
        status: "Open",
        vegetarian: true
    },

    {
        id: 3,
        name: "Cafe Aroma",
        cuisine: "Cafe",
        category: "cafe",
        rating: 4.6,
        reviews: 720,
        price: 750,
        distance: "2 km",
        status: "Open",
        vegetarian: false
    },

    {
        id: 4,
        name: "Mahakal Bhojnalaya",
        cuisine: "Traditional",
        category: "veg",
        rating: 4.9,
        reviews: 2150,
        price: 350,
        distance: "300 m",
        status: "Open",
        vegetarian: true
    },

    {
        id: 5,
        name: "Shree South Kitchen",
        cuisine: "South Indian",
        category: "south-indian",
        rating: 4.7,
        reviews: 865,
        price: 450,
        distance: "1.8 km",
        status: "Open",
        vegetarian: true
    },

    {
        id: 6,
        name: "Food Junction",
        cuisine: "Fast Food",
        category: "fast-food",
        rating: 4.6,
        reviews: 942,
        price: 700,
        distance: "2.5 km",
        status: "Open",
        vegetarian: false
    },

    {
        id: 7,
        name: "Sky View Rooftop",
        cuisine: "Luxury Dining",
        category: "rooftop",
        rating: 4.9,
        reviews: 1124,
        price: 1500,
        distance: "3 km",
        status: "Open",
        vegetarian: false
    },

    {
        id: 8,
        name: "Mahakal Sweets",
        cuisine: "Sweets",
        category: "sweets",
        rating: 4.8,
        reviews: 1430,
        price: 300,
        distance: "800 m",
        status: "Open",
        vegetarian: true
    }

];

/*==========================================================
    DOM REFERENCES
==========================================================*/

const RESTAURANT_DOM = {

    searchForm: document.getElementById("restaurantSearchForm"),

    searchInput: document.querySelector(
        '.restaurant-search-box input[type="text"]'
    ),

    cuisineSelect: document.querySelectorAll(
        ".restaurant-search-box select"
    )[0],

    budgetSelect: document.querySelectorAll(
        ".restaurant-search-box select"
    )[1],

    ratingSelect: document.querySelectorAll(
        ".restaurant-search-box select"
    )[2],

    restaurantCards: document.querySelectorAll(
        ".restaurant-card"
    ),

    reserveButtons: document.querySelectorAll(
        ".reserve-table"
    ),

    faqQuestions: document.querySelectorAll(
        ".faq-question"
    ),

    newsletterForm: document.querySelector(
        ".newsletter-form"
    ),

    backToTop: document.getElementById(
        "backToTop"
    ),

    loader: document.getElementById(
        "pageLoader"
    )

};

/*==========================================================
    GLOBAL VARIABLES
==========================================================*/

let filteredRestaurants = [...restaurantDatabase];

let selectedCuisine = "All";

let selectedBudget = "Any";

let selectedRating = "All";

console.log("Restaurant Module Loaded Successfully");

/*==========================================================
    RESTAURANT SEARCH + FILTERS
    Part 1B
==========================================================*/

/*==========================================================
    SEARCH FUNCTION
==========================================================*/

function filterRestaurants() {

    const searchText = RESTAURANT_DOM.searchInput.value
        .trim()
        .toLowerCase();

    const cuisine = RESTAURANT_DOM.cuisineSelect.value;
    const budget = RESTAURANT_DOM.budgetSelect.value;
    const rating = RESTAURANT_DOM.ratingSelect.value;

    filteredRestaurants = restaurantDatabase.filter((restaurant) => {

        /* Search */

        const matchesSearch =
            restaurant.name.toLowerCase().includes(searchText) ||
            restaurant.cuisine.toLowerCase().includes(searchText);

        /* Cuisine */

        let matchesCuisine = true;

        if (cuisine !== "All Cuisines") {

            matchesCuisine =
                restaurant.cuisine === cuisine ||
                restaurant.category === cuisine.toLowerCase();

        }

        /* Budget */

        let matchesBudget = true;

        if (budget === "Under ₹300") {

            matchesBudget = restaurant.price <= 300;

        }

        else if (budget === "₹300 - ₹700") {

            matchesBudget =
                restaurant.price >= 300 &&
                restaurant.price <= 700;

        }

        else if (budget === "₹700 - ₹1500") {

            matchesBudget =
                restaurant.price >= 700 &&
                restaurant.price <= 1500;

        }

        else if (budget === "Luxury Dining") {

            matchesBudget = restaurant.price > 1500;

        }

        /* Rating */

        let matchesRating = true;

        if (rating === "4★ & Above") {

            matchesRating = restaurant.rating >= 4;

        }

        else if (rating === "4.5★ & Above") {

            matchesRating = restaurant.rating >= 4.5;

        }

        else if (rating === "5★") {

            matchesRating = restaurant.rating === 5;

        }

        return (
            matchesSearch &&
            matchesCuisine &&
            matchesBudget &&
            matchesRating
        );

    });

    renderRestaurantCards();

}

/*==========================================================
    CARD RENDERING
==========================================================*/

function renderRestaurantCards() {

    RESTAURANT_DOM.restaurantCards.forEach((card) => {

        const title =
            card.querySelector("h3").textContent;

        const foundRestaurant =
            filteredRestaurants.find(
                (restaurant) =>
                    restaurant.name === title
            );

        if (foundRestaurant) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}

/*==========================================================
    SEARCH FORM
==========================================================*/

if (RESTAURANT_DOM.searchForm) {

    RESTAURANT_DOM.searchForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();

            filterRestaurants();

        }
    );

}

/*==========================================================
    LIVE SEARCH
==========================================================*/

if (RESTAURANT_DOM.searchInput) {

    RESTAURANT_DOM.searchInput.addEventListener(
        "keyup",
        filterRestaurants
    );

}

/*==========================================================
    FILTER EVENTS
==========================================================*/

if (RESTAURANT_DOM.cuisineSelect) {

    RESTAURANT_DOM.cuisineSelect.addEventListener(
        "change",
        filterRestaurants
    );

}

if (RESTAURANT_DOM.budgetSelect) {

    RESTAURANT_DOM.budgetSelect.addEventListener(
        "change",
        filterRestaurants
    );

}

if (RESTAURANT_DOM.ratingSelect) {

    RESTAURANT_DOM.ratingSelect.addEventListener(
        "change",
        filterRestaurants
    );

}

/*==========================================================
    RESET FILTERS
==========================================================*/

function resetRestaurantFilters() {

    RESTAURANT_DOM.searchInput.value = "";

    RESTAURANT_DOM.cuisineSelect.selectedIndex = 0;

    RESTAURANT_DOM.budgetSelect.selectedIndex = 0;

    RESTAURANT_DOM.ratingSelect.selectedIndex = 0;

    filteredRestaurants = [...restaurantDatabase];

    renderRestaurantCards();

}

/*==========================================================
    RESULTS COUNTER
==========================================================*/

function getVisibleRestaurantCount() {

    return filteredRestaurants.length;

}

console.log("Restaurant Search & Filters Initialized");

/*==========================================================
    RESTAURANT MODULE
    Part 1C
==========================================================*/

/*==========================================================
    RESERVE TABLE
==========================================================*/

function initializeReservationButtons() {

    if (!RESTAURANT_DOM.reserveButtons.length) return;

    RESTAURANT_DOM.reserveButtons.forEach((button) => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const card = this.closest(".restaurant-card");

            const restaurantName =
                card.querySelector("h3").textContent;

            const result = confirm(
                `Reserve a table at "${restaurantName}"?`
            );

            if (result) {

                alert(
                    `${RESTAURANT_CONFIG.reservationMessage}\n\nRestaurant: ${restaurantName}\n\nOur team will contact you shortly.`
                );

            }

        });

    });

}

/*==========================================================
    FAQ ACCORDION
==========================================================*/

function initializeFAQ() {

    if (!RESTAURANT_DOM.faqQuestions.length) return;

    RESTAURANT_DOM.faqQuestions.forEach((question) => {

        question.addEventListener("click", function () {

            const answer =
                this.nextElementSibling;

            const icon =
                this.querySelector("i");

            document.querySelectorAll(".faq-answer").forEach((item) => {

                if (item !== answer) {

                    item.style.display = "none";

                }

            });

            document.querySelectorAll(".faq-question i").forEach((item) => {

                if (item !== icon) {

                    item.classList.remove("fa-minus");

                    item.classList.add("fa-plus");

                }

            });

            if (answer.style.display === "block") {

                answer.style.display = "none";

                icon.classList.remove("fa-minus");

                icon.classList.add("fa-plus");

            }

            else {

                answer.style.display = "block";

                icon.classList.remove("fa-plus");

                icon.classList.add("fa-minus");

            }

        });

    });

}

/*==========================================================
    NEWSLETTER
==========================================================*/

function initializeNewsletter() {

    if (!RESTAURANT_DOM.newsletterForm) return;

    RESTAURANT_DOM.newsletterForm.addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            const email =
                this.querySelector("input").value.trim();

            if (email === "") {

                alert("Please enter your email.");

                return;

            }

            alert(RESTAURANT_CONFIG.newsletterMessage);

            this.reset();

        }

    );

}

/*==========================================================
    FOOD GALLERY LIGHTBOX
==========================================================*/

function initializeGallery() {

    const images =
        document.querySelectorAll(".gallery-item img");

    if (!images.length) return;

    const overlay =
        document.createElement("div");

    overlay.id = "galleryLightbox";

    overlay.innerHTML = `

        <span class="lightbox-close">&times;</span>

        <img class="lightbox-image">

    `;

    document.body.appendChild(overlay);

    const lightboxImage =
        overlay.querySelector(".lightbox-image");

    const closeButton =
        overlay.querySelector(".lightbox-close");

    images.forEach((image) => {

        image.style.cursor = "zoom-in";

        image.addEventListener("click", function () {

            overlay.classList.add("active");

            lightboxImage.src = this.src;

            lightboxImage.alt = this.alt;

            document.body.style.overflow = "hidden";

        });

    });

    function closeLightbox() {

        overlay.classList.remove("active");

        document.body.style.overflow = "";

    }

    closeButton.addEventListener(

        "click",

        closeLightbox

    );

    overlay.addEventListener("click", function (event) {

        if (event.target === overlay) {

            closeLightbox();

        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            closeLightbox();

        }

    });

}

/*==========================================================
    INITIALIZE PART 1C
==========================================================*/

initializeReservationButtons();

initializeFAQ();

initializeNewsletter();

initializeGallery();

console.log("Restaurant Interactions Initialized");

/*==========================================================
    RESTAURANT MODULE
    Part 1D
==========================================================*/

/*==========================================================
    PAGE LOADER
==========================================================*/

function initializeLoader() {

    if (!RESTAURANT_DOM.loader) return;

    window.addEventListener("load", function () {

        RESTAURANT_DOM.loader.style.opacity = "0";

        RESTAURANT_DOM.loader.style.visibility = "hidden";

        RESTAURANT_DOM.loader.style.pointerEvents = "none";

    });

}

/*==========================================================
    BACK TO TOP
==========================================================*/

function initializeBackToTop() {

    if (!RESTAURANT_DOM.backToTop) return;

    window.addEventListener("scroll", function () {

        if (window.scrollY > 500) {

            RESTAURANT_DOM.backToTop.classList.add("show");

        }

        else {

            RESTAURANT_DOM.backToTop.classList.remove("show");

        }

    });

    RESTAURANT_DOM.backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/*==========================================================
    SMOOTH SCROLL
==========================================================*/

function initializeSmoothScroll() {

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

        anchor.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            window.scrollTo({

                top: target.offsetTop - 90,

                behavior: "smooth"

            });

        });

    });

}

/*==========================================================
    SIMPLE SCROLL REVEAL
==========================================================*/

function initializeScrollReveal() {

    const elements = document.querySelectorAll(

        ".restaurant-card, .food-card, .gallery-item, .testimonial-card, .cuisine-card"

    );

    if (!elements.length) return;

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform = "translateY(0)";

                }

            });

        },

        {

            threshold: 0.15

        }

    );

    elements.forEach((element) => {

        element.style.opacity = "0";

        element.style.transform = "translateY(40px)";

        element.style.transition =

            "all .7s ease";

        observer.observe(element);

    });

}

/*==========================================================
    GSAP HERO ANIMATION
==========================================================*/

function initializeGSAP() {

    if (typeof gsap === "undefined") return;

    gsap.from(".hero-content", {

        opacity: 0,

        y: 60,

        duration: 1,

        ease: "power3.out"

    });

    gsap.from(".hero-stats .stat-card", {

        opacity: 0,

        y: 40,

        stagger: 0.15,

        delay: 0.4,

        duration: 0.8,

        ease: "power2.out"

    });

}

/*==========================================================
    AOS
==========================================================*/

function initializeAOS() {

    if (typeof AOS === "undefined") return;

    AOS.init({

        duration: 900,

        once: true,

        offset: 120,

        easing: "ease-in-out"

    });

}

/*==========================================================
    COMPLETE INITIALIZATION
==========================================================*/

document.addEventListener("DOMContentLoaded", function () {

    initializeLoader();

    initializeBackToTop();

    initializeSmoothScroll();

    initializeScrollReveal();

    initializeGSAP();

    initializeAOS();

    console.log("Restaurant Module Initialized Successfully");

});