const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".slider__dot");
const prevButton = document.querySelector(".slider__arrow--prev");
const nextButton = document.querySelector(".slider__arrow--next");

let current = 0;

function showSlide(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
        slide.classList.toggle("slide--active", i === current);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("slider__dot--active", i === current);
    });
}

prevButton.addEventListener("click", () => showSlide(current - 1));
nextButton.addEventListener("click", () => showSlide(current + 1));

dots.forEach((dot, i) => {
    dot.addEventListener("click", () => showSlide(i));
});
