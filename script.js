/* =========================================
   OBOAFOC TALKSHOW
   INTERACTIVE WEBSITE FUNCTIONS
   YAXO-SYSTEMS
========================================= */
/* 1. MOBILE NAVIGATION */
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
    );
    menuButton.textContent = isOpen ? "×" : "☰";
});
/* 2. CLOSE MENU AFTER CLICKING A LINK */
document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );
        menuButton.textContent = "☰";
    });
});
/* 3. AUTOMATIC COPYRIGHT YEAR */
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
/* 4. BUSINESS EMAIL CONFIGURATION */
// Add Oboafoc's approved business email here later.
const businessEmail = "";
const emailLink = document.getElementById("email-link");
if (emailLink && businessEmail) {
    emailLink.href = `mailto:${businessEmail}`;
}
/* 5. CONTACT BUTTON PLACEHOLDER */
if (emailLink && !businessEmail) {
    emailLink.addEventListener("click", (event) => {
        event.preventDefault();
        alert(
            "Business contact details will be added soon. Thank you for your interest in Oboafoc Talkshow."
        );
    });
}
/* =========================================
   WEBSITE INITIALIZATION COMPLETE
========================================= */
console.log("Oboafoc Talkshow website initialized successfully.");
