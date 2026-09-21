/* ==========================================================
   Shivam Trip Planner
   TEMPLES MODULE
   Part 1A
========================================================== */

"use strict";

/* ==========================================================
   CONFIGURATION
========================================================== */

const TEMPLE_CONFIG = {

    defaultCategory: "all",

    animationDuration: 300,

    searchDelay: 250,

    mapZoom: 13,

    defaultTemple: "Mahakaleshwar"

};

/* ==========================================================
   TEMPLE DATABASE
========================================================== */

const templeDatabase = [

{
    id:1,

    name:"Mahakaleshwar Jyotirlinga",

    category:"jyotirlinga",

    location:"Mahakal Marg",

    distance:"0 km",

    rating:4.9,

    open:"04:00 AM",

    close:"11:00 PM",

    image:"assets/images/temples/mahakaleshwar.jpg"
},

{
    id:2,

    name:"Kal Bhairav Temple",

    category:"shiva",

    location:"Bhairavgarh",

    distance:"6 km",

    rating:4.8,

    open:"05:00 AM",

    close:"09:00 PM",

    image:"assets/images/temples/kalbhairav.jpg"
},

{
    id:3,

    name:"Harsiddhi Temple",

    category:"shakti",

    location:"Near Mahakal",

    distance:"700 m",

    rating:4.8,

    open:"05:30 AM",

    close:"10:00 PM",

    image:"assets/images/temples/harsiddhi.jpg"
},

{
    id:4,

    name:"Mangalnath Temple",

    category:"shiva",

    location:"Mangalnath Road",

    distance:"4 km",

    rating:4.7,

    open:"05:00 AM",

    close:"09:30 PM",

    image:"assets/images/temples/mangalnath.jpg"
},

{
    id:5,

    name:"Chintaman Ganesh",

    category:"ganesh",

    location:"Chintaman Road",

    distance:"7 km",

    rating:4.8,

    open:"05:30 AM",

    close:"10:00 PM",

    image:"assets/images/temples/chintaman.jpg"
},

{
    id:6,

    name:"Gadkalika Mata",

    category:"shakti",

    location:"Gadkalika",

    distance:"4 km",

    rating:4.7,

    open:"05:00 AM",

    close:"09:00 PM",

    image:"assets/images/temples/gadkalika.jpg"
},

{
    id:7,

    name:"Sandipani Ashram",

    category:"ashram",

    location:"Mangalnath Road",

    distance:"5 km",

    rating:4.8,

    open:"06:00 AM",

    close:"08:00 PM",

    image:"assets/images/temples/sandipani.jpg"
},

{
    id:8,

    name:"ISKCON Ujjain",

    category:"iskcon",

    location:"Nanakheda",

    distance:"6 km",

    rating:4.9,

    open:"04:30 AM",

    close:"09:00 PM",

    image:"assets/images/temples/iskcon.jpg"
}

];

/* ==========================================================
   APPLICATION STATE
========================================================== */

const templeState = {

    temples:[...templeDatabase],

    filteredTemples:[...templeDatabase],

    category:"all",

    search:""

};

/* ==========================================================
   DOM REFERENCES
========================================================== */

const TEMPLE_DOM = {

    searchForm:

        document.getElementById("templeSearchForm"),

    searchInput:

        document.querySelector(".temple-search-box input"),

    categorySelect:

        document.querySelector(".temple-search-box select"),

    templeCards:

        document.querySelectorAll(".temple-card"),

    faqButtons:

        document.querySelectorAll(".faq-question"),

    newsletter:

        document.querySelector(".newsletter-form"),

    backToTop:

        document.getElementById("backToTop"),

    loader:

        document.getElementById("pageLoader"),

    map:

        document.getElementById("templeMap")

};

/* ==========================================================
   DEBUG
========================================================== */

console.log("====================================");

console.log(" TEMPLES MODULE INITIALIZED ");

console.log(" Temples Loaded :", templeDatabase.length);

console.log("====================================");

/* ==========================================================
   PART 1B
   Temple Search + Category Filter
========================================================== */

/* ----------------------------------------------------------
   Get all existing temple cards
---------------------------------------------------------- */

const templeCards = document.querySelectorAll(".temple-card");

/* ----------------------------------------------------------
   Search Function
---------------------------------------------------------- */

