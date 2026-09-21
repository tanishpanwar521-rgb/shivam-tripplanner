/*=========================================================
    Shivam Trip Planner
    main.js

    PART 1A
    Global Initialization
=========================================================*/

"use strict";

/*=========================================================
    DOM READY
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    App.init();

});

/*=========================================================
    APPLICATION
=========================================================*/

const App = {

    /*=====================================================
        CONFIG
    =====================================================*/

    config: {

        scrollOffset: 100,
        animationDelay: 100,
        counterDuration: 2000,
        revealThreshold: 0.15,
        debounceDelay: 200

    },

    /*=====================================================
        DOM ELEMENTS
    =====================================================*/

    elements: {

        body: document.body,

        header:document.querySelector(".header, header, .navbar"),

        menuBtn: document.querySelector(
        ".menu-btn, .menu-toggle"
        ),
        mobileMenu:document.querySelector(".mobile-menu, .nav-menu"),

        menuOverlay: document.querySelector(".menu-overlay"),

        backToTop: document.querySelector(".back-to-top"),

        loader: document.querySelector("#preloader"),

       navLinks: document.querySelectorAll(
       ".nav-links a, .nav-menu a"
        ),

        mobileLinks: document.querySelectorAll(
        ".mobile-menu a"
        ),

        revealItems: document.querySelectorAll(
            ".reveal,.reveal-left,.reveal-right,.reveal-up,.reveal-down,.reveal-zoom"
        ),

        counters: document.querySelectorAll("[data-counter]"),

        faqItems: document.querySelectorAll(".faq-item"),

        forms: document.querySelectorAll("form")

    },

    /*=====================================================
        INITIALIZATION
    =====================================================*/

    init() {

        console.log(
            "%cShivam Trip Planner",
            "color:#ff9800;font-size:18px;font-weight:bold;"
        );

        this.cache();

        this.bind();

    },

    /*=====================================================
        CACHE DOM
    =====================================================*/

    cache() {

        this.body = this.elements.body;
        this.header = this.elements.header;
        this.loader = this.elements.loader;

    },

    /*=====================================================
        EVENTS
    =====================================================*/

    bind() {

        window.addEventListener(
            "resize",
            Utils.debounce(() => {

                // Future responsive logic

            }, this.config.debounceDelay)
        );

    }

};

/*=========================================================
    UTILITIES
=========================================================*/

const Utils = {

    /*=====================================================
        SELECTORS
    =====================================================*/

    $(selector, parent = document) {

        return parent.querySelector(selector);

    },

    $$(selector, parent = document) {

        return [...parent.querySelectorAll(selector)];

    },

    /*=====================================================
        CLASS HELPERS
    =====================================================*/

    addClass(element, className) {

        if (element) {

            element.classList.add(className);

        }

    },

    removeClass(element, className) {

        if (element) {

            element.classList.remove(className);

        }

    },

    toggleClass(element, className) {

        if (element) {

            element.classList.toggle(className);

        }

    },

    /*=====================================================
        SCROLL POSITION
    =====================================================*/

    scrollTop() {

        return window.pageYOffset ||
               document.documentElement.scrollTop;

    },

    /*=====================================================
        VIEWPORT
    =====================================================*/

    isInViewport(element) {

        if (!element) return false;

        const rect = element.getBoundingClientRect();

        return (

            rect.top <
            window.innerHeight * 0.9 &&

            rect.bottom > 0

        );

    },

    /*=====================================================
        DEBOUNCE
    =====================================================*/

    debounce(callback, delay = 200) {

        let timeout;

        return (...args) => {

            clearTimeout(timeout);

            timeout = setTimeout(() => {

                callback.apply(this, args);

            }, delay);

        };

    },

    /*=====================================================
        THROTTLE
    =====================================================*/

    throttle(callback, limit = 100) {

        let waiting = false;

        return (...args) => {

            if (waiting) return;

            callback.apply(this, args);

            waiting = true;

            setTimeout(() => {

                waiting = false;

            }, limit);

        };

    }

};

/*=========================================================
    END OF PART 1A
=========================================================*/
/*=========================================================
    PART 1B
    PAGE LOADER SYSTEM
=========================================================*/

