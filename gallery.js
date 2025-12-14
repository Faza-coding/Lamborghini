// Fade-in animation observer
document.addEventListener("DOMContentLoaded", () => {
  const elems = document.querySelectorAll(".fade-in-up");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  elems.forEach((el) => obs.observe(el));
});

/* FILTER */
const filterButtons = document.querySelectorAll(".filter-btn");
const gridItems = document.querySelectorAll(".grid-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    gridItems.forEach((item) => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "inline-block";
      } else {
        item.style.display = "none";
      }
    });
  });
});

/* FULLSCREEN VIEWER with prev/next */
const viewer = document.getElementById("viewer");
const viewerImg = document.getElementById("viewer-img");
const viewerCaption = document.getElementById("viewer-caption");
const btnClose = document.getElementById("viewer-close");
const btnPrev = document.getElementById("viewer-prev");
const btnNext = document.getElementById("viewer-next");

let visibleItems = []; // array of currently visible grid items (after filter)
let currentIndex = 0;

function refreshVisibleItems() {
  visibleItems = Array.from(document.querySelectorAll(".grid-item")).filter(
    (i) => i.style.display !== "none"
  );
}
refreshVisibleItems();

// open viewer when clicking an image
document.querySelectorAll(".grid-item img").forEach((img, idx) => {
  img.addEventListener("click", (e) => {
    refreshVisibleItems();
    // find index among visibleItems
    const parent = img.closest(".grid-item");
    currentIndex = visibleItems.indexOf(parent);
    openViewer();
  });
});

function openViewer() {
  if (visibleItems.length === 0) return;
  const item = visibleItems[currentIndex];
  const src = item.querySelector("img").getAttribute("src");
  const title = item.dataset.title || "";
  viewerImg.src = src;
  viewerCaption.textContent = title;
  viewer.classList.add("show");
  viewer.setAttribute("aria-hidden", "false");
}

function closeViewer() {
  viewer.classList.remove("show");
  viewer.setAttribute("aria-hidden", "true");
  viewerImg.src = "";
}

function showPrev() {
  if (visibleItems.length === 0) return;
  currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
  openViewer();
}
function showNext() {
  if (visibleItems.length === 0) return;
  currentIndex = (currentIndex + 1) % visibleItems.length;
  openViewer();
}

btnClose.addEventListener("click", closeViewer);
btnPrev.addEventListener("click", showPrev);
btnNext.addEventListener("click", showNext);

// keyboard navigation
document.addEventListener("keydown", (e) => {
  if (!viewer.classList.contains("show")) return;
  if (e.key === "Escape") closeViewer();
  if (e.key === "ArrowLeft") showPrev();
  if (e.key === "ArrowRight") showNext();
});

// click outside to close
viewer.addEventListener("click", (e) => {
  if (e.target === viewer) closeViewer();
});

// Recompute visible items when filter changes (so viewer navigation respects filter)
filterButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    // small delay to let display changes apply
    setTimeout(refreshVisibleItems, 60);
  })
);

// Optional: swipe support for mobile (simple)
let touchStartX = 0;
let touchEndX = 0;
viewerImg.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
});
viewerImg.addEventListener("touchend", (e) => {
  touchEndX = e.changedTouches[0].screenX;
  if (touchEndX - touchStartX > 50) showPrev();
  else if (touchStartX - touchEndX > 50) showNext();
});