function filterTemples() {

    const searchText = TEMPLE_DOM.searchInput
        ? TEMPLE_DOM.searchInput.value.toLowerCase().trim()
        : "";

    const category = TEMPLE_DOM.categorySelect
        ? TEMPLE_DOM.categorySelect.value.toLowerCase()
        : "all";

    let visibleCount = 0;

    templeCards.forEach(card => {

        const title =
            card.querySelector("h3")
            ? card.querySelector("h3").textContent.toLowerCase()
            : "";

        const badge =
            card.querySelector(".temple-badge")
            ? card.querySelector(".temple-badge").textContent.toLowerCase()
            : "";

        const matchesSearch =
            title.includes(searchText);

        const matchesCategory =
            category === "all" ||
            badge.includes(category);

        if (matchesSearch && matchesCategory) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    console.log("Visible Temples :", visibleCount);

}

/* ----------------------------------------------------------
   Search Form
---------------------------------------------------------- */

if (TEMPLE_DOM.searchForm) {

    TEMPLE_DOM.searchForm.addEventListener(

        "submit",

        function(e){

            e.preventDefault();

            filterTemples();

        }

    );

}

/* ----------------------------------------------------------
   Live Search
---------------------------------------------------------- */

if (TEMPLE_DOM.searchInput) {

    TEMPLE_DOM.searchInput.addEventListener(

        "input",

        filterTemples

    );

}

/* ----------------------------------------------------------
   Category Filter
---------------------------------------------------------- */

if (TEMPLE_DOM.categorySelect) {

    TEMPLE_DOM.categorySelect.addEventListener(

        "change",

        filterTemples

    );

}

/* ----------------------------------------------------------
   Reset Filters
---------------------------------------------------------- */

function resetTempleFilters(){

    if(TEMPLE_DOM.searchInput){

        TEMPLE_DOM.searchInput.value = "";

    }

    if(TEMPLE_DOM.categorySelect){

        TEMPLE_DOM.categorySelect.selectedIndex = 0;

    }

    filterTemples();

}

/* ----------------------------------------------------------
   Initial Load
---------------------------------------------------------- */

document.addEventListener(

    "DOMContentLoaded",

    function(){

        filterTemples();

    }

);

/* ==========================================================
   PART 1C
   FAQ Accordion
========================================================== */

if (TEMPLE_DOM.faqButtons.length > 0) {

    TEMPLE_DOM.faqButtons.forEach(button => {

        button.addEventListener("click", function () {

            const answer = this.nextElementSibling;

            const icon = this.querySelector("i");

            // Close other FAQs
            TEMPLE_DOM.faqButtons.forEach(item => {

                if (item !== this) {

                    item.nextElementSibling.style.display = "none";

                    const otherIcon = item.querySelector("i");

                    if (otherIcon) {

                        otherIcon.classList.remove("fa-minus");
                        otherIcon.classList.add("fa-plus");

                    }

                }

            });

            // Toggle current FAQ
            if (answer.style.display === "block") {

                answer.style.display = "none";

                if (icon) {

                    icon.classList.remove("fa-minus");
                    icon.classList.add("fa-plus");

                }

            } else {

                answer.style.display = "block";

                if (icon) {

                    icon.classList.remove("fa-plus");
                    icon.classList.add("fa-minus");

                }

            }

        });

    });

}

/* ==========================================================
   NEWSLETTER
========================================================== */

if (TEMPLE_DOM.newsletter) {

    TEMPLE_DOM.newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = this.querySelector("input");

        if (!email.value.trim()) {

            alert("Please enter your email address.");

            return;

        }

        const emailRegex =

            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email.value)) {

            alert("Please enter a valid email.");

            return;

        }

        alert("Thank you for subscribing!");

        email.value = "";

    });

}

/* ==========================================================
   BACK TO TOP BUTTON
========================================================== */

window.addEventListener("scroll", function () {

    if (!TEMPLE_DOM.backToTop) return;

    if (window.scrollY > 500) {

        TEMPLE_DOM.backToTop.classList.add("show");

    } else {

        TEMPLE_DOM.backToTop.classList.remove("show");

    }

});

if (TEMPLE_DOM.backToTop) {

    TEMPLE_DOM.backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================================
   PART 1D
   Temple Map + Aarti Status + Page Initialization
========================================================== */

/* ----------------------------------------------------------
   TEMPLE MAP
---------------------------------------------------------- */

function initializeTempleMap() {

    if (!TEMPLE_DOM.map) return;

    console.log("Temple Map Initialized");

    // Placeholder until Google Maps API is integrated
    TEMPLE_DOM.map.setAttribute(
        "data-status",
        "ready"
    );

}

/* ----------------------------------------------------------
   AARTI STATUS
---------------------------------------------------------- */

function updateAartiStatus() {

    const now = new Date();

    const hour = now.getHours();

    let status = "";

    if (hour >= 4 && hour < 6) {

        status = "🟢 Bhasma Aarti is in progress";

    }

    else if (hour >= 6 && hour < 12) {

        status = "🟢 Morning Darshan Open";

    }

    else if (hour >= 12 && hour < 17) {

        status = "🟢 Afternoon Darshan Open";

    }

    else if (hour >= 17 && hour < 21) {

        status = "🟢 Evening Aarti Time";

    }

    else {

        status = "🔴 Temple Closed";

    }

    console.log(status);

}

/* ----------------------------------------------------------
   LOADER
---------------------------------------------------------- */

function hideTempleLoader() {

    if (!TEMPLE_DOM.loader) return;

    TEMPLE_DOM.loader.style.opacity = "0";

    setTimeout(() => {

        TEMPLE_DOM.loader.style.display = "none";

    }, 500);

}

/* ----------------------------------------------------------
   SCROLL ANIMATION
---------------------------------------------------------- */

function initializeScrollEffects() {

    const cards = document.querySelectorAll(

        ".temple-card, .festival-card, .aarti-card, .info-card"

    );

    cards.forEach((card, index) => {

        card.style.transition =
            "all .6s ease";

        card.style.transitionDelay =
            `${index * 0.05}s`;

    });

}

/* ----------------------------------------------------------
   PAGE INITIALIZATION
---------------------------------------------------------- */

function initializeTemplesPage() {

    console.log("======================================");

    console.log(" Shivam Trip Planner");

    console.log(" Temples Module Loaded");

    console.log(" Frontend Version");

    console.log("======================================");

    initializeTempleMap();

    updateAartiStatus();

    initializeScrollEffects();

    hideTempleLoader();

}

/* ----------------------------------------------------------
   DOM READY
---------------------------------------------------------- */

document.addEventListener(

    "DOMContentLoaded",

    function () {

        initializeTemplesPage();

    }

);

/* ----------------------------------------------------------
   UPDATE AARTI STATUS EVERY MINUTE
---------------------------------------------------------- */

setInterval(

    updateAartiStatus,

    60000

);

/* ----------------------------------------------------------
   WINDOW LOAD
---------------------------------------------------------- */

window.addEventListener(

    "load",

    function () {

        console.log(

            "✔ Temples Page Loaded Successfully"

        );

    }

);