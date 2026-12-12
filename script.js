
// ========================================
// PAGE NAVIGATION
// ========================================

function showPage(id) {

    const selectedPage = document.getElementById(id);

    if (!selectedPage) {
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    selectedPage.classList.add("active");

    document.body.classList.toggle(
        "contact-active",
        id === "contact"
    );

    window.scrollTo({
        top: 0,
        behavior: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth"
    });

}

// ========================================
// NAVBAR SCROLL ANIMATION
// ========================================

const nav = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    nav.classList.toggle(
        "scrolled",
        window.scrollY > 80 &&
        !document.body.classList.contains("contact-active")
    );

});

// ========================================
// UK LOCAL TIME
// ========================================

const timeElement = document.getElementById("time");

function updateTime() {

    timeElement.textContent = new Date().toLocaleTimeString(
        "en-GB",
        {
            timeZone: "Europe/London",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true
        }
    ).toUpperCase();

}

updateTime();

setInterval(updateTime, 1000);

// ========================================
// AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// ========================================
// THEME SWITCH
// ========================================

const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {

    const isDark = theme === "dark";

    document.body.classList.toggle("dark", isDark);
    document.body.classList.toggle("light", !isDark);

    themeToggle.setAttribute(
        "aria-checked",
        String(isDark)
    );

    themeToggle.title = isDark
        ? "Switch to light mode"
        : "Switch to dark mode";

}

// ========================================
// LOAD SAVED THEME
// ========================================

let savedTheme = "dark";

try {

    const storedTheme = localStorage.getItem("portfolio-theme");

    if (storedTheme === "light" || storedTheme === "dark") {
        savedTheme = storedTheme;
    }

} catch (error) {

    console.warn("Theme storage is unavailable.");

}

applyTheme(savedTheme);

// ========================================
// HANDLE THEME SWITCH CLICK
// ========================================

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.body.classList.contains("dark")
            ? "dark"
            : "light";

    const newTheme =
        currentTheme === "dark"
            ? "light"
            : "dark";

    applyTheme(newTheme);

    try {

        localStorage.setItem("portfolio-theme", newTheme);

    } catch (error) {

        console.warn("Unable to save theme preference.");

    }

});

// ========================================
// EXPAND AND COLLAPSE PROJECT DETAILS
// ========================================

function toggleProject(projectId, button) {

    const projectDetails = document.getElementById(projectId);

    if (!projectDetails || !button) {
        return;
    }

    const isExpanded =
        button.getAttribute("aria-expanded") === "true";

    projectDetails.hidden = isExpanded;

    button.setAttribute(
        "aria-expanded",
        String(!isExpanded)
    );

    button.textContent = isExpanded
        ? "View Project →"
        : "Close Project ↑";

}
