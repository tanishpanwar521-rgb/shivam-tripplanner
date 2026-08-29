/* ==========================================================
   UJJAIN TRIP PLANNER
   VIP DARSHAN MODULE
   Part 1A
========================================================== */

"use strict";

/* ==========================================================
   CONFIGURATION
========================================================== */

const VIP_CONFIG = {

    currency: "INR",

    animationDuration: 300,

    bookingTimeout: 1200,

    defaultPackage: "VIP Darshan Pass"

};

/* ==========================================================
   PACKAGE DATABASE
========================================================== */

const vipPackages = [

{
    id:1,

    name:"VIP Darshan Pass",

    price:499,

    duration:"30 Minutes",

    category:"vip",

    available:true
},

{
    id:2,

    name:"Bhasma Aarti",

    price:999,

    duration:"2 Hours",

    category:"aarti",

    available:true
},

{
    id:3,

    name:"Rudrabhishek",

    price:2499,

    duration:"90 Minutes",

    category:"puja",

    available:true
},

{
    id:4,

    name:"Premium Spiritual Package",

    price:4999,

    duration:"Full Day",

    category:"premium",

    available:true
}

];

/* ==========================================================
   APPLICATION STATE
========================================================== */

const vipState = {

    selectedPackage:null,

    bookingInProgress:false

};

/* ==========================================================
   DOM REFERENCES
========================================================== */

const VIP_DOM = {

    bookingForm:

        document.getElementById("vipBookingForm"),

    packageButtons:

        document.querySelectorAll(".book-package"),

    faqButtons:

        document.querySelectorAll(".faq-question"),

    newsletter:

        document.querySelector(".newsletter-form"),

    backToTop:

        document.getElementById("backToTop"),

    loader:

        document.getElementById("pageLoader")

};

/* ==========================================================
   DEBUG
========================================================== */

console.log("========================================");

console.log(" VIP DARSHAN MODULE INITIALIZED ");

console.log(" Packages Loaded :", vipPackages.length);

console.log("========================================");

/* ==========================================================
   PART 1B
   Package Selection + Booking Validation
========================================================== */

/* ----------------------------------------------------------
   PACKAGE SELECTION
---------------------------------------------------------- */

VIP_DOM.packageButtons.forEach(button => {

    button.addEventListener("click", function (e) {

        e.preventDefault();

        const card = this.closest(".package-card");

        if (!card) return;

        const packageName = card.querySelector("h3").textContent.trim();

        const selectedPackage = vipPackages.find(pkg =>
            pkg.name === packageName
        );

        if (!selectedPackage) {

            alert("Package not found.");

            return;

        }

        vipState.selectedPackage = selectedPackage;

        document.querySelectorAll(".package-card").forEach(item => {

            item.classList.remove("selected-package");

        });

        card.classList.add("selected-package");

        alert(
            `${selectedPackage.name} selected.\nPrice : ₹${selectedPackage.price}`
        );

        console.log("Selected Package :", selectedPackage);

    });

});

/* ----------------------------------------------------------
   BOOKING FORM VALIDATION
---------------------------------------------------------- */

function validateBookingForm() {

    if (!VIP_DOM.bookingForm) return false;

    const temple =
        VIP_DOM.bookingForm.querySelector("select");

    const date =
        VIP_DOM.bookingForm.querySelector("input[type='date']");

    if (!temple.value) {

        alert("Please select a temple.");

        return false;

    }

    if (!date.value) {

        alert("Please choose a booking date.");

        return false;

    }

    const bookingDate = new Date(date.value);

    const today = new Date();

    today.setHours(0,0,0,0);

    if (bookingDate < today) {

        alert("Booking date cannot be in the past.");

        return false;

    }

    return true;

}

/* ----------------------------------------------------------
   BOOKING SIMULATION
---------------------------------------------------------- */

async function simulateBooking() {
    if (vipState.bookingInProgress) return;

    const token = localStorage.getItem('authToken');
    if (!token) {
        alert('Please login to book a VIP Darshan.');
        window.location.href = 'login.html';
        return;
    }

    vipState.bookingInProgress = true;
    const submitButton = VIP_DOM.bookingForm.querySelector("button");
    const originalText = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    console.log("Booking Started");

    const packageType = VIP_DOM.bookingForm.querySelector("select").value;
    const bookingDate = VIP_DOM.bookingForm.querySelector("input[type='date']").value;

    const details = {
        packageType: packageType,
        date: bookingDate
    };

    let price = 0;
    if (packageType === "Bhasma Aarti") price = 1250;
    else if (packageType === "Shayan Aarti") price = 800;
    else if (packageType === "Special Darshan Pass") price = 500;
    else price = 250; // Fallback

    try {
        const res = await fetch('/api/bookings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                type: 'VIP_DARSHAN',
                details: details,
                total_price: price
            })
        });

        const data = await res.json();
        
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
        vipState.bookingInProgress = false;

        if (res.ok) {
            alert(`🎉 VIP Darshan Booked Successfully!\n\nBooking ID: ${data.booking.id}\nPackage: ${packageType}\nDate: ${bookingDate}\n\nConfirmation will be sent shortly.`);
            VIP_DOM.bookingForm.reset();
            window.location.href = 'dashboard.html';
        } else {
            alert(`Booking Failed: ${data.error}`);
        }
    } catch (e) {
        console.error(e);
        submitButton.disabled = false;
        submitButton.innerHTML = originalText;
        vipState.bookingInProgress = false;
        alert('An error occurred during booking.');
    }
}

