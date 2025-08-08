let currentSlide = 0;

function updateSlider() {
  const slider = document.getElementById("slider");
  const cards = document.querySelectorAll(".slider .card");
  const cardWidth = cards[0].offsetWidth + 20; // card + gap
  const visibleCards = window.innerWidth >= 768 ? 2 : 1;
  const maxSlide = cards.length - visibleCards;
  const clampedIndex = Math.max(0, Math.min(currentSlide, maxSlide));
  slider.style.transform = `translateX(-${clampedIndex * cardWidth}px)`;
}

function nextSlide() {
  currentSlide++;
  updateSlider();
}

function prevSlide() {
  currentSlide--;
  updateSlider();
}

window.addEventListener("resize", updateSlider);
window.addEventListener("DOMContentLoaded", updateSlider);
