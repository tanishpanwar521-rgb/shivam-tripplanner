/*=========================================================
    UJJAIN TRIP PLANNER
    slider.js

    PART 1A
    HERO SLIDER FOUNDATION
=========================================================*/

"use strict";

/*=========================================================
    HERO SLIDER
=========================================================*/

const HeroSlider = {

    /*=====================================================
        CONFIGURATION
    =====================================================*/

    config: {

        autoplay: true,
        interval: 5000,
        transitionSpeed: 700,
        pauseOnHover: true,
        swipeThreshold: 60

    },

    /*=====================================================
        DOM ELEMENTS
    =====================================================*/

    elements: {

        slider: null,
        slides: [],
        nextBtn: null,
        prevBtn: null,
        dotsContainer: null,
        dots: []

    },

    currentSlide: 0,

    timer: null,

    touchStartX: 0,

    touchEndX: 0,

    isAnimating: false,

    /*=====================================================
        INITIALIZE
    =====================================================*/

    init() {

        this.cacheDOM();

        if (!this.elements.slider) return;

        this.createDots();

        this.showSlide(0);

        this.bindEvents();

        this.startAutoplay();

        console.log("Hero Slider Initialized");

    },

    /*=====================================================
        CACHE DOM
    =====================================================*/

    cacheDOM() {

        this.elements.slider =

            document.querySelector(".hero-slider");

        if (!this.elements.slider) return;

        this.elements.slides =

            [...this.elements.slider.querySelectorAll(".slide")];

        this.elements.nextBtn =

            this.elements.slider.querySelector(".slider-next");

        this.elements.prevBtn =

            this.elements.slider.querySelector(".slider-prev");

        this.elements.dotsContainer =

            this.elements.slider.querySelector(".slider-dots");

    },

    /*=====================================================
        CREATE DOTS
    =====================================================*/

    createDots() {

        if (!this.elements.dotsContainer) return;

        this.elements.dotsContainer.innerHTML = "";

        this.elements.slides.forEach((slide, index) => {

            const dot = document.createElement("button");

            dot.className = "slider-dot";

            dot.type = "button";

            dot.dataset.index = index;

            this.elements.dotsContainer.appendChild(dot);

        });

        this.elements.dots =

            [...this.elements.dotsContainer.querySelectorAll(".slider-dot")];

    },

    /*=====================================================
        SHOW SLIDE
    =====================================================*/

    showSlide(index) {

        if (this.isAnimating) return;

        this.isAnimating = true;

        if (index < 0) {

            index = this.elements.slides.length - 1;

        }

        if (index >= this.elements.slides.length) {

            index = 0;

        }

        this.elements.slides.forEach(slide => {

            slide.classList.remove("active");

        });

        this.elements.dots.forEach(dot => {

            dot.classList.remove("active");

        });

        this.elements.slides[index].classList.add("active");

        if (this.elements.dots[index]) {

            this.elements.dots[index].classList.add("active");

        }

        this.currentSlide = index;

        setTimeout(() => {

            this.isAnimating = false;

        }, this.config.transitionSpeed);

    }

};

/*=========================================================
    DOM READY
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    HeroSlider.init();

});

/*=========================================================
    END OF PART 1A
=========================================================*/

/*=========================================================
    PART 1B
    AUTOPLAY & NAVIGATION CONTROLS
=========================================================*/

