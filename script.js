// ======================================
// 1. DARK MODE AND LIGHT MODE
// ======================================

const themeButton = document.getElementById("theme-toggle");

// Check previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme");

// Apply saved theme
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeButton.textContent = "☀️";
} else {
    themeButton.textContent = "🌙";
}

// Change theme when button is clicked
themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {

        themeButton.textContent = "☀️";

        localStorage.setItem("portfolio-theme", "light");

    } else {

        themeButton.textContent = "🌙";

        localStorage.setItem("portfolio-theme", "dark");

    }

});


// ======================================
// 2. WELCOME MESSAGE
// ======================================

console.log("Welcome to Abiksha's Portfolio!");


// ======================================
// 3. ACTIVE NAVIGATION
// ======================================

const sections = document.querySelectorAll("main section");

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// ======================================
// 4. BACK TO TOP BUTTON
// ======================================

// Create button
const topButton = document.createElement("button");

topButton.textContent = "↑";

topButton.id = "back-to-top";

topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);


// Button design
topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.padding = "12px 18px";
topButton.style.fontSize = "24px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#00d4ff";
topButton.style.color = "#07111e";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "1000";


// Show button when scrolling
window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});


// Scroll to top
topButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// 5. CONTACT LINK CHECK
// ======================================

console.log("Portfolio JavaScript loaded successfully!");