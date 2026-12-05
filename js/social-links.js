const socialLinks = document.querySelectorAll(".social-links a[data-goal]");

socialLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        if (typeof ym === "function") {
            try {
                ym(114900992, "reachGoal", link.dataset.goal);
            } catch (error) {
                console.error("Ошибка отправки цели Яндекс Метрики:", error);
            }
        }

        if (link.dataset.user && link.dataset.domain) {
            event.preventDefault();

            const email = `${link.dataset.user}@${link.dataset.domain}`;
            const mailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`;

            window.open(mailUrl, "_blank", "noopener");
        }
    });
});