/*====================================================
    Shivam Trip Planner
    GALLERY JAVASCRIPT
====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=========================================
        GALLERY FILTER
    =========================================*/

    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = document.querySelectorAll(".gallery-item");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            const filter = button.dataset.filter;

            galleryItems.forEach(item => {

                if (filter === "all") {

                    item.style.display = "block";

                    setTimeout(() => {

                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";

                    }, 100);

                } else {

                    if (item.classList.contains(filter)) {

                        item.style.display = "block";

                        setTimeout(() => {

                            item.style.opacity = "1";
                            item.style.transform = "scale(1)";

                        }, 100);

                    } else {

                        item.style.opacity = "0";
                        item.style.transform = "scale(.8)";

                        setTimeout(() => {

                            item.style.display = "none";

                        }, 300);

                    }

                }

            });

        });

    });





    /*=========================================
            LIGHTBOX
    =========================================*/

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-img");
    const closeButton = document.querySelector(".close-lightbox");

    galleryItems.forEach(item => {

        const image = item.querySelector("img");

        image.addEventListener("click", () => {

            lightbox.style.display = "flex";

            lightboxImage.src = image.src;
            lightboxImage.alt = image.alt;

            document.body.style.overflow = "hidden";

        });

    });

    closeButton.addEventListener("click", () => {

        lightbox.style.display = "none";

        document.body.style.overflow = "auto";

    });

    lightbox.addEventListener("click", e => {

        if (e.target === lightbox) {

            lightbox.style.display = "none";

            document.body.style.overflow = "auto";

        }

    });





    /*=========================================
            ESC KEY
    =========================================*/

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") {

            lightbox.style.display = "none";

            document.body.style.overflow = "auto";

        }

    });





    /*=========================================
        LOAD MORE BUTTON
    =========================================*/

    const loadButton = document.getElementById("loadMoreBtn");

    if (loadButton) {

        loadButton.addEventListener("click", () => {

            loadButton.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Loading...';

            loadButton.disabled = true;

            setTimeout(() => {

                alert(
                    "More gallery images will be available in the next update."
                );

                loadButton.innerHTML =
                    '<i class="fas fa-check"></i> All Photos Loaded';

            }, 1500);

        });

    }





    /*=========================================
            SCROLL REVEAL
    =========================================*/

    const revealElements = document.querySelectorAll(

        ".gallery-item, .highlight-card, .video-card"

    );

    function revealOnScroll() {

        const windowHeight = window.innerHeight;

        revealElements.forEach(element => {

            const top = element.getBoundingClientRect().top;

            if (top < windowHeight - 100) {

                element.classList.add("active-reveal");

            }

        });

    }

    revealOnScroll();

    window.addEventListener("scroll", revealOnScroll);





    /*=========================================
        VIDEO PLAY BUTTON
    =========================================*/

    const videoCards = document.querySelectorAll(".video-card");

    videoCards.forEach(card => {

        card.addEventListener("click", () => {

            alert(
                "Video player will be connected in the backend version."
            );

        });

    });





    /*=========================================
        NEWSLETTER
    =========================================*/

    const newsletter = document.querySelector(".newsletter-form");

    if (newsletter) {

        newsletter.addEventListener("submit", e => {

            e.preventDefault();

            const email = newsletter.querySelector("input");

            if (email.value.trim() === "") {

                alert("Please enter your email.");

                return;

            }

            const regex =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!regex.test(email.value)) {

                alert("Please enter a valid email address.");

                return;

            }

            const button =
                newsletter.querySelector("button");

            button.disabled = true;

            button.innerHTML =
                '<i class="fas fa-spinner fa-spin"></i> Subscribing...';

            setTimeout(() => {

                button.innerHTML =
                    '<i class="fas fa-check"></i> Subscribed';

                alert(
                    "Thank you for subscribing!"
                );

                newsletter.reset();

                setTimeout(() => {

                    button.innerHTML = "Subscribe";

                    button.disabled = false;

                }, 2500);

            }, 1500);

        });

    }





    /*=========================================
            SMOOTH SCROLL
    =========================================*/

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(e) {

            const target = document.querySelector(

                this.getAttribute("href")

            );

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });





    /*=========================================
        IMAGE HOVER EFFECT
    =========================================*/

    galleryItems.forEach(item => {

        item.addEventListener("mouseenter", () => {

            item.style.transition = ".4s";

            item.style.transform = "translateY(-8px)";

        });

        item.addEventListener("mouseleave", () => {

            item.style.transform = "translateY(0)";

        });

    });





    /*=========================================
            PRELOADER (OPTIONAL)
    =========================================*/

    window.addEventListener("load", () => {

        document.body.classList.add("loaded");

    });

});