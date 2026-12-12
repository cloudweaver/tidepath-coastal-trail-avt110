const slides = Array.from(document.querySelectorAll(".slideshow figure"));
const controls = document.querySelector(".controls");
const statusLine = controls.querySelector("output");
let current = 0;

function showSlide(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, position) => {
    slide.hidden = position !== current;
  });
  const title = slides[current].querySelector("strong").textContent;
  statusLine.textContent = (current + 1) + " / " + slides.length;
  statusLine.setAttribute("aria-label", "Slide " + (current + 1) + " of " + slides.length + ", " + title);
}

controls.querySelector("#prev").addEventListener("click", () => showSlide(current - 1));
controls.querySelector("#next").addEventListener("click", () => showSlide(current + 1));
showSlide(0);
controls.hidden = false;