Object.assign(HeroSlider, {

    /*=====================================================
        EVENT BINDINGS
    =====================================================*/

    bindEvents() {

        const {

            nextBtn,
            prevBtn,
            slider,
            dots

        } = this.elements;

        /*---------------------------------------------
            NEXT BUTTON
        ---------------------------------------------*/

        if (nextBtn) {

            nextBtn.addEventListener("click", () => {

                this.nextSlide();

            });

        }

        /*---------------------------------------------
            PREVIOUS BUTTON
        ---------------------------------------------*/

        if (prevBtn) {

            prevBtn.addEventListener("click", () => {

                this.prevSlide();

            });

        }

        /*---------------------------------------------
            DOTS
        ---------------------------------------------*/

        dots.forEach(dot => {

            dot.addEventListener("click", () => {

                this.goToSlide(

                    Number(dot.dataset.index)

                );

            });

        });

        /*---------------------------------------------
            PAUSE ON HOVER
        ---------------------------------------------*/

        if (slider && this.config.pauseOnHover) {

            slider.addEventListener("mouseenter", () => {

                this.stopAutoplay();

            });

            slider.addEventListener("mouseleave", () => {

                this.startAutoplay();

            });

        }

    },

    /*=====================================================
        NEXT SLIDE
    =====================================================*/

    nextSlide() {

        this.showSlide(

            this.currentSlide + 1

        );

    },

    /*=====================================================
        PREVIOUS SLIDE
    =====================================================*/

    prevSlide() {

        this.showSlide(

            this.currentSlide - 1

        );

    },

    /*=====================================================
        GO TO SLIDE
    =====================================================*/

    goToSlide(index) {

        this.showSlide(index);

        this.restartAutoplay();

    },

    /*=====================================================
        AUTOPLAY
    =====================================================*/

    startAutoplay() {

        if (!this.config.autoplay) return;

        this.stopAutoplay();

        this.timer = setInterval(() => {

            this.nextSlide();

        }, this.config.interval);

    },

    /*=====================================================
        STOP AUTOPLAY
    =====================================================*/

    stopAutoplay() {

        if (this.timer) {

            clearInterval(this.timer);

            this.timer = null;

        }

    },

    /*=====================================================
        RESTART AUTOPLAY
    =====================================================*/

    restartAutoplay() {

        this.stopAutoplay();

        this.startAutoplay();

    }

});

/*=========================================================
    END OF PART 1B
=========================================================*/

/*=========================================================
    PART 1C
    TOUCH SWIPE • KEYBOARD • ACCESSIBILITY
=========================================================*/

Object.assign(HeroSlider, {

    /*=====================================================
        EXTENDED EVENTS
    =====================================================*/

    bindAdvancedEvents() {

        const slider = this.elements.slider;

        if (!slider) return;

        /*---------------------------------------------
            TOUCH START
        ---------------------------------------------*/

        slider.addEventListener("touchstart", (event) => {

            this.touchStartX = event.changedTouches[0].clientX;

        }, { passive: true });

        /*---------------------------------------------
            TOUCH END
        ---------------------------------------------*/

        slider.addEventListener("touchend", (event) => {

            this.touchEndX = event.changedTouches[0].clientX;

            this.handleSwipe();

        }, { passive: true });

        /*---------------------------------------------
            KEYBOARD
        ---------------------------------------------*/

        document.addEventListener("keydown", (event) => {

            switch (event.key) {

                case "ArrowLeft":

                    this.prevSlide();

                    break;

                case "ArrowRight":

                    this.nextSlide();

                    break;

                case "Home":

                    this.goToSlide(0);

                    break;

                case "End":

                    this.goToSlide(

                        this.elements.slides.length - 1

                    );

                    break;

            }

        });

        /*---------------------------------------------
            PAGE VISIBILITY
        ---------------------------------------------*/

        document.addEventListener(

            "visibilitychange",

            () => {

                if (document.hidden) {

                    this.stopAutoplay();

                } else {

                    this.startAutoplay();

                }

            }

        );

        /*---------------------------------------------
            WINDOW FOCUS
        ---------------------------------------------*/

        window.addEventListener("focus", () => {

            this.startAutoplay();

        });

        window.addEventListener("blur", () => {

            this.stopAutoplay();

        });

    },

    /*=====================================================
        HANDLE SWIPE
    =====================================================*/

    handleSwipe() {

        const distance =

            this.touchEndX - this.touchStartX;

        if (

            Math.abs(distance) <

            this.config.swipeThreshold

        ) {

            return;

        }

        if (distance > 0) {

            this.prevSlide();

        } else {

            this.nextSlide();

        }

    },

    /*=====================================================
        ACCESSIBILITY
    =====================================================*/

    initAccessibility() {

        this.elements.slides.forEach(

            (slide, index) => {

                slide.setAttribute(

                    "role",

                    "group"

                );

                slide.setAttribute(

                    "aria-roledescription",

                    "slide"

                );

                slide.setAttribute(

                    "aria-label",

                    `Slide ${index + 1} of ${this.elements.slides.length}`

                );

            }

        );

        this.elements.dots.forEach(

            (dot, index) => {

                dot.setAttribute(

                    "aria-label",

                    `Go to slide ${index + 1}`

                );

            }

        );

    }

});

