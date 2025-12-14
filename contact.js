// Scroll Animation
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fade-in-up");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  elements.forEach((el) => observer.observe(el));
});

// OPTIONAL: Form alert
document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Your message has been sent successfully!");
});
