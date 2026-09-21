/*=========================================================
    Shivam Trip Planner
    animation.js

    PART 1A
    PREMIUM ANIMATION FOUNDATION
=========================================================*/

"use strict";

/*=========================================================
    ANIMATION CONTROLLER
=========================================================*/

const AnimationController = {

    /*=====================================================
        CONFIGURATION
    =====================================================*/

    config: {

        revealThreshold: 0.15,

        revealRootMargin: "0px 0px -80px 0px",

        animationDuration: 800,

        counterDuration: 2000

    },

    /*=====================================================
        DOM ELEMENTS
    =====================================================*/

    elements: {

        revealItems: [],

        counters: [],

        navbar: null,

        hero: null,

        loader: null,

        backToTop: null

    },

    /*=====================================================
        INITIALIZATION
    =====================================================*/

    init() {

        this.cacheDOM();

        this.createObserver();

        this.initHeroAnimation();

        this.initNavbarEffect();

        this.initBackToTop();

        console.log("Animation Controller Initialized");

    },

    /*=====================================================
        CACHE DOM
    =====================================================*/

    cacheDOM() {

        this.elements.revealItems =

            document.querySelectorAll(

                ".reveal"

            );

        this.elements.counters =

            document.querySelectorAll(

                ".counter"

            );

        this.elements.navbar =

            document.querySelector(

                ".navbar"

            );

        this.elements.hero =

            document.querySelector(

                ".hero"

            );

        this.elements.loader =

            document.querySelector(

                ".page-loader"

            );

        this.elements.backToTop =

            document.querySelector(

                "#backToTop"

            );

    },

    /*=====================================================
        INTERSECTION OBSERVER
    =====================================================*/

    createObserver() {

        const observer =

            new IntersectionObserver(

                (entries) => {

                    entries.forEach(entry => {

                        if (

                            entry.isIntersecting

                        ) {

                            entry.target.classList.add(

                                "active"

                            );

                        }

                    });

                },

                {

                    threshold:

                        this.config.revealThreshold,

                    rootMargin:

                        this.config.revealRootMargin

                }

            );

        this.elements.revealItems.forEach(item => {

            observer.observe(item);

        });

    },

    /*=====================================================
        HERO ANIMATION
    =====================================================*/

    initHeroAnimation() {

        if (!this.elements.hero) return;

        this.elements.hero.classList.add(

            "hero-loaded"

        );

    },

    /*=====================================================
        NAVBAR SCROLL EFFECT
    =====================================================*/

    initNavbarEffect() {

        if (!this.elements.navbar) return;

        window.addEventListener(

            "scroll",

            () => {

                if (

                    window.scrollY > 80

                ) {

                    this.elements.navbar.classList.add(

                        "navbar-scrolled"

                    );

                }

                else {

                    this.elements.navbar.classList.remove(

                        "navbar-scrolled"

                    );

                }

            }

        );

    },

    /*=====================================================
        BACK TO TOP BUTTON
    =====================================================*/

    initBackToTop() {

        if (!this.elements.backToTop) return;

        window.addEventListener(

            "scroll",

            () => {

                if (

                    window.scrollY > 500

                ) {

                    this.elements.backToTop.classList.add(

                        "show"

                    );

                }

                else {

                    this.elements.backToTop.classList.remove(

                        "show"

                    );

                }

            }

        );

        this.elements.backToTop.addEventListener(

            "click",

            () => {

                window.scrollTo({

                    top: 0,

                    behavior: "smooth"

                });

            }

        );

    }

};

/*=========================================================
    DOM READY
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    () => {

        AnimationController.init();

    }

);

/*=========================================================
    END OF PART 1A
=========================================================*/

/*=========================================================
    PART 1B
    COUNTERS • STAGGER • PARALLAX • FLOATING EFFECTS
=========================================================*/

