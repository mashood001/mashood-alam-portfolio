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

const videoModal = document.querySelector("#video-modal");
const videoFrame = document.querySelector("#video-frame");
const modalClose = document.querySelector(".modal-close");

document.querySelectorAll(".play[data-video]").forEach((button) => {
  button.addEventListener("click", () => {
    videoModal?.classList.remove("reel-mode");
    videoFrame.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?autoplay=1&rel=0`;
    if (typeof videoModal.showModal === "function") videoModal.showModal();
  });
});

document.querySelectorAll(".reel-card").forEach((card) => {
  card.querySelector("button").addEventListener("click", () => {
    videoModal?.classList.add("reel-mode");
    videoFrame.src = `https://www.instagram.com/reel/${card.dataset.reel}/embed/captioned`;
    if (typeof videoModal.showModal === "function") videoModal.showModal();
  });
});

function closeVideoModal() {
  if (videoModal?.open) videoModal.close();
  videoFrame.src = "";
  videoModal?.classList.remove("reel-mode");
}

modalClose?.addEventListener("click", closeVideoModal);
videoModal?.addEventListener("click", (event) => {
  if (event.target === videoModal) closeVideoModal();
});

document.querySelectorAll(".copy-discord").forEach((button) => {
  button.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(button.dataset.copy);
    button.firstChild.textContent = "Copied: edit.mashood ";
    setTimeout(() => {
      button.firstChild.textContent = "Discord: edit.mashood ";
    }, 1800);
  });
});