/* ----------------------------------------------------------
   FORM SUBMIT
---------------------------------------------------------- */

if (VIP_DOM.bookingForm) {

    VIP_DOM.bookingForm.addEventListener(

        "submit",

        function (e) {

            e.preventDefault();

            if (!validateBookingForm()) {

                return;

            }

            simulateBooking();

        }

    );

}

/* ==========================================================
   PART 1C
   FAQ Accordion + Newsletter + Back To Top
========================================================== */

/* ----------------------------------------------------------
   FAQ ACCORDION
---------------------------------------------------------- */

if (VIP_DOM.faqButtons.length > 0) {

    VIP_DOM.faqButtons.forEach(button => {

        button.addEventListener("click", function () {

            const answer = this.nextElementSibling;

            const icon = this.querySelector("i");

            // Close all other FAQs
            VIP_DOM.faqButtons.forEach(item => {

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

/* ----------------------------------------------------------
   NEWSLETTER SUBSCRIPTION
---------------------------------------------------------- */

if (VIP_DOM.newsletter) {

    VIP_DOM.newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        const emailInput = this.querySelector("input[type='email']");

        const email = emailInput.value.trim();

        if (!email) {

            alert("Please enter your email address.");

            return;

        }

        const emailPattern =

            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email address.");

            return;

        }

        alert("🎉 Thank you for subscribing!");

        emailInput.value = "";

        console.log("Newsletter Subscriber :", email);

    });

}

/* ----------------------------------------------------------
   BACK TO TOP BUTTON
---------------------------------------------------------- */

window.addEventListener("scroll", function () {

    if (!VIP_DOM.backToTop) return;

    if (window.scrollY > 500) {

        VIP_DOM.backToTop.classList.add("show");

    } else {

        VIP_DOM.backToTop.classList.remove("show");

    }

});

if (VIP_DOM.backToTop) {

    VIP_DOM.backToTop.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================================
   PART 1D
   Page Initialization + Loader + Scroll Effects
========================================================== */

/* ----------------------------------------------------------
   PAGE LOADER
---------------------------------------------------------- */

function hidePageLoader() {

    if (!VIP_DOM.loader) return;

    VIP_DOM.loader.style.opacity = "0";

    setTimeout(() => {

        VIP_DOM.loader.style.display = "none";

    }, 500);

}

/* ----------------------------------------------------------
   SCROLL ANIMATIONS
---------------------------------------------------------- */

function initializeScrollEffects() {

    const cards = document.querySelectorAll(

        ".package-card, .process-card, .document-card, .guideline-card, .official-card, .contact-card"

    );

    cards.forEach((card, index) => {

        card.style.transition = "all .6s ease";

        card.style.transitionDelay = `${index * 0.05}s`;

    });

}

/* ----------------------------------------------------------
   BUTTON HOVER EFFECTS
---------------------------------------------------------- */

function initializeButtonEffects() {

    const buttons = document.querySelectorAll(

        ".btn-primary, .btn-outline, .book-package, .search-btn"

    );

    buttons.forEach(button => {

        button.addEventListener("mouseenter", function () {

            this.style.transform = "translateY(-4px)";

        });

        button.addEventListener("mouseleave", function () {

            this.style.transform = "";

        });

    });

}

/* ----------------------------------------------------------
   GSAP ANIMATIONS
---------------------------------------------------------- */

function initializeGSAP() {

    if (typeof gsap === "undefined") return;

    gsap.from(".hero-content", {

        y: 80,

        opacity: 0,

        duration: 1.2,

        ease: "power3.out"

    });

    gsap.from(".hero-stats .stat-card", {

        y: 40,

        opacity: 0,

        duration: 0.8,

        stagger: 0.15,

        delay: 0.4

    });

}

/* ----------------------------------------------------------
   AOS INITIALIZATION
---------------------------------------------------------- */

function initializeAOS() {

    if (typeof AOS === "undefined") return;

    AOS.refresh();

}

/* ----------------------------------------------------------
   PAGE INITIALIZATION
---------------------------------------------------------- */

function initializeVIPPage() {

    console.log("=========================================");

    console.log(" UJJAIN TRIP PLANNER");

    console.log(" VIP DARSHAN MODULE");

    console.log(" Frontend Initialized Successfully");

    console.log("=========================================");

    initializeScrollEffects();

    initializeButtonEffects();

    initializeGSAP();

    initializeAOS();

    hidePageLoader();

}

/* ----------------------------------------------------------
   DOM READY
---------------------------------------------------------- */

document.addEventListener(

    "DOMContentLoaded",

    function () {

        initializeVIPPage();

    }

);

/* ----------------------------------------------------------
   WINDOW LOAD
---------------------------------------------------------- */

window.addEventListener(

    "load",

    function () {

        console.log("✔ VIP Darshan Page Loaded Successfully");

        hidePageLoader();

    }

);