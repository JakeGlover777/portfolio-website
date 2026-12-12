function showPage(id) {
    document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
    document.getElementById(id).classList.add("active");

    document.body.classList.toggle("contact-active", id === "contact");

    window.scrollTo({ top: 0, behavior: "smooth" });
}

const nav = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    if (!document.body.classList.contains("contact-active")) {
        nav.classList.toggle("scrolled", window.scrollY > 80);
    }
});

/* Local time */
function updateTime() {
    document.getElementById("time").textContent =
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

setInterval(updateTime, 1000);
updateTime();

/* Theme toggle */
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("change", () => {
    document.body.classList.remove("dark", "light");
    document.body.classList.add(toggle.value);
});
