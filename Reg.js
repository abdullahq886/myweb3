document.addEventListener("DOMContentLoaded", function() {

    // 1. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const isDark = html.getAttribute("data-theme") === "dark";
        const next = isDark ? "light" : "dark";
        html.setAttribute("data-theme", next);
        themeBtn.innerText = isDark ? "🌙" : "☀️";
    });

    // 2. ROLE SELECTION LOGIC
    const roleCards = document.querySelectorAll(".role-card");
    const nextBtn = document.getElementById("goToStep2");
    let selectedRole = "";

    roleCards.forEach(card => {
        card.addEventListener("click", function() {
            // Remove previous selections
            roleCards.forEach(c => c.classList.remove("selected"));
            
            // Requirements: Make it BLUE on click
            this.classList.add("selected");
            
            selectedRole = this.getAttribute("data-role");
            nextBtn.disabled = false; // Enable continue button
        });
    });

    // 3. STEP NAVIGATION
    const step1 = document.getElementById("step1");
    const step2 = document.getElementById("step2");
    const step2Dot = document.getElementById("step2Dot");
    const displayRole = document.getElementById("displayRole");

    nextBtn.addEventListener("click", () => {
        step1.classList.remove("active");
        step2.classList.add("active");
        step2Dot.classList.add("active");
        displayRole.innerText = selectedRole;
    });

    document.getElementById("goBack").addEventListener("click", () => {
        step2.classList.remove("active");
        step1.classList.add("active");
        step2Dot.classList.remove("active");
    });

    // 4. FINAL SUBMISSION
    document.getElementById("mainRegisterForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Simulation for Phase 1
        alert(`Verification email sent to ${email}. Please authorize your ${selectedRole} account to continue.`);
        // Redirect logic would go here
    });

});