Object.assign(AnimationController, {

    /*=====================================================
        COUNTER ANIMATION
    =====================================================*/

    initCounters() {

        if (!this.elements.counters.length) return;

        const counterObserver = new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    this.animateCounter(entry.target);

                    counterObserver.unobserve(entry.target);

                });

            },

            {

                threshold: 0.5

            }

        );

        this.elements.counters.forEach(counter => {

            counterObserver.observe(counter);

        });

    },

    /*=====================================================
        ANIMATE COUNTER
    =====================================================*/

    animateCounter(counter) {

        const target = Number(

            counter.dataset.target

        ) || 0;

        const duration =

            this.config.counterDuration;

        const startTime = performance.now();

        const updateCounter = (time) => {

            const progress = Math.min(

                (time - startTime) / duration,

                1

            );

            const value = Math.floor(

                progress * target

            );

            counter.textContent =

                value.toLocaleString();

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            }

        };

        requestAnimationFrame(updateCounter);

    },

    /*=====================================================
        STAGGER REVEAL
    =====================================================*/

    staggerReveal() {

        const groups = document.querySelectorAll(

            ".stagger"

        );

        groups.forEach(group => {

            [...group.children].forEach(

                (item, index) => {

                    item.style.transitionDelay =

                        `${index * 120}ms`;

                }

            );

        });

    },

    /*=====================================================
        PARALLAX EFFECT
    =====================================================*/

    initParallax() {

        const hero = this.elements.hero;

        if (!hero) return;

        hero.addEventListener(

            "mousemove",

            (event) => {

                const x =

                    (event.clientX /

                    window.innerWidth - 0.5) * 20;

                const y =

                    (event.clientY /

                    window.innerHeight - 0.5) * 20;

                hero.style.transform =

                    `translate(${x}px, ${y}px)`;

            }

        );

        hero.addEventListener(

            "mouseleave",

            () => {

                hero.style.transform =

                    "translate(0,0)";

            }

        );

    },

    /*=====================================================
        FLOATING ELEMENTS
    =====================================================*/

    initFloating() {

        document

            .querySelectorAll(".floating")

            .forEach((item, index) => {

                item.style.animation =

                    `floating ${3 + (index * 0.5)}s ease-in-out infinite`;

            });

    },

    /*=====================================================
        HOVER EFFECTS
    =====================================================*/

    initHoverEffects() {

        document

            .querySelectorAll(

                ".card, .hotel-card, .taxi-card"

            )

            .forEach(card => {

                card.addEventListener(

                    "mouseenter",

                    () => {

                        card.style.transform =

                            "translateY(-10px)";

                    }

                );

                card.addEventListener(

                    "mouseleave",

                    () => {

                        card.style.transform =

                            "";

                    }

                );

            });

    }

});

/*=========================================================
    UPDATE INITIALIZATION
=========================================================*/

const previousAnimationInit1B =
    AnimationController.init.bind(
        AnimationController
    );

AnimationController.init = function () {

    previousAnimationInit1B();

    this.initCounters();

    this.staggerReveal();

    this.initParallax();

    this.initFloating();

    this.initHoverEffects();

};

/*=========================================================
    END OF PART 1B
=========================================================*/

/*=========================================================
    PART 1C
    PAGE TRANSITIONS • SCROLL PROGRESS • LAZY ANIMATIONS
=========================================================*/

Object.assign(AnimationController, {

    /*=====================================================
        SCROLL PROGRESS BAR
    =====================================================*/

    initScrollProgress() {

        const progressBar =

            document.querySelector("#scrollProgress");

        if (!progressBar) return;

        window.addEventListener("scroll", () => {

            const scrollTop =

                window.pageYOffset;

            const documentHeight =

                document.documentElement.scrollHeight -

                window.innerHeight;

            const progress =

                (scrollTop / documentHeight) * 100;

            progressBar.style.width =

                `${progress}%`;

        });

    },

    /*=====================================================
        PAGE LOADER
    =====================================================*/

    hidePageLoader() {

        if (!this.elements.loader) return;

        window.addEventListener("load", () => {

            this.elements.loader.classList.add(

                "loader-hidden"

            );

            setTimeout(() => {

                this.elements.loader.remove();

            }, 700);

        });

    },

    /*=====================================================
        SMOOTH FADE-IN
    =====================================================*/

    initFadeInElements() {

        const elements =

            document.querySelectorAll(".fade-in");

        const observer =

            new IntersectionObserver(

                (entries) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(

                                "visible"

                            );

                        }

                    });

                },

                {

                    threshold: 0.2

                }

            );

        elements.forEach(element => {

            observer.observe(element);

        });

    },

    /*=====================================================
        LAZY ANIMATION
    =====================================================*/

    initLazyAnimations() {

        const items =

            document.querySelectorAll("[data-animation]");

        const observer =

            new IntersectionObserver(

                (entries) => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            const animation =

                                entry.target.dataset.animation;

                            entry.target.classList.add(

                                animation

                            );

                            observer.unobserve(entry.target);

                        }

                    });

                },

                {

                    threshold: 0.15

                }

            );

        items.forEach(item => {

            observer.observe(item);

        });

    },

    /*=====================================================
        MOBILE OPTIMIZATION
    =====================================================*/

    optimizeForMobile() {

        if (window.innerWidth <= 768) {

            document.body.classList.add(

                "mobile-animation"

            );

            this.config.animationDuration = 500;

        }

    },

    /*=====================================================
        BUTTON RIPPLE EFFECT
    =====================================================*/

    initRippleEffect() {

        document

            .querySelectorAll(".btn")

            .forEach(button => {

                button.addEventListener(

                    "click",

                    function (event) {

                        const ripple =

                            document.createElement("span");

                        ripple.className =

                            "ripple";

                        const rect =

                            this.getBoundingClientRect();

                        ripple.style.left =

                            `${event.clientX - rect.left}px`;

                        ripple.style.top =

                            `${event.clientY - rect.top}px`;

                        this.appendChild(ripple);

                        setTimeout(() => {

                            ripple.remove();

                        }, 600);

                    }

                );

            });

    }

});

