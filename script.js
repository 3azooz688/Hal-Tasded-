const startScreen = document.querySelector(".start-screen");
const gallery = document.querySelector(".gallery");
const slides = document.querySelectorAll(".slide");

let current = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

function startShow() {
    startScreen.style.display = "none";
    gallery.style.display = "flex";
    current = 0;
    showSlide(current);
}

function next() {
    current++;
    if (current >= slides.length) {
        current = 0;
    }
    showSlide(current);
}

function prev() {
    current--;
    if (current < 0) {
        current = slides.length - 1;
    }
    showSlide(current);
}