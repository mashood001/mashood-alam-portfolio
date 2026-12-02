const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const cursor = document.querySelector(".cursor");
window.addEventListener("mousemove", (event) => {
  if (!cursor) return;
  cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
});

document.querySelectorAll("a, button, .service").forEach((element) => {
  element.addEventListener("mouseenter", () => cursor?.classList.add("active"));
  element.addEventListener("mouseleave", () => cursor?.classList.remove("active"));
});

document.querySelectorAll(".play").forEach((button) => {
  button.addEventListener("click", () => {
    button.classList.toggle("playing");
    button.querySelector("span").textContent = button.classList.contains("playing") ? "Ⅱ" : "▶";
  });
});
