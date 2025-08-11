const typingText = document.getElementById("typing-text");
const textsToType = [
    "Halo, Saya Idris Efendi",
    "Web Developer",
    "IT Enthusiast"
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentText = textsToType[textIndex];

    if (isDeleting) {
        typingText.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        typingText.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % textsToType.length;
        typingText.classList.add("slide-up");
        setTimeout(() => typingText.classList.remove("slide-up"), 500);
    }

    setTimeout(typeEffect, typingSpeed);
}

window.onload = typeEffect;

// Smooth Scroll Animation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Form Submit Alert
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Pesan Anda telah terkirim!");
    this.reset();
});
// Modal Project
const modal = document.getElementById("project-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const closeModal = document.querySelector(".modal-close");

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", () => {
        const title = card.getAttribute("data-title");
        const desc = card.getAttribute("data-desc");
        const img = card.getAttribute("data-img");

        modalImg.src = img;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;

        modal.style.display = "block";
    });
});

closeModal.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});