Object.assign(App, {

    /*=====================================================
        LOADER
    =====================================================*/

    initLoader() {

        const loader = this.elements.loader;

        if (!loader) return;

        // Prevent scrolling while loading
        document.body.style.overflow = "hidden";

        // Wait for everything (images, fonts, etc.)
        window.addEventListener("load", () => {

            this.hideLoader();

        });

        // Fallback: hide loader after 5 seconds
        setTimeout(() => {

            if (!loader.classList.contains("hide")) {

                this.hideLoader();

            }

        }, 5000);

    },

    /*=====================================================
        HIDE LOADER
    =====================================================*/

    hideLoader() {

        const loader = this.elements.loader;

        if (!loader) return;

        loader.classList.add("hide");

        document.body.style.overflow = "";

        setTimeout(() => {

            if (loader.parentNode) {

                loader.remove();

            }

        }, 700);

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const originalInit = App.init.bind(App);

App.init = function () {

    originalInit();

    this.initLoader();

};

/*=========================================================
    END OF PART 1B
=========================================================*/

/*=========================================================
    PART 1C
    STICKY HEADER & SCROLL BEHAVIOR
=========================================================*/

Object.assign(App, {

    /*=====================================================
        STICKY HEADER
    =====================================================*/

    lastScrollPosition: 0,

    initHeader() {

        if (!this.elements.header) return;

        this.handleHeader();

        window.addEventListener(

            "scroll",

            Utils.throttle(() => {

                this.handleHeader();

            }, 16)

        );

    },

    /*=====================================================
        HEADER LOGIC
    =====================================================*/

    handleHeader() {

        const header = this.elements.header;

        if (!header) return;

        const currentScroll = Utils.scrollTop();

        /*-----------------------------------------------
            ADD SCROLLED CLASS
        -----------------------------------------------*/

        if (currentScroll > 60) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

        /*-----------------------------------------------
            HIDE / SHOW HEADER
        -----------------------------------------------*/

        if (currentScroll > 150) {

            if (currentScroll > this.lastScrollPosition) {

                header.style.transform = "translateY(-100%)";

            } else {

                header.style.transform = "translateY(0)";

            }

        } else {

            header.style.transform = "translateY(0)";

        }

        this.lastScrollPosition = currentScroll;

    },

    /*=====================================================
        RESET HEADER
    =====================================================*/

    resetHeader() {

        if (!this.elements.header) return;

        this.elements.header.style.transform = "translateY(0)";

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit1C = App.init.bind(App);

App.init = function () {

    previousInit1C();

    this.initHeader();

};

/*=========================================================
    WINDOW FOCUS
=========================================================*/

window.addEventListener("focus", () => {

    if (App.resetHeader) {

        App.resetHeader();

    }

});

/*=========================================================
    WINDOW RESIZE
=========================================================*/

window.addEventListener(

    "resize",

    Utils.debounce(() => {

        if (App.handleHeader) {

            App.handleHeader();

        }

    }, 150)

);

/*=========================================================
    END OF PART 1C
=========================================================*/

/*=========================================================
    PART 1D
    MOBILE NAVIGATION SYSTEM
=========================================================*/

Object.assign(App, {

    /*=====================================================
        MOBILE MENU
    =====================================================*/

    initMobileMenu() {

        const {

            menuBtn,
            mobileMenu,
            menuOverlay,
            mobileLinks

        } = this.elements;

        if (!menuBtn || !mobileMenu) return;

        /*---------------------------------------------
            MENU BUTTON
        ---------------------------------------------*/

        menuBtn.addEventListener("click", () => {

            this.toggleMobileMenu();

        });

        /*---------------------------------------------
            OVERLAY
        ---------------------------------------------*/

        if (menuOverlay) {

            menuOverlay.addEventListener("click", () => {

                this.closeMobileMenu();

            });

        }

        /*---------------------------------------------
            MOBILE LINKS
        ---------------------------------------------*/

        mobileLinks.forEach(link => {

            link.addEventListener("click", () => {

                this.closeMobileMenu();

            });

        });

        /*---------------------------------------------
            ESC KEY
        ---------------------------------------------*/

        document.addEventListener("keydown", (event) => {

            if (
                event.key === "Escape" &&
                mobileMenu.classList.contains("active")
            ) {

                this.closeMobileMenu();

            }

        });

        /*---------------------------------------------
            RESIZE
        ---------------------------------------------*/

        window.addEventListener(

            "resize",

            Utils.debounce(() => {

                if (window.innerWidth > 992) {

                    this.closeMobileMenu();

                }

            }, 150)

        );

    },

    /*=====================================================
        TOGGLE MENU
    =====================================================*/

    toggleMobileMenu() {

        const {

            menuBtn,
            mobileMenu,
            menuOverlay

        } = this.elements;

        menuBtn.classList.toggle("menu-open");

        if (mobileMenu) {mobileMenu.classList.toggle("active");}
       
        if (menuOverlay) {

            menuOverlay.classList.toggle("active");

        }

        document.body.classList.toggle("menu-active");

        this.toggleBodyScroll();

    },

    /*=====================================================
        CLOSE MENU
    =====================================================*/

    closeMobileMenu() {

        const {

            menuBtn,
            mobileMenu,
            menuOverlay

        } = this.elements;

        if (menuBtn) {

            menuBtn.classList.remove("menu-open");

        }

        if (mobileMenu) {

            mobileMenu.classList.remove("active");

        }

        if (menuOverlay) {

            menuOverlay.classList.remove("active");

        }

        document.body.classList.remove("menu-active");

        document.body.style.overflow = "";

    },

    /*=====================================================
        BODY SCROLL
    =====================================================*/

    toggleBodyScroll() {

        const isOpen =
            this.elements.mobileMenu &&
            this.elements.mobileMenu.classList.contains("active");

        document.body.style.overflow = isOpen ? "hidden" : "";

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit1D = App.init.bind(App);

App.init = function () {

    previousInit1D();

    this.initMobileMenu();

};

/*=========================================================
    END OF PART 1D
=========================================================*/

/*=========================================================
    PART 2A
    SCROLL REVEAL SYSTEM
=========================================================*/

Object.assign(App, {

    /*=====================================================
        SCROLL REVEAL
    =====================================================*/

    revealObserver: null,

    initScrollReveal() {

        const elements = this.elements.revealItems;

        if (!elements || !elements.length) return;

        this.revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    this.revealElement(entry.target);

                    observer.unobserve(entry.target);

                });

            },

            {

                root: null,

                threshold: this.config.revealThreshold,

                rootMargin: "0px 0px -80px 0px"

            }

        );

        elements.forEach(element => {

            this.revealObserver.observe(element);

        });

    },

    /*=====================================================
        REVEAL ELEMENT
    =====================================================*/

    revealElement(element) {

        if (!element) return;

        element.classList.add("show");

        if (element.classList.contains("stagger-grid")) {

            element.classList.add("show");

        }

    },

    /*=====================================================
        OBSERVE NEW ELEMENT
    =====================================================*/

    observeReveal(element) {

        if (!element) return;

        if (this.revealObserver) {

            this.revealObserver.observe(element);

        }

    },

    /*=====================================================
        OBSERVE MULTIPLE
    =====================================================*/

    observeRevealAll(selector) {

        document.querySelectorAll(selector).forEach(element => {

            this.observeReveal(element);

        });

    },

    /*=====================================================
        RESET REVEALS
    =====================================================*/

    resetReveals() {

        document.querySelectorAll(

            ".reveal.show," +
            ".reveal-left.show," +
            ".reveal-right.show," +
            ".reveal-up.show," +
            ".reveal-down.show," +
            ".reveal-zoom.show"

        ).forEach(element => {

            element.classList.remove("show");

            this.observeReveal(element);

        });

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit2A = App.init.bind(App);

App.init = function () {

    previousInit2A();

    this.initScrollReveal();

};

/*=========================================================
    END OF PART 2A
=========================================================*/

/*=========================================================
    PART 2B
    BACK TO TOP BUTTON
=========================================================*/

Object.assign(App, {

    /*=====================================================
        INITIALIZE BACK TO TOP
    =====================================================*/

    initBackToTop() {

        const button = this.elements.backToTop;

        if (!button) return;

        this.updateBackToTop();

        window.addEventListener(

            "scroll",

            Utils.throttle(() => {

                this.updateBackToTop();

            }, 100)

        );

        button.addEventListener("click", (event) => {

            event.preventDefault();

            this.scrollToTop();

        });

    },

    /*=====================================================
        UPDATE BUTTON VISIBILITY
    =====================================================*/

    updateBackToTop() {

        const button = this.elements.backToTop;

        if (!button) return;

        if (Utils.scrollTop() > 400) {

            button.classList.add("show");

            button.setAttribute("aria-hidden", "false");

        } else {

            button.classList.remove("show");

            button.setAttribute("aria-hidden", "true");

        }

    },

    /*=====================================================
        SMOOTH SCROLL TO TOP
    =====================================================*/

    scrollToTop() {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit2B = App.init.bind(App);

App.init = function () {

    previousInit2B();

    this.initBackToTop();

};

/*=========================================================
    OPTIONAL:
    FORCE BUTTON HIDDEN ON PAGE LOAD
=========================================================*/

window.addEventListener("load", () => {

    if (App.updateBackToTop) {

        App.updateBackToTop();

    }

});

/*=========================================================
    END OF PART 2B
=========================================================*/

/*=========================================================
    PART 2C
    SMOOTH SCROLL NAVIGATION
=========================================================*/

Object.assign(App, {

    /*=====================================================
        INITIALIZE SMOOTH SCROLL
    =====================================================*/

    initSmoothScroll() {

        const links = document.querySelectorAll(

            'a[href^="#"]:not([href="#"])'

        );

        links.forEach(link => {

            link.addEventListener("click", (event) => {

                const targetId = link.getAttribute("href");

                const target = document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                this.scrollToSection(target);

                this.closeMobileMenu();

            });

        });

    },

    /*=====================================================
        SCROLL TO SECTION
    =====================================================*/

    scrollToSection(target) {

        const headerHeight =

            this.elements.header
                ? this.elements.header.offsetHeight
                : 0;

        const targetPosition =

            target.getBoundingClientRect().top +
            window.pageYOffset -
            headerHeight -
            15;

        window.scrollTo({

            top: targetPosition,

            behavior: "smooth"

        });

    },

    /*=====================================================
        SCROLL TO SELECTOR
    =====================================================*/

    scrollTo(selector) {

        const element = document.querySelector(selector);

        if (!element) return;

        this.scrollToSection(element);

    },

    /*=====================================================
        ACTIVE NAVIGATION
    =====================================================*/

    updateActiveNavigation() {

        const sections = document.querySelectorAll("section[id]");

        let currentSection = "";

        sections.forEach(section => {

            const top =
                section.offsetTop -
                (this.elements.header?.offsetHeight || 0) -
                100;

            const height = section.offsetHeight;

            if (

                window.pageYOffset >= top &&
                window.pageYOffset < top + height

            ) {

                currentSection = section.id;

            }

        });

        this.elements.navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === "#" + currentSection) {

                link.classList.add("active");

            }

        });

        [...this.elements.mobileLinks, ...this.elements.navLinks].forEach(link=>{

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    }

});

/*=========================================================
    SCROLL LISTENER
=========================================================*/

window.addEventListener(

    "scroll",

    Utils.throttle(() => {

        App.updateActiveNavigation();

    }, 100)

);

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit2C = App.init.bind(App);

App.init = function () {

    previousInit2C();

    this.initSmoothScroll();

    this.updateActiveNavigation();

};

/*=========================================================
    END OF PART 2C
=========================================================*/

/*=========================================================
    PART 2D
    ADVANCED SCROLL SPY & ACTIVE NAVIGATION
=========================================================*/

Object.assign(App, {

    /*=====================================================
        SCROLL SPY
    =====================================================*/

    sectionObserver: null,

    initScrollSpy() {

        const sections = document.querySelectorAll("section[id]");

        if (!sections.length) return;

        this.sectionObserver = new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    const id = entry.target.id;

                    this.setActiveNav(id);

                    this.updateURL(id);

                });

            },

            {

                root: null,

                threshold: 0.5,

                rootMargin: "-20% 0px -30% 0px"

            }

        );

        sections.forEach(section => {

            this.sectionObserver.observe(section);

        });

    },

    /*=====================================================
        ACTIVE NAVIGATION
    =====================================================*/

    setActiveNav(id) {

        [...this.elements.navLinks, ...this.elements.mobileLinks]

        .forEach(link => {

            const href = link.getAttribute("href");

            if (!href) return;

            link.classList.toggle(

                "active",

                href === `#${id}`

            );

        });

    },

    /*=====================================================
        UPDATE URL HASH
    =====================================================*/

    updateURL(id) {

        if (!id) return;

        if (window.location.hash === `#${id}`) return;

        history.replaceState(

            null,

            "",

            `#${id}`

        );

    },

    /*=====================================================
        GO TO HASH ON LOAD
    =====================================================*/

    goToHash() {

        const hash = window.location.hash;

        if (!hash) return;

        const section = document.querySelector(hash);

        if (!section) return;

        setTimeout(() => {

            this.scrollToSection(section);

        }, 150);

    },

    /*=====================================================
        HANDLE HISTORY
    =====================================================*/

    initHistoryNavigation() {

        window.addEventListener(

            "popstate",

            () => {

                const hash = window.location.hash;

                if (!hash) return;

                const section = document.querySelector(hash);

                if (!section) return;

                this.scrollToSection(section);

            }

        );

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit2D = App.init.bind(App);

App.init = function () {

    previousInit2D();

    this.initScrollSpy();

    this.initHistoryNavigation();

    this.goToHash();

};

/*=========================================================
    END OF PART 2D
=========================================================*/

/*=========================================================
    PART 3A
    ANIMATED COUNTER SYSTEM
=========================================================*/

Object.assign(App, {

    /*=====================================================
        COUNTER OBSERVER
    =====================================================*/

    counterObserver: null,

    initCounters() {

        const counters = this.elements.counters;

        if (!counters || !counters.length) return;

        this.counterObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    this.animateCounter(entry.target);

                    observer.unobserve(entry.target);

                });

            },

            {

                threshold: 0.5

            }

        );

        counters.forEach(counter => {

            this.counterObserver.observe(counter);

        });

    },

    /*=====================================================
        COUNTER ANIMATION
    =====================================================*/

    animateCounter(counter) {

        const target = Number(

            counter.dataset.counter || 0

        );

        const duration = Number(

            counter.dataset.duration ||

            this.config.counterDuration

        );

        const prefix =

            counter.dataset.prefix || "";

        const suffix =

            counter.dataset.suffix || "";

        let start = 0;

        const startTime = performance.now();

        const updateCounter = (currentTime) => {

            const elapsed = currentTime - startTime;

            const progress = Math.min(

                elapsed / duration,

                1

            );

            const eased = this.easeOutCubic(progress);

            const value = Math.floor(

                eased * (target - start) + start

            );

            counter.textContent =

                prefix +

                value.toLocaleString() +

                suffix;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                counter.textContent =

                    prefix +

                    target.toLocaleString() +

                    suffix;

                counter.classList.add("counter-complete");

            }

        };

        requestAnimationFrame(updateCounter);

    },

    /*=====================================================
        EASING FUNCTION
    =====================================================*/

    easeOutCubic(value) {

        return 1 - Math.pow(1 - value, 3);

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit3A = App.init.bind(App);

App.init = function () {

    previousInit3A();

    this.initCounters();

};

/*=========================================================
    END OF PART 3A
=========================================================*/

/*=========================================================
    PART 3B
    FAQ ACCORDION SYSTEM
=========================================================*/

Object.assign(App, {

    /*=====================================================
        INITIALIZE FAQ
    =====================================================*/

    initFAQ() {

        const items = this.elements.faqItems;

        if (!items || !items.length) return;

        items.forEach(item => {

            const question = item.querySelector(".faq-question");

            if (!question) return;

            question.setAttribute("tabindex", "0");
            question.setAttribute("role", "button");
            question.setAttribute("aria-expanded", "false");

            /*---------------------------------------------
                CLICK
            ---------------------------------------------*/

            question.addEventListener("click", () => {

                this.toggleFAQ(item);

            });

            /*---------------------------------------------
                KEYBOARD
            ---------------------------------------------*/

            question.addEventListener("keydown", (event) => {

                if (

                    event.key === "Enter" ||
                    event.key === " "

                ) {

                    event.preventDefault();

                    this.toggleFAQ(item);

                }

            });

        });

    },

    /*=====================================================
        TOGGLE FAQ
    =====================================================*/

    toggleFAQ(currentItem) {

        const items = this.elements.faqItems;

        items.forEach(item => {

            const answer = item.querySelector(".faq-answer");
            const question = item.querySelector(".faq-question");

            if (!answer || !question) return;

            if (item === currentItem) {

                const isOpen =
                    item.classList.contains("active");

                if (isOpen) {

                    this.closeFAQ(item);

                } else {

                    this.openFAQ(item);

                }

            } else {

                this.closeFAQ(item);

            }

        });

    },

    /*=====================================================
        OPEN FAQ
    =====================================================*/

    openFAQ(item) {

        const answer =
            item.querySelector(".faq-answer");

        const question =
            item.querySelector(".faq-question");

        if (!answer || !question) return;

        item.classList.add("active");

        answer.style.maxHeight =
            answer.scrollHeight + "px";

        answer.style.opacity = "1";

        question.setAttribute(
            "aria-expanded",
            "true"
        );

    },

    /*=====================================================
        CLOSE FAQ
    =====================================================*/

    closeFAQ(item) {

        const answer =
            item.querySelector(".faq-answer");

        const question =
            item.querySelector(".faq-question");

        if (!answer || !question) return;

        item.classList.remove("active");

        answer.style.maxHeight = "0";

        answer.style.opacity = "0";

        question.setAttribute(
            "aria-expanded",
            "false"
        );

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit3B = App.init.bind(App);

App.init = function () {

    previousInit3B();

    this.initFAQ();

};

/*=========================================================
    END OF PART 3B
=========================================================*/

/*=========================================================
    PART 3C
    THEME TOGGLE SYSTEM
=========================================================*/

Object.assign(App, {

    /*=====================================================
        INITIALIZE THEME
    =====================================================*/

    initTheme() {

        this.themeToggle =
            document.querySelector(".theme-toggle");

        this.themeIcon =
            document.querySelector(".theme-toggle i");

        const savedTheme = localStorage.getItem("ujjain-theme");

        if (savedTheme) {

            this.setTheme(savedTheme);

        } else {

            const prefersDark = window.matchMedia(

                "(prefers-color-scheme: dark)"

            ).matches;

            this.setTheme(

                prefersDark ? "dark" : "light"

            );

        }

        if (this.themeToggle) {

            this.themeToggle.addEventListener(

                "click",

                () => {

                    this.toggleTheme();

                }

            );

        }

        window.matchMedia(

            "(prefers-color-scheme: dark)"

        ).addEventListener(

            "change",

            (event) => {

                if (

                    !localStorage.getItem("ujjain-theme")

                ) {

                    this.setTheme(

                        event.matches

                            ? "dark"

                            : "light"

                    );

                }

            }

        );

    },

    /*=====================================================
        TOGGLE THEME
    =====================================================*/

    toggleTheme() {

        const currentTheme =

            document.documentElement.getAttribute(

                "data-theme"

            ) || "light";

        const nextTheme =

            currentTheme === "dark"

                ? "light"

                : "dark";

        this.setTheme(nextTheme);

    },

    /*=====================================================
        SET THEME
    =====================================================*/

    setTheme(theme) {

        document.documentElement.setAttribute(

            "data-theme",

            theme

        );

        localStorage.setItem(

            "ujjain-theme",

            theme

        );

        this.updateThemeIcon(theme);

    },

    /*=====================================================
        UPDATE ICON
    =====================================================*/

    updateThemeIcon(theme) {

        if (!this.themeIcon) return;

        this.themeIcon.className =

            theme === "dark"

                ? "fas fa-sun"

                : "fas fa-moon";

    },

    /*=====================================================
        RESET THEME
    =====================================================*/

    resetTheme() {

        localStorage.removeItem("ujjain-theme");

        this.initTheme();

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit3C = App.init.bind(App);

App.init = function () {

    previousInit3C();

    this.initTheme();

};

/*=========================================================
    END OF PART 3C
=========================================================*/

/*=========================================================
    PART 4A
    NEWSLETTER FORM VALIDATION
=========================================================*/

Object.assign(App, {

    /*=====================================================
        INITIALIZE NEWSLETTER
    =====================================================*/

    initNewsletter() {

        const form = document.querySelector(".newsletter-form");

        if (!form) return;

        form.addEventListener("submit", (event) => {

            event.preventDefault();

            this.validateNewsletter(form);

        });

    },

    /*=====================================================
        VALIDATE NEWSLETTER
    =====================================================*/

    validateNewsletter(form) {

        const emailInput = form.querySelector(

            'input[type="email"]'

        );

        if (!emailInput) return;

        const email = emailInput.value.trim();

        this.clearFieldState(emailInput);

        if (email === "") {

            this.showFieldError(

                emailInput,

                "Email address is required."

            );

            return;

        }

        if (!this.isValidEmail(email)) {

            this.showFieldError(

                emailInput,

                "Please enter a valid email address."

            );

            return;

        }

        this.showFieldSuccess(emailInput);

        this.showNotification(

            "🎉 Thank you for subscribing!",

            "success"

        );

        form.reset();

    },

    /*=====================================================
        EMAIL VALIDATION
    =====================================================*/

    isValidEmail(email) {

        const pattern =

            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        return pattern.test(email);

    },

    /*=====================================================
        SHOW ERROR
    =====================================================*/

    showFieldError(input, message) {

        input.classList.add("is-invalid");

        input.classList.remove("is-valid");

        let error =

            input.parentElement.querySelector(

                ".field-error"

            );

        if (!error) {

            error = document.createElement("small");

            error.className = "field-error";

            input.parentElement.appendChild(error);

        }

        error.textContent = message;

    },

    /*=====================================================
        SHOW SUCCESS
    =====================================================*/

    showFieldSuccess(input) {

        input.classList.remove("is-invalid");

        input.classList.add("is-valid");

        const error =

            input.parentElement.querySelector(

                ".field-error"

            );

        if (error) {

            error.remove();

        }

    },

    /*=====================================================
        CLEAR FIELD STATE
    =====================================================*/

    clearFieldState(input) {

        input.classList.remove(

            "is-invalid",

            "is-valid"

        );

        const error =

            input.parentElement.querySelector(

                ".field-error"

            );

        if (error) {

            error.remove();

        }

    },

    /*=====================================================
        NOTIFICATION
    =====================================================*/

    showNotification(message, type = "success") {

        const notification =

            document.createElement("div");

        notification.className =

            `notification ${type}`;

        notification.textContent = message;

        document.body.appendChild(notification);

        requestAnimationFrame(() => {

            notification.classList.add("show");

        });

        setTimeout(() => {

            notification.classList.remove("show");

            setTimeout(() => {

                notification.remove();

            }, 300);

        }, 3000);

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit4A = App.init.bind(App);

App.init = function () {

    previousInit4A();

    this.initNewsletter();

};

/*=========================================================
    END OF PART 4A
=========================================================*/

/*=========================================================
    PART 4B
    CONTACT FORM VALIDATION
=========================================================*/

Object.assign(App, {

    /*=====================================================
        INITIALIZE CONTACT FORM
    =====================================================*/

    initContactForm() {

        const form = document.querySelector(".contact-form");

        if (!form) return;

        form.addEventListener("submit", (event) => {

            event.preventDefault();

            this.validateContactForm(form);

        });

    },

    /*=====================================================
        VALIDATE CONTACT FORM
    =====================================================*/

    validateContactForm(form) {

        const name = form.querySelector('[name="name"]');
        const email = form.querySelector('[name="email"]');
        const phone = form.querySelector('[name="phone"]');
        const message = form.querySelector('[name="message"]');

        let valid = true;

        [name, email, phone, message].forEach(field => {

            if (field) {

                this.clearFieldState(field);

            }

        });

        /*-----------------------------
            NAME
        -----------------------------*/

        if (!name.value.trim()) {

            this.showFieldError(

                name,

                "Please enter your name."

            );

            valid = false;

        } else {

            this.showFieldSuccess(name);

        }

        /*-----------------------------
            EMAIL
        -----------------------------*/

        if (!this.isValidEmail(email.value.trim())) {

            this.showFieldError(

                email,

                "Please enter a valid email."

            );

            valid = false;

        } else {

            this.showFieldSuccess(email);

        }

        /*-----------------------------
            PHONE
        -----------------------------*/

        const phonePattern =

            /^[6-9]\d{9}$/;

        if (

            !phonePattern.test(

                phone.value.trim()

            )

        ) {

            this.showFieldError(

                phone,

                "Enter a valid 10-digit mobile number."

            );

            valid = false;

        } else {

            this.showFieldSuccess(phone);

        }

        /*-----------------------------
            MESSAGE
        -----------------------------*/

        if (

            message.value.trim().length < 10

        ) {

            this.showFieldError(

                message,

                "Message should contain at least 10 characters."

            );

            valid = false;

        } else {

            this.showFieldSuccess(message);

        }

        if (!valid) return;

        this.submitContactForm(form);

    },

    /*=====================================================
        SUBMIT FORM
    =====================================================*/

    submitContactForm(form) {

        const submitButton =

            form.querySelector(

                'button[type="submit"]'

            );

        if (!submitButton) return;

        const originalText =

            submitButton.innerHTML;

        submitButton.disabled = true;

        submitButton.innerHTML =

            '<i class="fas fa-spinner fa-spin"></i> Sending...';

        setTimeout(() => {

            submitButton.disabled = false;

            submitButton.innerHTML =

                originalText;

            form.reset();

            form.querySelectorAll(

                ".is-valid"

            ).forEach(input => {

                input.classList.remove(

                    "is-valid"

                );

            });

            this.showNotification(

                "✅ Your message has been sent successfully!",

                "success"

            );

        }, 1800);

    }

});

/*=========================================================
    UPDATE INIT
=========================================================*/

const previousInit4B = App.init.bind(App);

App.init = function () {

    previousInit4B();

    this.initContactForm();

};

/*=========================================================
    END OF PART 4B
=========================================================*/

/*=========================================================
    PART 4C.4
    GLOBAL HELPER UTILITIES
=========================================================*/

Object.assign(App, {

    /*=====================================================
        FORMAT CURRENCY
    =====================================================*/

    formatCurrency(amount) {

        return new Intl.NumberFormat(

            "en-IN",

            {

                style: "currency",

                currency: "INR",

                maximumFractionDigits: 0

            }

        ).format(amount);

    },

    /*=====================================================
        FORMAT DATE
    =====================================================*/

    formatDate(date) {

        return new Intl.DateTimeFormat(

            "en-IN",

            {

                day: "numeric",

                month: "long",

                year: "numeric"

            }

        ).format(date);

    },

    /*=====================================================
        RANDOM ID
    =====================================================*/

    generateId(prefix = "id") {

        return `${prefix}_${Date.now()}_${Math.random()

            .toString(36)

            .substring(2, 8)}`;

    },

    /*=====================================================
        RANDOM NUMBER
    =====================================================*/

    random(min, max) {

        return Math.floor(

            Math.random() *

            (max - min + 1)

        ) + min;

    },

    /*=====================================================
        WAIT
    =====================================================*/

    wait(ms) {

        return new Promise(resolve => {

            setTimeout(resolve, ms);

        });

    },

    /*=====================================================
        DEVICE DETECTION
    =====================================================*/

    isMobile() {

        return window.innerWidth <= 768;

    },

    isTablet() {

        return (

            window.innerWidth > 768 &&

            window.innerWidth <= 1024

        );

    },

    isDesktop() {

        return window.innerWidth > 1024;

    },

    /*=====================================================
        SCROLL TO ELEMENT
    =====================================================*/

    scrollToElement(selector) {

        const element =

            document.querySelector(selector);

        if (!element) return;

        element.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    },

    /*=====================================================
        PRELOAD IMAGE
    =====================================================*/

    preloadImage(url) {

        return new Promise((resolve, reject) => {

            const image = new Image();

            image.onload = () => resolve(image);

            image.onerror = reject;

            image.src = url;

        });

    }

});

/*=========================================================
    END OF PART 4C.4
=========================================================*/

/*=========================================================
    PART 5A
    FINAL INITIALIZATION & PERFORMANCE
=========================================================*/

Object.assign(App, {

    /*=====================================================
        PERFORMANCE
    =====================================================*/

    initPerformance() {

        /*---------------------------------------------
            Lazy loading for images
        ---------------------------------------------*/

        if ("loading" in HTMLImageElement.prototype) {

            document.querySelectorAll("img[data-src]").forEach(img => {

                img.src = img.dataset.src;

                img.removeAttribute("data-src");

            });

        }

        /*---------------------------------------------
            Preconnect fonts
        ---------------------------------------------*/

        document.querySelectorAll("link[rel='preload']").forEach(link => {

            link.rel = "stylesheet";

        });

    },

    /*=====================================================
        ERROR HANDLER
    =====================================================*/

    initErrorHandling() {

        window.addEventListener("error", event => {

            console.error(

                "[Application Error]",

                event.message

            );

        });

        window.addEventListener(

            "unhandledrejection",

            event => {

                console.error(

                    "[Promise Error]",

                    event.reason

                );

            }

        );

    },

    /*=====================================================
        PERFORMANCE LOGGER
    =====================================================*/

    logPerformance() {

        window.addEventListener("load", () => {

            setTimeout(() => {

                if (

                    performance &&
                    performance.timing

                ) {

                    const timing =

                        performance.timing;

                    const loadTime =

                        timing.loadEventEnd -

                        timing.navigationStart;

                    console.log(

                        `%cWebsite Loaded in ${loadTime} ms`,

                        "color:#4CAF50;font-weight:bold;"

                    );

                }

            }, 0);

        });

    },

    /*=====================================================
        APPLICATION READY
    =====================================================*/

    ready() {

        document.body.classList.add(

            "app-ready"

        );

        console.log(

            "%c✔ Application Initialized Successfully",

            "color:#00C853;font-size:15px;font-weight:bold;"

        );

    },

    /*=====================================================
        START APPLICATION
    =====================================================*/

    start() {

        this.initPerformance();

        this.initErrorHandling();

        this.logPerformance();

        this.ready();

    }

});

/*=========================================================
    FINAL INIT
=========================================================*/

const previousInit5A = App.init.bind(App);

App.init = function () {

    previousInit5A();

    this.start();

};

/*=========================================================
    WINDOW UNLOAD
=========================================================*/

window.addEventListener(

    "beforeunload",

    () => {

        console.log(

            "Closing Shivam Trip Planner..."

        );

    }

);

/*=========================================================
    END OF MAIN.JS
=========================================================*/

console.log(

`========================================
 Shivam Trip Planner
 Production Build
 JavaScript Loaded Successfully
========================================`
);

/*==================================================
CONTACT PAGE JAVASCRIPT
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================
      FAQ ACCORDION
    ==========================================*/

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        const question = item.querySelector(".faq-question");

        question.addEventListener("click", () => {

            faqItems.forEach(faq => {

                if (faq !== item) {

                    faq.classList.remove("active");

                    faq.querySelector("i").classList.remove("fa-minus");
                    faq.querySelector("i").classList.add("fa-plus");

                }

            });

            item.classList.toggle("active");

            const icon = item.querySelector("i");

            if (item.classList.contains("active")) {

                icon.classList.remove("fa-plus");
                icon.classList.add("fa-minus");

            } else {

                icon.classList.remove("fa-minus");
                icon.classList.add("fa-plus");

            }

        });

    });





    /*==========================================
      CONTACT FORM VALIDATION
    ==========================================*/

    const form = document.querySelector(".contact-form form");

    if(form){

        form.addEventListener("submit", function(e){

            e.preventDefault();

            const name = form.querySelector('input[type="text"]');
            const phone = form.querySelector('input[type="tel"]');
            const email = form.querySelector('input[type="email"]');
            const message = form.querySelector("textarea");

            if(name.value.trim()===""){

                alert("Please enter your name.");
                name.focus();
                return;

            }

            if(phone.value.trim().length < 10){

                alert("Please enter a valid phone number.");
                phone.focus();
                return;

            }

            if(email.value.trim()!==""){

                const regex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                if(!regex.test(email.value)){

                    alert("Please enter a valid email.");

                    email.focus();

                    return;

                }

            }

            if(message.value.trim().length<10){

                alert("Message should contain at least 10 characters.");

                message.focus();

                return;

            }

            const btn=form.querySelector("button");

            btn.innerHTML='<i class="fa fa-spinner fa-spin"></i> Sending...';

            btn.disabled=true;

            setTimeout(()=>{

                btn.innerHTML='<i class="fa fa-check"></i> Message Sent';

                btn.style.background="#16a34a";

                alert("Thank you! Our travel team will contact you shortly.");

                form.reset();

                setTimeout(()=>{

                    btn.innerHTML='<i class="fa-solid fa-paper-plane"></i> Send Message';

                    btn.disabled=false;

                    btn.style.background="";

                },2500);

            },1800);

        });

    }





    /*==========================================
      SMOOTH SCROLL
    ==========================================*/

    document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

        anchor.addEventListener("click",function(e){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });





    /*==========================================
      NAVBAR SHADOW
    ==========================================*/

    const header=document.querySelector(".header");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>60){

            header.classList.add("sticky");

        }else{

            header.classList.remove("sticky");

        }

    });





    /*==========================================
      BACK TO TOP BUTTON
    ==========================================*/

    const topButton=document.createElement("button");

    topButton.innerHTML='<i class="fas fa-arrow-up"></i>';

    topButton.className="back-to-top";

    document.body.appendChild(topButton);

    window.addEventListener("scroll",()=>{

        if(window.scrollY>400){

            topButton.classList.add("show");

        }else{

            topButton.classList.remove("show");

        }

    });

    topButton.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });





    /*==========================================
      SCROLL REVEAL ANIMATION
    ==========================================*/

    const revealItems=document.querySelectorAll(

        ".contact-card,.contact-form,.hours-card,.faq-item,.social-card,.newsletter-box"

    );

    function reveal(){

        revealItems.forEach(item=>{

            const windowHeight=window.innerHeight;

            const top=item.getBoundingClientRect().top;

            if(top<windowHeight-80){

                item.classList.add("active-reveal");

            }

        });

    }

    window.addEventListener("scroll",reveal);

    reveal();

});
