// script.js
document.addEventListener("DOMContentLoaded", () => {
    // Add mouse hover tracking for interactive lighting effect on cards
    const cards = document.querySelectorAll(".card");

    document.getElementById("cards").onmousemove = e => {
        for(const card of cards) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty("--mouse-x", `${x}px`);
            card.style.setProperty("--mouse-y", `${y}px`);
        }
    };
});
