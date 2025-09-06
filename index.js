// ================= HERO SLIDER =================
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    dots[i].classList.remove("active");
  });
  slides[index].classList.add("active");
  dots[index].classList.add("active");
  currentSlide = index;
}

// Auto Slide every 7s (was 5s)
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 7000);


// ================= MENU SLIDER =================
const track = document.querySelector('.menu-track');
let menuIndex = 0;
const cardWidth = 280; // menu-card width + margin
const totalCards = track.children.length;

// Add smooth transition
track.style.transition = "transform 1s ease";

function autoSlide() {
  menuIndex++;
  if (menuIndex >= totalCards) {
    menuIndex = 0; // loop back to start
  }
  track.style.transform = `translateX(-${menuIndex * cardWidth}px)`;
}

// Auto sliding every 5s (was 3s)
setInterval(autoSlide, 5000);


document.addEventListener("DOMContentLoaded", () => {
  const testimonials = document.querySelectorAll(".testimonial");
  let tIndex = 0;

  function showTestimonial(i) {
    testimonials.forEach((t, idx) => {
      t.classList.toggle("active", idx === i);
    });
  }

  setInterval(() => {
    tIndex = (tIndex + 1) % testimonials.length;
    showTestimonial(tIndex);
  }, 7000); // change every 7s
});
