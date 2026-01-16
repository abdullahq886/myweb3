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

    // 2. PASSWORD VISIBILITY TOGGLE
    const togglePass = document.getElementById("togglePass");
    const passInput = document.getElementById("loginPass");

    togglePass.addEventListener("click", () => {
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        togglePass.innerText = isPass ? "👁️‍🗨️" : "👁️";
        // Requirements: Toggle Blue color briefly
        togglePass.style.color = "var(--primary)";
        setTimeout(() => togglePass.style.color = "inherit", 200);
    });

    // 3. SWITCH BETWEEN LOGIN & FORGOT PASSWORD
    const loginView = document.getElementById("loginView");
    const forgotView = document.getElementById("forgotView");
    const showForgot = document.getElementById("showForgot");
    const backToLogin = document.getElementById("backToLogin");

    showForgot.addEventListener("click", () => {
        loginView.classList.remove("active");
        forgotView.classList.add("active");
    });

    backToLogin.addEventListener("click", () => {
        forgotView.classList.remove("active");
        loginView.classList.add("active");
    });

    // 4. FORM SUBMISSION (Phase 1 Simulation)
    document.getElementById("loginForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("loginEmail").value;
        // Logic: Turn button blue on click (handled by CSS :active)
        alert(`Security Check: Authenticating ${email}... Please wait.`);
    });

    document.getElementById("forgotForm").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Security reset link has been dispatched. Please check your verified email inbox.");
    });

});