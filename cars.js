const slides = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;
let autoSlide = setInterval(nextSlide, 7000);

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(currentIndex);
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

slides.forEach((slide) => {
  const car = slide.querySelector(".car");
  const detail = slide.querySelector(".car-detail");
  const closeBtn = slide.querySelector(".close-detail");

  if (car && detail && closeBtn) {
    car.addEventListener("click", () => {
      car.classList.add("shift-left");
      detail.classList.add("active");
      clearInterval(autoSlide);
    });

    closeBtn.addEventListener("click", () => {
      car.classList.remove("shift-left");
      detail.classList.remove("active");
      autoSlide = setInterval(nextSlide, 7000);
    });
  }
});

if (document.fonts) {
  document.fonts.ready.then(() => {
    document.body.classList.add("fonts-loaded");
  });
} else {
  window.onload = () => document.body.classList.add("fonts-loaded");
}

document.querySelectorAll(".sound-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    let sound = new Audio(btn.dataset.sound);
    sound.play();
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal");
        entry.target.style.transitionDelay = `${index * 0.2}s`;
        observer.unobserve(entry.target); // biar ga replay terus
      }
    });
  },
  { threshold: 0.2 }
);

document
  .querySelectorAll(
    "#features .feature-card, \
     #gallery img, \
     #why-lamborghini .content, \
     #testimonials .testimonial-card, \
     footer"
  )
  .forEach((el) => observer.observe(el));

// === Highlight active navbar link otomatis ===
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });
});