/*=========================================================
    UPDATE INITIALIZATION
=========================================================*/

const previousSliderInit = HeroSlider.init.bind(HeroSlider);

HeroSlider.init = function () {

    previousSliderInit();

    this.bindAdvancedEvents();

    this.initAccessibility();

};

/*=========================================================
    END OF PART 1C
=========================================================*/

/*=========================================================
    PART 2A
    PREMIUM SLIDE TRANSITIONS & EFFECTS
=========================================================*/

Object.assign(HeroSlider, {

    /*=====================================================
        ENHANCED SHOW SLIDE
    =====================================================*/

    showSlide(index) {

        if (this.isAnimating) return;

        this.isAnimating = true;

        if (index < 0) {

            index = this.elements.slides.length - 1;

        }

        if (index >= this.elements.slides.length) {

            index = 0;

        }

        const previousSlide =

            this.elements.slides[this.currentSlide];

        const nextSlide =

            this.elements.slides[index];

        /*---------------------------------------------
            RESET PREVIOUS
        ---------------------------------------------*/

        if (previousSlide) {

            previousSlide.classList.remove(

                "active",
                "zoom-effect",
                "content-animate"

            );

        }

        /*---------------------------------------------
            RESET DOTS
        ---------------------------------------------*/

        this.elements.dots.forEach(dot => {

            dot.classList.remove("active");

        });

        /*---------------------------------------------
            ACTIVATE NEW SLIDE
        ---------------------------------------------*/

        nextSlide.classList.add("active");

        requestAnimationFrame(() => {

            nextSlide.classList.add(

                "zoom-effect"

            );

            nextSlide.classList.add(

                "content-animate"

            );

        });

        if (this.elements.dots[index]) {

            this.elements.dots[index]

                .classList.add("active");

        }

        this.currentSlide = index;

        this.updateProgress();

        this.animateSlideContent(nextSlide);

        setTimeout(() => {

            this.isAnimating = false;

        }, this.config.transitionSpeed);

    },

    /*=====================================================
        CONTENT ANIMATION
    =====================================================*/

    animateSlideContent(slide) {

        const elements = slide.querySelectorAll(

            ".hero-subtitle," +
            ".hero-title," +
            ".hero-description," +
            ".hero-buttons," +
            ".hero-stats"

        );

        elements.forEach((element, index) => {

            element.style.animation = "none";

            void element.offsetWidth;

            element.style.animation =

                `fadeUp .8s ease forwards`;

            element.style.animationDelay =

                `${index * 0.15}s`;

        });

    },

    /*=====================================================
        PROGRESS BAR
    =====================================================*/

    updateProgress() {

        const progress =

            document.querySelector(

                ".slider-progress"

            );

        if (!progress) return;

        progress.style.transition = "none";

        progress.style.width = "0%";

        requestAnimationFrame(() => {

            progress.style.transition =

                `width ${this.config.interval}ms linear`;

            progress.style.width = "100%";

        });

    },

    /*=====================================================
        RESET PROGRESS
    =====================================================*/

    resetProgress() {

        const progress =

            document.querySelector(

                ".slider-progress"

            );

        if (!progress) return;

        progress.style.transition = "none";

        progress.style.width = "0%";

    }

});

