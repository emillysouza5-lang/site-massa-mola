
document.addEventListener("DOMContentLoaded", () => {
    const elementos = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("show");
                    observador.unobserve(entrada.target);
                }
            });
        }, { threshold: 0.10 });

        elementos.forEach((elemento) => observador.observe(elemento));
    } else {
        elementos.forEach((elemento) => elemento.classList.add("show"));
    }

    const titulo = document.querySelector(".hero h1");

    if (titulo) {
        titulo.addEventListener("mouseenter", () => {
            titulo.style.transform = "scale(1.03)";
        });

        titulo.addEventListener("mouseleave", () => {
            titulo.style.transform = "scale(1)";
        });
    }
});
