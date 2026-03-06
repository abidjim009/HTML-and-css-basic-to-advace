const buttons = document.querySelectorAll(".theme-toggle button");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(theme) {
    buttons.forEach(btn => btn.classList.remove("active"));

    if (theme === "dark") {
        document.body.classList.add("dark");
        document.querySelector('[data-theme="dark"]').classList.add("active");
    } 
    else if (theme === "light") {
        document.body.classList.remove("dark");
        document.querySelector('[data-theme="light"]').classList.add("active");
    } 
    else {
        if (systemDark.matches) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
        document.querySelector('[data-theme="device"]').classList.add("active");
    }

    localStorage.setItem("theme", theme);
}

buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        applyTheme(btn.dataset.theme);
    });
});

// Load saved theme
const savedTheme = localStorage.getItem("theme") || "device";
applyTheme(savedTheme);
