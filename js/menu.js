const menuToggle = document.querySelector(".site-header__menu-toggle");
const headerNav = document.querySelector(".site-header__nav");

const updateIcons = () => {
    if (window.lucide) {
        window.lucide.createIcons();
    } else {
        console.warn("Библиотека Lucide недоступна.");
    }
};

updateIcons();

if (menuToggle && headerNav) {
    const closeMenu = () => {
        headerNav.classList.remove("open");
        headerNav.inert = true;

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
        menuToggle.innerHTML = '<i data-lucide="menu"></i>';

        updateIcons();
    };

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && headerNav.classList.contains("open")) {
            closeMenu();
            menuToggle.focus();
        }
    });

    menuToggle.addEventListener("click", () => {
        const isOpen = headerNav.classList.toggle("open");
        headerNav.inert = !isOpen;

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Закрыть меню" : "Открыть меню",
        );

        menuToggle.innerHTML = isOpen
            ? '<i data-lucide="x"></i>'
            : '<i data-lucide="menu"></i>';

        updateIcons();
    });

    headerNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    const mobileMediaQuery = window.matchMedia("(max-width: 650px)");

    mobileMediaQuery.addEventListener("change", (event) => {
        if (!event.matches) {
            closeMenu();
        }
    });
}
