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
                    tabTitle.innerText = this.innerText.replace(/[^\w\s]/gi, '');
                }
            });
        });
    });

    // 3. DISPATCH ACCEPTANCE LOGIC
    const acceptBtns = document.querySelectorAll(".btn-accept");
    acceptBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            // Interaction: Change to blue on click
            this.style.backgroundColor = "var(--primary)";
            alert("🚛 Dispatch Confirmed! Driver notified. Tracking link sent to customer. Roy's Security Team is monitoring the recovery.");
            this.innerText = "Dispatched";
            this.disabled = true;
        });
    });

});

// Global Function for Internal Tab Switching
function switchTab(tabId) {
    const btn = document.querySelector(`[data-tab="${tabId}"]`);
    if(btn) btn.click();
}