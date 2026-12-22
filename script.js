const STORAGE_KEY_THEME = "idosr_theme_v1";

document.addEventListener("DOMContentLoaded", () => {
    // Thème clair / sombre
    if (localStorage.getItem(STORAGE_KEY_THEME) === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
    }
    document.getElementById("themeToggle").addEventListener("click", () => {
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        if (isDark) {
            document.documentElement.removeAttribute("data-theme");
            localStorage.setItem(STORAGE_KEY_THEME, "light");
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            localStorage.setItem(STORAGE_KEY_THEME, "dark");
        }
    });

    // Lightbox image OFPPT
    const lightbox = document.getElementById("lightbox");
    const openLightbox = document.getElementById("openLightbox");
    const closeLightbox = document.getElementById("closeLightbox");

    function hideLightbox() {
        lightbox.hidden = true;
        document.body.style.overflow = "";
    }

    openLightbox.addEventListener("click", () => {
        lightbox.hidden = false;
        document.body.style.overflow = "hidden";
    });
    closeLightbox.addEventListener("click", hideLightbox);
    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) hideLightbox();
    });
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !lightbox.hidden) hideLightbox();
    });
});
