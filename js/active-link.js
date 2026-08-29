
document.addEventListener("DOMContentLoaded", () => {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu ul a");
    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPath) {
            link.classList.add("active");
        }
    });
});


document.addEventListener("DOMContentLoaded", function() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.querySelector(".mobile-menu");
    const overlay = document.querySelector(".overlay");
    const closeMenu = document.querySelector(".close-menu");

    if (menuToggle && mobileMenu && overlay) {
        menuToggle.addEventListener("click", function() {
            mobileMenu.classList.add("active");
            overlay.classList.add("active");
        });

        const closeFunc = function() {
            mobileMenu.classList.remove("active");
            overlay.classList.remove("active");
        };

        if (closeMenu) closeMenu.addEventListener("click", closeFunc);
        overlay.addEventListener("click", closeFunc);
        const mobileLinks = document.querySelectorAll(".mobile-menu ul a");
        mobileLinks.forEach(link => link.addEventListener("click", closeFunc));
    
    }
});

