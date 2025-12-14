document.addEventListener("DOMContentLoaded", () => {
  // Semua elemen yang akan dianimasikan
  const animatedElements = document.querySelectorAll(
    ".fade-in, .fade-in-up, .ferruccio-title, .ferruccio-photo, .quote-box, .car-right"
  );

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

  animatedElements.forEach((el) => observer.observe(el));

  // Auto aktif menu berdasarkan halaman
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link) => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });
});
