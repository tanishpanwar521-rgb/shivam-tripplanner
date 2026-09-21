/* =====================================================
   Shivam Trip Planner
   app.js - Part 1
===================================================== */

"use strict";

/*=====================================================
    DOM READY
=====================================================*/

document.addEventListener("DOMContentLoaded", () => {

    initPreloader();
    initNavbar();
    initScrollProgress();
    initMobileMenu();
    initTheme();
    initSmoothScroll();
    initBackToTop();
    initHeroAnimations();
    initActiveNavLink();
    initAuthNavigation();

});

/*=====================================================
    PRELOADER
=====================================================*/

function initPreloader(){

    const preloader = document.getElementById("preloader");

    if(!preloader) return;

    window.addEventListener("load", ()=>{

        preloader.style.opacity = "0";
        preloader.style.visibility = "hidden";

        setTimeout(()=>{
            preloader.remove();
        },700);

    });

}

/*=====================================================
    STICKY NAVBAR
=====================================================*/

function initNavbar(){

    const header = document.querySelector(".header");

    if(!header) return;

    window.addEventListener("scroll",()=>{

        if(window.scrollY > 60){

            header.classList.add("sticky");

        }else{

            header.classList.remove("sticky");

        }

    });

}

/*=====================================================
    SCROLL PROGRESS BAR
=====================================================*/

function initScrollProgress(){

    const progress = document.querySelector(".progress-bar");

    if(!progress) return;

    window.addEventListener("scroll",()=>{

        const total =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const current = window.scrollY;

        const width = (current / total) * 100;

        progress.style.width = width + "%";

    });

}

/*=====================================================
    MOBILE MENU
=====================================================*/

function initMobileMenu(){

    const menuBtn = document.querySelector(".menu-toggle");

    const mobileMenu = document.querySelector(".mobile-menu");

    const overlay = document.querySelector(".overlay");

    const closeBtn = document.querySelector(".close-menu");

    if(!menuBtn || !mobileMenu) return;

    menuBtn.addEventListener("click",()=>{

        mobileMenu.classList.add("active");

        if(overlay)
            overlay.classList.add("active");

        document.body.style.overflow="hidden";

    });

    function closeMenu(){

        mobileMenu.classList.remove("active");

        if(overlay)
            overlay.classList.remove("active");

        document.body.style.overflow="";

    }

    if(closeBtn){

        closeBtn.addEventListener("click",closeMenu);

    }

    if(overlay){

        overlay.addEventListener("click",closeMenu);

    }

}

/*=====================================================
    THEME TOGGLE
=====================================================*/

function initTheme(){

    const btn = document.querySelector(".theme-toggle");

    if(!btn) return;

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme==="dark"){

        document.body.classList.add("dark");

        btn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    btn.addEventListener("click",()=>{

        document.body.classList.toggle("dark");

        const dark = document.body.classList.contains("dark");

        localStorage.setItem("theme",dark?"dark":"light");

        btn.innerHTML = dark
            ? '<i class="fa-solid fa-sun"></i>'
            : '<i class="fa-solid fa-moon"></i>';

    });

}

/*=====================================================
    SMOOTH SCROLL
=====================================================*/

function initSmoothScroll(){

    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link=>{

        link.addEventListener("click",(e)=>{

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if(!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior:"smooth"

            });

        });

    });

}

/*=====================================================
    BACK TO TOP
=====================================================*/

function initBackToTop(){

    let button = document.querySelector(".back-to-top");

    if(!button){

        button=document.createElement("button");

        button.className="back-to-top";

        button.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

        document.body.appendChild(button);

    }

    window.addEventListener("scroll",()=>{

        if(window.scrollY>500){

            button.classList.add("show");

        }else{

            button.classList.remove("show");

        }

    });

    button.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}



/*=====================================================
    HERO GSAP ANIMATION
=====================================================*/

function initHeroAnimations(){

    if(typeof gsap==="undefined") return;

    gsap.from(".hero-badge",{

        y:40,

        opacity:0,

        duration:1

    });

    gsap.from(".hero-content h1",{

        y:80,

        opacity:0,

        duration:1.2,

        delay:.2

    });

    gsap.from(".hero-content p",{

        y:40,

        opacity:0,

        duration:1,

        delay:.5

    });

    gsap.from(".hero-buttons",{

        y:30,

        opacity:0,

        duration:1,

        delay:.8

    });

    gsap.from(".hero-search",{

        x:100,

        opacity:0,

        duration:1.2,

        delay:.5

    });

}

/*=====================================================
    AOS INIT
=====================================================*/

if(typeof AOS!=="undefined"){

    AOS.init({

        duration:1000,

        once:true,

        offset:80

    });

}

/*=====================================================
    ACTIVE NAV LINK HIGH LIGHTER
=====================================================*/

function initActiveNavLink() {
    const path = window.location.pathname;
    const page = path.split("/").pop() || "index.html";
    const links = document.querySelectorAll(".nav-links a, .mobile-menu a");
    links.forEach(link => {
        const href = link.getAttribute("href");
        if (href === page || (page === "" && href === "index.html")) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
}

/*=====================================================
    AUTHENTICATION NAVIGATION UPDATE
=====================================================*/

function initAuthNavigation() {
    const user = localStorage.getItem("ujjainUser");
    const navBtn = document.getElementById("navAuthBtn");
    const mobileBtn = document.getElementById("mobileAuthBtn");
    if (user) {
        if (navBtn) {
            navBtn.textContent = "Dashboard";
            navBtn.href = "dashboard.html";
        }
        if (mobileBtn) {
            mobileBtn.textContent = "Dashboard";
            mobileBtn.href = "dashboard.html";
        }
    } else {
        if (navBtn) {
            navBtn.textContent = "Login";
            navBtn.href = "login.html";
        }
        if (mobileBtn) {
            mobileBtn.textContent = "Login";
            mobileBtn.href = "login.html";
        }
    }
}
window.addEventListener('load', () => { const l = document.getElementById('pageLoader'); if (l) { l.style.opacity = '0'; l.style.visibility = 'hidden'; setTimeout(() => l.style.display = 'none', 300); } });
