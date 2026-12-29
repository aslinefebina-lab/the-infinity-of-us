(() => {
  "use strict";

  const beginBtn = document.getElementById("beginBtn");
  const messageSection = document.getElementById("message");
  const letterCard = document.getElementById("letterCard");
  const letterPanel = document.getElementById("letterPanel");

  if (!beginBtn || !messageSection || !letterCard || !letterPanel) {
    console.error("Project 3000: a required page element is missing.");
    return;
  }

  beginBtn.addEventListener("click", () => {
    messageSection.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  let revealTimer = null;

  letterCard.addEventListener("click", () => {
    const isOpening = !letterCard.classList.contains("open");
    letterCard.classList.toggle("open", isOpening);
    letterCard.setAttribute("aria-expanded", String(isOpening));

    if (revealTimer !== null) {
      window.clearTimeout(revealTimer);
      revealTimer = null;
    }

    if (isOpening) {
      revealTimer = window.setTimeout(() => {
        letterPanel.hidden = false;
        letterPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        revealTimer = null;
      }, 650);
    } else {
      letterPanel.hidden = true;
    }
  });
})();
