document.addEventListener("DOMContentLoaded", function() {

    // 1. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const isDark = html.getAttribute("data-theme") === "dark";
        html.setAttribute("data-theme", isDark ? "light" : "dark");
        themeBtn.innerText = isDark ? "🌙" : "☀️";
    });

    // 2. TAB NAVIGATION
    const menuLinks = document.querySelectorAll(".menu-link");
    const panes = document.querySelectorAll(".tab-pane");
    const tabTitle = document.getElementById("tabTitle");

    menuLinks.forEach(link => {
        link.addEventListener("click", function() {
            // Requirements: Make active BLUE
            menuLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");

            const target = this.getAttribute("data-tab");
            panes.forEach(pane => {
                pane.classList.remove("active");
                if (pane.id === target) {
                    pane.classList.add("active");
                    // Update tab name in header
                    tabTitle.innerText = this.innerText.replace(/[^\w\s]/gi, '').trim();
                }
            });
        });
    });

    // 3. APPROVE BUTTON LOGIC
    const approveBtns = document.querySelectorAll(".btn-approve");
    approveBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            // Requirement: Blue interaction
            this.style.backgroundColor = "var(--primary)";
            alert("✅ Booking Approved! Roy's Security Team has been notified to send the digital rental contract to the Diaspora buyer.");
            this.closest("tr").style.opacity = "0.5";
            this.innerText = "Approved";
            this.disabled = true;
        });
    });

});

// Global switch for card buttons
function switchTab(tabId) {
    const btn = document.querySelector(`[data-tab="${tabId}"]`);
    if(btn) btn.click();
}