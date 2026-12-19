
// ======================================
// MANIKANTA INDUSTRIES - JAVASCRIPT
// ======================================

// 1. Select navigation elements
const menuToggle = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

// 2. Open and close mobile navigation
if (menuToggle && navbar) {

    menuToggle.addEventListener("click", function () {

        navbar.classList.toggle("active");

        // Update accessibility state
        const isOpen = navbar.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        // Change menu icon
        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

}

// 3. Close navigation after clicking a link
if (navbar && menuToggle) {

    const navLinks = navbar.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}

// 4. Welcome message in browser console
console.log("Welcome to Manikanta Industries Website!");
