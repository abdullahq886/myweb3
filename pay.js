document.addEventListener("DOMContentLoaded", function() {

    // 1. DYNAMIC SIZE SELECTION
    const sizeCards = document.querySelectorAll(".size-card");
    const summarySize = document.getElementById("summary-size");
    const summaryPrice = document.getElementById("summary-price");

    sizeCards.forEach(card => {
        card.addEventListener("click", function() {
            // Requirements: Blue color on active (handled via CSS class)
            sizeCards.forEach(c => c.classList.remove("selected"));
            this.classList.add("selected");

            // Update Summary
            const price = this.getAttribute("data-price");
            const size = this.getAttribute("data-size");
            summarySize.innerText = size;
            summaryPrice.innerText = `$${price}.00`;
            
            // Interaction: Pulse price color
            summaryPrice.style.color = "var(--secondary)";
            setTimeout(() => summaryPrice.style.color = "var(--primary)", 300);
        });
    });

    // 2. PAYMENT METHOD TABS
    const methodTabs = document.querySelectorAll(".method-tab");
    methodTabs.forEach(tab => {
        tab.addEventListener("click", function() {
            methodTabs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");

            const method = this.getAttribute("data-method");
            document.getElementById("local-method").classList.toggle("active", method === "local");
            document.getElementById("intl-method").classList.toggle("active", method === "intl");
        });
    });

    // 3. PAYMENT SIMULATION (PAYNOW / VISA)
    const payNowBtn = document.getElementById("payNowBtn");
    const stripeBtn = document.getElementById("stripeBtn");
    const successOverlay = document.getElementById("successOverlay");

    [payNowBtn, stripeBtn].forEach(btn => {
        btn.addEventListener("click", function() {
            if (summaryPrice.innerText === "$0.00") {
                alert("⚠️ Please select a car size first.");
                return;
            }

            this.innerText = "Processing Securely...";
            this.disabled = true;

            // Simulated Delay for Payment Confirmation
            setTimeout(() => {
                document.getElementById("finalVehicle").innerText = summarySize.innerText;
                successOverlay.classList.add("active");
            }, 2500);
        });
    });

    // 4. THEME TOGGLE
    const themeBtn = document.getElementById("themeToggle");
    themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
        html.setAttribute("data-theme", next);
        themeBtn.innerText = next === "light" ? "🌙" : "☀️";
    });

});