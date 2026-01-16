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

    // 2. RESEND TIMER LOGIC
    const resendBtn = document.getElementById("resendBtn");
    const timerDisplay = document.getElementById("timer");
    let timeLeft = 60;

    function startTimer() {
        resendBtn.disabled = true;
        const countdown = setInterval(() => {
            timeLeft--;
            timerDisplay.innerText = `(${timeLeft}s)`;
            
            if (timeLeft <= 0) {
                clearInterval(countdown);
                resendBtn.disabled = false;
                timerDisplay.innerText = "";
                timeLeft = 60;
            }
        }, 1000);
    }

    startTimer(); // Start on page load

    resendBtn.addEventListener("click", () => {
        // Requirements: Turn button color BLUE on click
        resendBtn.style.color = "var(--primary)";
        
        alert("Security: A fresh verification link has been dispatched to your inbox.");
        startTimer(); // Restart the countdown
    });

    // 3. BUTTON CLICK EFFECT
    const checkBtn = document.getElementById("checkInboxBtn");
    checkBtn.addEventListener("click", () => {
        // Interaction: Blue color feedback
        checkBtn.style.backgroundColor = "#003d82";
    });

});