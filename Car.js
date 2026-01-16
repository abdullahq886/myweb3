document.addEventListener("DOMContentLoaded", function() {

    // 1. MOBILE MENU TOGGLE
    const menuBtn = document.getElementById("menuBtn");
    const closeBtn = document.getElementById("closeBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    menuBtn.addEventListener("click", () => mobileMenu.classList.add("active"));
    closeBtn.addEventListener("click", () => mobileMenu.classList.remove("active"));

    // 2. THEME ENGINE
    const themeBtn = document.getElementById("themeToggle");
    const html = document.documentElement;

    themeBtn.addEventListener("click", () => {
        const current = html.getAttribute("data-theme");
        const next = current === "light" ? "dark" : "light";
        html.setAttribute("data-theme", next);
        themeBtn.innerText = next === "light" ? "🌙" : "☀️";
    });

    // 3. BOOKING BUTTONS (Dynamic Form Selection)
    const bookingButtons = document.querySelectorAll(".open-booking");
    const carDropdown = document.getElementById("selectedCar");

    bookingButtons.forEach(btn => {
        btn.addEventListener("click", function() {
            const carName = this.getAttribute("data-car");
            carDropdown.value = carName;
            
            // Requirements: Blue color on click
            this.style.backgroundColor = "var(--primary)";
            this.style.color = "white";

            // Scroll to form
            document.getElementById("contact").scrollIntoView({ behavior: 'smooth' });
        });
    });

    // 4. ACTIVE NAVIGATION LINK (BLUE)
    const navLinks = document.querySelectorAll(".nav-links a, .mobile-nav a");
    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");
            mobileMenu.classList.remove("active"); // Auto close mobile menu
        });
    });

    // 5. FORM SUBMISSION SIMULATION
    const bookingForm = document.getElementById("bookingForm");
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("🛡️ Security Check Passed! Roy's Security Team has received your booking request. We will contact you via WhatsApp shortly.");
        bookingForm.reset();
    });

});