document.addEventListener("DOMContentLoaded", function() {

    // 1. FAQ ACCORDION LOGIC
    const accHeaders = document.querySelectorAll(".acc-header");
    accHeaders.forEach(header => {
        header.addEventListener("click", function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.display === "block";
            
            // Close all others
            document.querySelectorAll(".acc-content").forEach(c => c.style.display = "none");
            
            // Toggle current
            content.style.display = isOpen ? "none" : "block";
        });
    });

    // 2. SCROLL REVEAL (Simple)
    const revealElements = document.querySelectorAll(".process-card, .feature-box");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s ease-out";
        observer.observe(el);
    });

});