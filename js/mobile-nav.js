/* =========================================
   MOBILE NAVIGATION
   Desktop navigation remains unchanged.
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const toggles = document.querySelectorAll(".mobile-menu-toggle");

    toggles.forEach((toggle) => {
        const nav = toggle.closest(".nav-glass")?.querySelector(".nav-menu");
        if (!nav) return;

        nav.id = "mobileNavigation";

        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("mobile-nav-open");
            toggle.classList.toggle("is-open", isOpen);
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
        });

        nav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                nav.classList.remove("mobile-nav-open");
                toggle.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open navigation menu");
            });
        });
    });
});
