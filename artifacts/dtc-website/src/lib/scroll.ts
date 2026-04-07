export function initReveal() {
  const els = document.querySelectorAll(".fade-up, .fade-in, .slide-left, .slide-right");
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); }),
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
