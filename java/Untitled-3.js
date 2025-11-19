document.addEventListener("DOMContentLoaded", () => {
  const textos = document.querySelectorAll('.texto');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // activa animación
      }
    });
  }, { threshold: 0.2 }); // se activa cuando el 20% del elemento es visible

  textos.forEach(texto => {
    observer.observe(texto);
  });
});