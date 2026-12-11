document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");

    if (!toggleBtn || !navMenu) return;

    const setMenuState = (isOpen) => {
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
        navMenu.classList.toggle("is-open", isOpen);
        toggleBtn.textContent = isOpen ? "×" : "+";
    };

    toggleBtn.addEventListener("click", () => {
        const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
        setMenuState(!currentlyOpen);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("click", (event) => {
        if (!toggleBtn.contains(event.target) && !navMenu.contains(event.target)) {
            setMenuState(false);
        }
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenuState(false);
        }
    });
    // Close menu when resizing across breakpoints so stale open state doesn't linger
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    desktopQuery.addEventListener("change", () => {
        setMenuState(false);
    });
});