/*=========================================================
    RESTART PROGRESS ON AUTOPLAY
=========================================================*/

const originalStartAutoplay = HeroSlider.startAutoplay.bind(HeroSlider);

HeroSlider.startAutoplay = function () {

    this.resetProgress();

    this.updateProgress();

    originalStartAutoplay();

};

/*=========================================================
    END OF PART 2A
=========================================================*/

/*=========================================================
    PART 2B
    PARALLAX • DRAG SUPPORT • PERFORMANCE
=========================================================*/

Object.assign(HeroSlider, {

    /*=====================================================
        PARALLAX EFFECT
    =====================================================*/

    initParallax() {

        const slider = this.elements.slider;

        if (!slider) return;

        slider.addEventListener("mousemove", (event) => {

            if (window.innerWidth < 992) return;

            const activeSlide =

                this.elements.slides[this.currentSlide];

            if (!activeSlide) return;

            const image = activeSlide.querySelector(

                ".slide-image"

            );

            if (!image) return;

            const rect = slider.getBoundingClientRect();

            const x =

                (event.clientX - rect.left) / rect.width;

            const y =

                (event.clientY - rect.top) / rect.height;

            const moveX = (x - 0.5) * 20;
            const moveY = (y - 0.5) * 20;

            image.style.transform =

                `scale(1.08) translate(${moveX}px, ${moveY}px)`;

        });

        slider.addEventListener("mouseleave", () => {

            const activeSlide =

                this.elements.slides[this.currentSlide];

            if (!activeSlide) return;

            const image = activeSlide.querySelector(

                ".slide-image"

            );

            if (!image) return;

            image.style.transform =

                "scale(1.05) translate(0,0)";

        });

    },

    /*=====================================================
        DRAG SUPPORT
    =====================================================*/

    initDrag() {

        const slider = this.elements.slider;

        if (!slider) return;

        let startX = 0;
        let endX = 0;
        let dragging = false;

        slider.addEventListener("mousedown", (event) => {

            dragging = true;

            startX = event.clientX;

            slider.style.cursor = "grabbing";

        });

        window.addEventListener("mouseup", (event) => {

            if (!dragging) return;

            dragging = false;

            slider.style.cursor = "";

            endX = event.clientX;

            this.handleDesktopDrag(startX, endX);

        });

    },

    /*=====================================================
        HANDLE DRAG
    =====================================================*/

    handleDesktopDrag(startX, endX) {

        const distance = endX - startX;

        if (

            Math.abs(distance) <

            this.config.swipeThreshold

        ) {

            return;

        }

        if (distance > 0) {

            this.prevSlide();

        } else {

            this.nextSlide();

        }

    },

    /*=====================================================
        PRELOAD IMAGES
    =====================================================*/

    preloadImages() {

        this.elements.slides.forEach(slide => {

            const image = slide.querySelector("img");

            if (!image) return;

            const preload = new Image();

            preload.src = image.src;

        });

    },

    /*=====================================================
        PERFORMANCE
    =====================================================*/

    optimize() {

        this.elements.slides.forEach(slide => {

            slide.style.willChange =

                "opacity, transform";

        });

    },

    /*=====================================================
        DESTROY
    =====================================================*/

    destroy() {

        this.stopAutoplay();

        console.log(

            "Hero Slider Destroyed"

        );

    }

});

/*=========================================================
    UPDATE INITIALIZATION
=========================================================*/

const previousSliderInit2B = HeroSlider.init.bind(HeroSlider);

HeroSlider.init = function () {

    previousSliderInit2B();

    this.initParallax();

    this.initDrag();

    this.preloadImages();

    this.optimize();

};

/*=========================================================
    PAGE UNLOAD
=========================================================*/

window.addEventListener(

    "beforeunload",

    () => {

        HeroSlider.destroy();

    }

);

/*=========================================================
    END OF SLIDER.JS
=========================================================*/

console.log(

`========================================
 HERO SLIDER
 Production Ready
========================================`

);