/*=========================================================
    UPDATE INITIALIZATION
=========================================================*/

const previousAnimationInit1C =
    AnimationController.init.bind(
        AnimationController
    );

AnimationController.init = function () {

    previousAnimationInit1C();

    this.initScrollProgress();

    this.hidePageLoader();

    this.initFadeInElements();

    this.initLazyAnimations();

    this.optimizeForMobile();

    this.initRippleEffect();

};

/*=========================================================
    END OF PART 1C
=========================================================*/

/*=========================================================
    PART 1D
    GSAP • SCROLLTRIGGER • PERFORMANCE
=========================================================*/

Object.assign(AnimationController, {

    /*=====================================================
        GSAP INITIALIZATION
    =====================================================*/

    initGSAP() {

        if (typeof gsap === "undefined") {

            console.warn("GSAP not loaded.");

            return;

        }

        if (typeof ScrollTrigger !== "undefined") {

            gsap.registerPlugin(ScrollTrigger);

        }

        this.heroAnimation();

        this.sectionAnimations();

        this.parallaxBackground();

    },

    /*=====================================================
        HERO ANIMATION
    =====================================================*/

    heroAnimation() {

        if (typeof gsap === "undefined") return;

        gsap.from(".hero-content > *", {

            opacity: 0,

            y: 60,

            duration: 1,

            stagger: 0.2,

            ease: "power3.out"

        });

        gsap.from(".hero-image", {

            opacity: 0,

            x: 100,

            duration: 1.2,

            ease: "power3.out"

        });

    },

    /*=====================================================
        SECTION SCROLL ANIMATION
    =====================================================*/

    sectionAnimations() {

        if (

            typeof gsap === "undefined" ||

            typeof ScrollTrigger === "undefined"

        ) return;

        gsap.utils.toArray("section").forEach(section => {

            gsap.from(section, {

                opacity: 0,

                y: 80,

                duration: 1,

                ease: "power2.out",

                scrollTrigger: {

                    trigger: section,

                    start: "top 80%",

                    toggleActions: "play none none none"

                }

            });

        });

    },

    /*=====================================================
        PARALLAX BACKGROUND
    =====================================================*/

    parallaxBackground() {

        if (

            typeof gsap === "undefined" ||

            typeof ScrollTrigger === "undefined"

        ) return;

        gsap.utils.toArray(".parallax").forEach(item => {

            gsap.to(item, {

                yPercent: 30,

                ease: "none",

                scrollTrigger: {

                    trigger: item,

                    scrub: true

                }

            });

        });

    },

    /*=====================================================
        FLOATING PARTICLES
    =====================================================*/

    initParticles() {

        const container =

            document.querySelector(".particles");

        if (!container) return;

        for (let i = 0; i < 30; i++) {

            const particle =

                document.createElement("span");

            particle.className = "particle";

            particle.style.left =

                `${Math.random() * 100}%`;

            particle.style.animationDelay =

                `${Math.random() * 6}s`;

            particle.style.animationDuration =

                `${4 + Math.random() * 6}s`;

            container.appendChild(particle);

        }

    },

    /*=====================================================
        RAF PERFORMANCE LOOP
    =====================================================*/

    startAnimationLoop() {

        const animate = () => {

            requestAnimationFrame(animate);

        };

        requestAnimationFrame(animate);

    },

    /*=====================================================
        PAGE TRANSITION
    =====================================================*/

    initPageTransition() {

        document.querySelectorAll("a").forEach(link => {

            if (

                link.target === "_blank" ||

                link.href.startsWith("#")

            ) return;

            link.addEventListener("click", event => {

                const href = link.href;

                if (!href) return;

                event.preventDefault();

                document.body.classList.add(

                    "page-transition"

                );

                setTimeout(() => {

                    window.location.href = href;

                }, 300);

            });

        });

    }

});

/*=========================================================
    UPDATE INITIALIZATION
=========================================================*/

const previousAnimationInit1D =
    AnimationController.init.bind(AnimationController);

AnimationController.init = function () {

    previousAnimationInit1D();

    this.initGSAP();

    this.initParticles();

    this.startAnimationLoop();

    this.initPageTransition();

};

/*=========================================================
    END OF PART 1D
=========================================================*/