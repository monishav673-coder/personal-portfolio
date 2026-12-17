
// ========================================
// MONISHA VADIVEL - PORTFOLIO JAVASCRIPT
// ========================================

// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", String(isOpen));

    });


    // CLOSE MENU AFTER CLICKING A LINK
    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        });

    });


    // CLOSE MENU WHEN CLICKING OUTSIDE
    document.addEventListener("click", function (event) {

        if (
            !menuBtn.contains(event.target) &&
            !navLinks.contains(event.target)
        ) {

            navLinks.classList.remove("active");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

        }

    });

}


// AUTOMATIC FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".section-heading, .about-card, .skill-card, .project-card, .contact-card"
);

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    revealElements.forEach(function (element) {

        element.classList.add("reveal");

        observer.observe(element);

    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}


// PROFILE IMAGE ERROR CHECK
const profileImage = document.querySelector(".profile-photo");

if (profileImage) {

    profileImage.addEventListener("error", function () {

        console.error(
            "Image not found. Check that me.jpeg is inside the Personal-Portfolio folder."
        );

    });

}


// WELCOME MESSAGE
console.log("Welcome to Monisha Vadivel's Portfolio!");
