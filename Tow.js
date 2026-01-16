document.addEventListener("DOMContentLoaded", function() {

    // 1. MOBILE MENU TOGGLE
    const hamburger = document.getElementById("hamburger");
    const closeMenu = document.getElementById("closeMenu");
    const mobileNav = document.getElementById("mobileNav");

    hamburger.addEventListener("click", () => {
        mobileNav.classList.add("active");
        document.body.style.overflow = "hidden"; // Prevent background scroll
    });

    closeMenu.addEventListener("click", () => {
        mobileNav.classList.remove("active");
        document.body.style.overflow = "auto";
    });

    // 2. THEME TOGGLE
    const themeToggle = document.getElementById("themeToggle");
    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "light" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", next);
        themeToggle.innerText = next === "light" ? "🌙" : "☀️";
    });

    // 3. DIASPORA BOOKING SIMULATION
    window.secureBooking = function() {
        const name = prompt("Please enter your name for Diaspora secure booking:");
        if (name) {
            alert(`✅ Thank you ${name}. Roy's Security Team will contact your relatives in Zimbabwe immediately.`);
        }
    };
});