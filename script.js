
document.addEventListener("DOMContentLoaded", () => {

    // Mostra todos os elementos normalmente
    const elementos = document.querySelectorAll(".reveal");

    elementos.forEach((elemento) => {
        elemento.classList.add("show");
    });

    // Efeito suave no título
    const titulo = document.querySelector(".hero h1");

    if (titulo) {
        titulo.addEventListener("mouseenter", () => {
            titulo.style.transform = "scale(1.02)";
            titulo.style.transition = "0.3s";
        });

        titulo.addEventListener("mouseleave", () => {
            titulo.style.transform = "scale(1)";
        });
    }

});
