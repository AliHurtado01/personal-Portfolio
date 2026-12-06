// Pequeñas interacciones que no dependen del idioma.

// Las secciones aparecen al entrar en pantalla.
// IntersectionObserver es mucho más eficiente que escuchar 'scroll' y calcular a mano.
export function iniciarAparicion() {
  const observador = new IntersectionObserver(
    (entradas) => {
      for (const e of entradas) {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observador.unobserve(e.target); // solo una vez
        }
      }
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll('.aparece').forEach((el) => observador.observe(el));
}

// Brillo que sigue al ratón en las tarjetas de proyecto.
// El JS solo calcula la posición y la pasa al CSS como variables (--x, --y);
// el CSS es quien pinta el degradado. Cada lenguaje hace lo que mejor sabe.
export function iniciarBrilloTarjetas() {
  document.getElementById('proyectos').addEventListener('mousemove', (e) => {
    const tarjeta = e.target.closest('.proyecto');
    if (!tarjeta) return;
    const r = tarjeta.getBoundingClientRect();
    tarjeta.style.setProperty('--x', `${e.clientX - r.left}px`);
    tarjeta.style.setProperty('--y', `${e.clientY - r.top}px`);
  });
}
