const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");

        const cv =
          entry.target.querySelector(".counter-val[data-target]") ||
          (entry.target.dataset.target !== undefined ? entry.target : null);

        if (
          entry.target.classList.contains("counter-val") &&
          entry.target.dataset.target
        ) {
          animateCounter(entry.target);
        }

        entry.target
          .querySelectorAll(".counter-val[data-target]")
          .forEach(animateCounter);
      }
    });
  },
  { threshold: 0.15 },
);

document
  .querySelectorAll("[data-reveal]")
  .forEach((el) => observer.observe(el));

document
  .querySelectorAll(".counters-inner > div")
  .forEach((el) => observer.observe(el));

function animateCounter(el) {
  if (el.dataset.animated) return;
  el.dataset.animated = "1";
  const target = +el.dataset.target;
  const suffix = el.textContent.includes("%")
    ? "%"
    : el.textContent.includes("+")
      ? "+"
      : "";

  let start = 0;
  const step = target / 60;

  const interval = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent =
      Math.floor(start) + (target <= 10 ? "" : target >= 98 ? "%" : "+");

    if (start >= target) clearInterval(interval);
  }, 25);
}
