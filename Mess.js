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

    // 2. CHAT SWITCHING LOGIC
    const chatItems = document.querySelectorAll(".chat-item");
    chatItems.forEach(item => {
        item.addEventListener("click", function() {
            // Requirements: Make active BLUE
            chatItems.forEach(i => i.classList.remove("active"));
            this.classList.add("active");
            
            // Simulation: Update Header Name
            const name = this.querySelector("h4").innerText;
            document.querySelector(".header-user h3").innerText = name;
            
            // Interaction: Change background color briefly on click
            this.style.backgroundColor = "rgba(0, 86, 179, 0.1)";
        });
    });

    // 3. SEND MESSAGE LOGIC
    const sendBtn = document.getElementById("sendBtn");
    const chatInput = document.getElementById("chatInput");
    const messageArea = document.getElementById("messageArea");

    function sendMessage() {
        const text = chatInput.value.trim();
        if (text !== "") {
            const now = new Date();
            const time = now.getHours() + ":" + now.getMinutes();
            
            const msgHtml = `
                <div class="msg sent fade-in">
                    <p>${text}</p>
                    <span class="msg-time">${time}</span>
                </div>
            `;
            messageArea.innerHTML += msgHtml;
            chatInput.value = "";
            
            // Scroll to bottom
            messageArea.scrollTop = messageArea.scrollHeight;

            // Requirements: Send button interaction (Blue flash)
            sendBtn.style.backgroundColor = "#003366";
            setTimeout(() => sendBtn.style.backgroundColor = "var(--primary)", 200);
        }
    }

    sendBtn.addEventListener("click", sendMessage);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") sendMessage();
    });

});