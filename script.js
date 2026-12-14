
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


// ========================================
// CONTACT FORM
// ========================================

const portfolioContactForm =
    document.getElementById("portfolioContactForm");

if (portfolioContactForm) {

    portfolioContactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const status =
            document.getElementById("contactFormStatus");

        const submitButton =
            portfolioContactForm.querySelector(".contact-submit");

        const buttonText =
            submitButton.querySelector("span");

        status.className = "";
        status.textContent = "";

        if (portfolioContactForm.action.includes("YOUR_FORM_ID")) {

            status.className = "error";
            status.textContent =
                "The contact form has not been configured yet.";

            return;
        }

        submitButton.disabled = true;
        buttonText.textContent = "Sending...";

        try {

            const response = await fetch(
                portfolioContactForm.action,
                {
                    method: "POST",
                    body: new FormData(portfolioContactForm),
                    headers: {
                        "Accept": "application/json"
                    }
                }
            );

            if (!response.ok) {
                throw new Error("Message submission failed.");
            }

            status.className = "success";

            status.textContent =
                "Message sent successfully. Thank you for getting in touch!";

            portfolioContactForm.reset();

        } catch (error) {

            status.className = "error";

            status.textContent =
                "Unable to send your message. Please try again or contact me directly by email.";

        } finally {

            submitButton.disabled = false;
            buttonText.textContent = "Send Message";

        }

    });

}

/* ========================================
   DIRECT PROJECT NAVIGATION
======================================== */

function openProject(projectId) {

    showPage('projects');

    requestAnimationFrame(() => {

        const project = document.getElementById(projectId);

        if (!project) {
            console.warn(`Project not found: ${projectId}`);
            return;
        }

        const toggle = project.querySelector(
            '.view-project-btn[aria-expanded="false"]'
        );

        if (toggle) {
            toggle.click();
        }

        requestAnimationFrame(() => {

            project.scrollIntoView({
                behavior: window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'instant' : 'smooth',
                block: 'start'
            });

        });

    });

}
/* ========================================
   MOBILE NAVIGATION
======================================== */

const mobileNav = document.getElementById("navbar");
const mobileNavList = mobileNav.querySelector("ul");

mobileNavList.id = "navigationLinks";

const mobileMenuButton = document.createElement("button");

mobileMenuButton.type = "button";
mobileMenuButton.className = "mobile-menu-toggle";

mobileMenuButton.setAttribute("aria-label", "Open navigation");
mobileMenuButton.setAttribute("aria-expanded", "false");
mobileMenuButton.setAttribute("aria-controls", "navigationLinks");

mobileMenuButton.innerHTML = `
    <span class="mobile-menu-label">Menu</span>
    <span class="hamburger-icon" aria-hidden="true">
        <span></span>
        <span></span>
        <span></span>
    </span>
`;

mobileNav.prepend(mobileMenuButton);
mobileNav.classList.add("mobile-ready");

function setMobileMenu(isOpen) {

    mobileNav.classList.toggle("menu-open", isOpen);

    mobileMenuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    mobileMenuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    mobileMenuButton.querySelector(
        ".mobile-menu-label"
    ).textContent = isOpen ? "Close" : "Menu";

}

mobileMenuButton.addEventListener("click", () => {

    setMobileMenu(
        !mobileNav.classList.contains("menu-open")
    );

});

mobileNavList.querySelectorAll("button, a").forEach(link => {

    link.addEventListener("click", () => {
        setMobileMenu(false);
    });

});

document.addEventListener("click", event => {

    if (!mobileNav.contains(event.target)) {
        setMobileMenu(false);
    }

});

document.addEventListener("keydown", event => {

    if (
        event.key === "Escape" &&
        mobileNav.classList.contains("menu-open")
    ) {
        setMobileMenu(false);
        mobileMenuButton.focus();
    }

});

window.matchMedia("(max-width: 768px)")
    .addEventListener("change", () => {
        setMobileMenu(false);
    });