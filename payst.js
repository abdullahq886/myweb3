document.addEventListener("DOMContentLoaded", function() {

    // 1. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const isDark = html.getAttribute("data-theme") === "dark";
        html.setAttribute("data-theme", isDark ? "light" : "dark");
        themeBtn.innerText = isDark ? "🌙" : "☀️";
        localStorage.setItem("dashboard-theme", html.getAttribute("data-theme"));
    });

    // 2. DYNAMIC STATE SWITCHER (FOR TESTING)
    // In a real scenario, the URL would have a parameter like ?status=success
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get('status');

    if (status === 'failure') {
        document.getElementById("successView").style.display = "none";
        document.getElementById("failureView").style.display = "block";
    }

    // 3. AUTO-CLOSE (Optional)
    // Redirecting user to dashboard after 10 seconds of success
    /*
    if (!status || status === 'success') {
        setTimeout(() => {
            alert("Security: Returning to Dashboard to track your audit progress.");
            window.location.href = 'Seller-Dashboard.html';
        }, 10000);
    }
    */

});