document.addEventListener("DOMContentLoaded", () => {
  const title = document.querySelector(".hero h1");
  if (title) {
    title.addEventListener("mouseenter", () => {
      title.style.transform = "scale(1.015)";
      title.style.transition = "transform .3s ease";
    });
    title.addEventListener("mouseleave", () => {
      title.style.transform = "scale(1)";
    });
  }
});