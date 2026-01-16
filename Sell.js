document.addEventListener("DOMContentLoaded", function() {

    // 1. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const isDark = html.getAttribute("data-theme") === "dark";
        html.setAttribute("data-theme", isDark ? "light" : "dark");
        themeBtn.innerText = isDark ? "🌙" : "☀️";
    });

    // 2. TAB NAVIGATION LOGIC
    const links = document.querySelectorAll(".menu-link");
    const panes = document.querySelectorAll(".tab-pane");
    const title = document.getElementById("tabTitle");

    links.forEach(link => {
        link.addEventListener("click", function() {
            // Requirements: Blue color on active (handled via CSS class)
            links.forEach(l => l.classList.remove("active"));
            this.classList.add("active");

            const target = this.getAttribute("data-tab");
            panes.forEach(pane => {
                pane.classList.remove("active");
                if (pane.id === target) {
                    pane.classList.add("active");
                    title.innerText = this.innerText.replace(/[^\w\s]/gi, ''); // Clean emoji for title
                }
            });
        });
    });

    // 3. PAYMENT BUTTON HAPTIC
    const payBtns = document.querySelectorAll(".btn-paynow, .btn-visa");
    payBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            this.style.backgroundColor = "var(--primary)";
            this.style.color = "white";
            alert("🛡️ Security: Redirecting to Secure Payment Gateway (PayNow/Visa)...");
        });
    });

});