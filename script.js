document.addEventListener("DOMContentLoaded", () => {
    const beginBtn = document.getElementById("beginBtn");
    const messageSection = document.getElementById("message");
    const letterCard = document.getElementById("letterCard");
    const letterPanel = document.getElementById("letterPanel");

    if (!letterCard || !letterPanel) {
        console.error("Letter elements not found.");
        return;
    }

    let timer = null;

    beginBtn?.addEventListener("click", () => {
        messageSection?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    letterCard.addEventListener("click", () => {
        const opening = !letterCard.classList.contains("open");

        clearTimeout(timer);

        if (opening) {
            letterCard.classList.add("open");
            letterCard.setAttribute("aria-expanded", "true");

            letterPanel.hidden = false;

            requestAnimationFrame(() => {
                letterPanel.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        } else {
            letterCard.classList.remove("open");
            letterCard.setAttribute("aria-expanded", "false");
            letterPanel.hidden = true;
        }
    });
});
