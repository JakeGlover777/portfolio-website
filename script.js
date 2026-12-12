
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
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth"
    });
}

// ========================================
// NAVBAR SCROLL ANIMATION
// ========================================

const nav = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (!document.body.classList.contains("contact-active")) {

        nav.classList.toggle(
            "scrolled",
            window.scrollY > 80
        );

    }

});

// ========================================
// LOCAL TIME
// ========================================

function updateTime() {

    document.getElementById("time").textContent =
        new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit"
        });

}

setInterval(updateTime, 1000);

updateTime();

// ========================================
// THEME TOGGLE
// ========================================

const toggle = document.getElementById("themeToggle");

toggle.addEventListener("change", () => {

    document.body.classList.remove("dark", "light");

    document.body.classList.add(toggle.value);

});
