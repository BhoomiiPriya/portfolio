// =====================
// Dynamic Footer Year
// =====================

document.getElementById("year").textContent =
new Date().getFullYear();


// =====================
// Typing Animation
// =====================

const roles = [
    "Machine Learning Enthusiast",
    "AI Researcher",
    "Data Science Student",
    "Future ML Engineer"
];

let roleIndex = 0;

function changeText() {

    document.getElementById("typing-text").textContent =
    roles[roleIndex];

    roleIndex = (roleIndex + 1) % roles.length;
}

changeText();

setInterval(changeText, 2000);


// =====================
// Fade-In Animation
// =====================

const fadeElements =
document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {

    fadeElements.forEach((element) => {

        const position =
        element.getBoundingClientRect().top;

        if(position < window.innerHeight - 100){

            element.classList.add("show");

        }

    });

});


// =====================
// Dark Mode Toggle
// =====================

const themeBtn =
document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

});