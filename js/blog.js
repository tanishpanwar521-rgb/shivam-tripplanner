/*====================================================
Shivam Trip Planner
BLOG PAGE JAVASCRIPT
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================
    STICKY HEADER
    ==========================================*/

    const header = document.querySelector(".header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.classList.add("sticky");

        } else {

            header.classList.remove("sticky");

        }

    });





    /*==========================================
    LIVE BLOG SEARCH
    ==========================================*/

    const searchInputs = document.querySelectorAll(
        ".search-box input, .sidebar-search input"
    );

    const blogCards = document.querySelectorAll(".blog-card");

    searchInputs.forEach(input => {

        input.addEventListener("keyup", () => {

            const value = input.value.toLowerCase();

            blogCards.forEach(card => {

                const text = card.innerText.toLowerCase();

                if (text.includes(value)) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });





    /*==========================================
    CATEGORY FILTER
    ==========================================*/

    const categoryLinks = document.querySelectorAll(".category-list a");

    categoryLinks.forEach(link => {

        link.addEventListener("click", e => {

            e.preventDefault();

            categoryLinks.forEach(item =>

                item.classList.remove("active")

            );

            link.classList.add("active");

            const category =
                link.textContent.toLowerCase();

            blogCards.forEach(card => {

                const text = card.innerText.toLowerCase();

                if (

                    category.includes("all") ||

                    text.includes(category.split(" ")[0])

                ) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });





    /*==========================================
    NEWSLETTER
    ==========================================*/

    const newsletterForms =
        document.querySelectorAll(".newsletter-form");

    newsletterForms.forEach(form => {

        form.addEventListener("submit", e => {

            e.preventDefault();

            const input =
                form.querySelector("input");

            const email = input.value.trim();

            const regex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (email === "") {

                alert("Please enter your email.");

                return;

            }

            if (!regex.test(email)) {

                alert("Please enter a valid email.");

                return;

            }

            const button =
                form.querySelector("button");

            button.disabled = true;

            button.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

            setTimeout(() => {

                button.innerHTML =
                    '<i class="fas fa-check"></i> Subscribed';

                form.reset();

                alert("Thank you for subscribing!");

                setTimeout(() => {

                    button.innerHTML = "Subscribe";

                    button.disabled = false;

                }, 2000);

            }, 1500);

        });

    });





    /*==========================================
    SCROLL REVEAL
    ==========================================*/

    const revealItems = document.querySelectorAll(

        ".featured-card, .blog-card, .sidebar-widget, .pagination"

    );

    function reveal() {

        const trigger = window.innerHeight - 80;

        revealItems.forEach(item => {

            const top =
                item.getBoundingClientRect().top;

            if (top < trigger) {

                item.classList.add("active-reveal");

            }

        });

    }

    reveal();

    window.addEventListener("scroll", reveal);





    /*==========================================
    PAGINATION DEMO
    ==========================================*/

    const pages =
        document.querySelectorAll(".pagination a");

    pages.forEach(page => {

        page.addEventListener("click", e => {

            e.preventDefault();

            pages.forEach(item =>

                item.classList.remove("active")

            );

            page.classList.add("active");

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    });





    /*==========================================
    READ MORE BUTTON
    ==========================================*/

    const readButtons =
        document.querySelectorAll(".blog-footer a");

    readButtons.forEach(button => {

        button.addEventListener("click", e => {

            e.preventDefault();

            alert(

                "Full blog articles will be available after connecting the backend."

            );

        });

    });





    /*==========================================
    POPULAR POSTS
    ==========================================*/

    const popularPosts =
        document.querySelectorAll(".popular-post");

    popularPosts.forEach(post => {

        post.addEventListener("click", () => {

            alert(

                "This article will open on the detailed blog page."

            );

        });

    });





    /*==========================================
    BACK TO TOP
    ==========================================*/

    const topButton =
        document.createElement("button");

    topButton.className = "back-to-top";

    topButton.innerHTML =
        '<i class="fas fa-arrow-up"></i>';

    document.body.appendChild(topButton);

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            topButton.classList.add("show");

        } else {

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click", () => {

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });





    /*==========================================
    SMOOTH SCROLL
    ==========================================*/

    document.querySelectorAll('a[href^="#"]')

        .forEach(link => {

            link.addEventListener("click", function(e) {

                const target = document.querySelector(

                    this.getAttribute("href")

                );

                if (target) {

                    e.preventDefault();

                    target.scrollIntoView({

                        behavior:"smooth"

                    });

                }

            });

        });





    /*==========================================
    ACTIVE NAVIGATION
    ==========================================*/

    const navLinks =
        document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        if (

            link.getAttribute("href") ===

            window.location.pathname.split("/").pop()

        ) {

            link.classList.add("active");

        }

    });

});


