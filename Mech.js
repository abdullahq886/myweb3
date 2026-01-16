document.addEventListener("DOMContentLoaded", function() {

    // 1. Theme Logic (Show Moon Only, Dark Disabled)
    const themeBtn = document.getElementById("themeToggle");

    // Force Light Theme
    document.documentElement.setAttribute("data-theme", "light");

    // Always show Moon icon
    themeBtn.innerText = "🌙";

    // Disable dark switching but keep button
    themeBtn.addEventListener("click", () => {
        document.documentElement.setAttribute("data-theme", "light");
        themeBtn.innerText = "🌙";
    });

    // 2. Mobile Menu Toggle
    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeMenu");
    const overlay = document.getElementById("mobileOverlay");

    menuBtn.addEventListener("click", () => overlay.classList.add("active"));
    closeBtn.addEventListener("click", () => overlay.classList.remove("active"));

    // 3. Active Link Color
    const links = document.querySelectorAll(".nav-links a, .mobile-nav a");
    links.forEach(link => {
        link.addEventListener("click", function() {
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
            this.style.color = "var(--primary)";
        });
    });

    // 4. Button Haptics
    const buttons = document.querySelectorAll("button");
    buttons.forEach(btn => {
        btn.addEventListener("mousedown", function() {
            this.style.transform = "scale(0.95)";
            this.style.backgroundColor = "var(--primary)";
            this.style.color = "#fff";
        });
        btn.addEventListener("mouseup", function() {
            this.style.transform = "scale(1)";
        });
    });

});
