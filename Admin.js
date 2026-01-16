document.addEventListener("DOMContentLoaded", function() {

    // 1. TAB NAVIGATION LOGIC
    const navLinks = document.querySelectorAll(".nav-link");
    const tabPanes = document.querySelectorAll(".tab-pane");

    navLinks.forEach(link => {
        link.addEventListener("click", function() {
            // Requirement: Blue color on Active
            navLinks.forEach(l => l.classList.remove("active"));
            this.classList.add("active");

            const target = this.getAttribute("data-tab");
            tabPanes.forEach(pane => {
                pane.classList.remove("active");
                if (pane.id === target) pane.classList.add("active");
            });
        });
    });

    // 2. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const isDark = html.getAttribute("data-theme") === "dark";
        html.setAttribute("data-theme", isDark ? "light" : "dark");
        themeBtn.innerText = isDark ? "🌙" : "☀️";
    });

    // 3. ACTION HANDLERS (Simulated)
    document.querySelectorAll(".btn-approve").forEach(btn => {
        btn.addEventListener("click", function() {
            this.style.backgroundColor = "#1b5e20"; // Success deep
            alert("🔒 System Audit: Verification approved. Listing moved to LIVE status.");
        });
    });

    document.querySelectorAll(".btn-suspend").forEach(btn => {
        btn.addEventListener("click", function() {
            if(confirm("Are you sure you want to suspend this user? Roy's team will be notified.")) {
                this.closest("tr").style.opacity = "0.3";
                this.innerText = "Suspended";
            }
        });
    });

});

// Global Switch function for Dashboard internal links
function switchTab(tabId) {
    const btn = document.querySelector(`[data-nav="${tabId}"]`) || document.querySelector(`[data-tab="${tabId}"]`);
    if(btn) btn.click();
}