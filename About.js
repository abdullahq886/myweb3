document.addEventListener("DOMContentLoaded", function() {

    // 1. SCROLL REVEAL ANIMATION
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll(".mv-card, .trade-box, .stat-card");
    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

    // 2. ACTIVE LINK (BLUE COLOR) - Logic shared with other pages
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav a");

    navLinks.forEach(link => {
        if (link.getAttribute("href") === currentPath) {
            link.classList.add("active");
            link.style.color = "var(--primary)"; // Ensure it turns blue
        }
    });

});