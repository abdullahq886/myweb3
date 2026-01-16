document.addEventListener("DOMContentLoaded", function() {

    // 1. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
        html.setAttribute("data-theme", next);
        themeBtn.innerText = next === "light" ? "🌙" : "☀️";
        localStorage.setItem("dashboard-theme", next);
    });

    // 2. TAB SWITCHING LOGIC
    const navItems = document.querySelectorAll(".nav-item");
    const tabContents = document.querySelectorAll(".tab-content");

    navItems.forEach(item => {
        item.addEventListener("click", function() {
            // Requirements: Make it BLUE on click (handled via CSS .active)
            navItems.forEach(nav => nav.classList.remove("active"));
            this.classList.add("active");

            const targetTab = this.getAttribute("data-tab");
            tabContents.forEach(tab => {
                tab.classList.remove("active");
                if (tab.id === targetTab) {
                    tab.classList.add("active");
                }
            });
        });
    });

    // 3. MESSENGER SIMULATION
    const chatInput = document.querySelector(".chat-input-area input");
    const sendBtn = document.querySelector(".chat-input-area button");

    if(sendBtn) {
        sendBtn.addEventListener("click", () => {
            if(chatInput.value.trim() !== "") {
                alert("🛡️ Roy's Security: Message sent securely to seller.");
                chatInput.value = "";
            }
        });
    }

});