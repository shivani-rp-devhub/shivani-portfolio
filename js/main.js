const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

toggle.addEventListener("click", function () {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
});

links.querySelectorAll("a").forEach(function (a) {
  a.addEventListener("click", function () {
    links.classList.remove("open");
  });
});

const observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document
  .querySelectorAll(".section-title, .section-intro, .about-grid, .stats .stat, .skill-card, .timeline-item, .project-card, .journey-step, .training-card, .ai-card, .edu-item")
  .forEach(function (el) {
    el.classList.add("reveal");
    observer.observe(el);
  });

document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});
