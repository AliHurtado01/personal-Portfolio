export const reducirMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Ejecuta frame(t) en cada fotograma SOLO mientras el elemento esté en pantalla.
// IntersectionObserver nos avisa al entrar/salir y arrancamos o paramos el bucle.
// Resultado: cero trabajo de CPU/GPU para animaciones que nadie está viendo.
export function bucleSiVisible(elemento, frame) {
  let id = null;
  const tick = (t) => {
    frame(t);
    id = requestAnimationFrame(tick);
  };
  new IntersectionObserver(([entrada]) => {
    if (entrada.isIntersecting && id === null) id = requestAnimationFrame(tick);
    if (!entrada.isIntersecting && id !== null) {
      cancelAnimationFrame(id);
      id = null;
    }
  }).observe(elemento);
}

// Ajusta el tamaño interno de un canvas a su tamaño en pantalla × densidad de píxeles
// (en pantallas "retina" hay 2 o 3 píxeles físicos por cada píxel CSS: sin esto se ve borroso).
export function ajustarCanvas(canvas, ctx) {
  const dpr = window.devicePixelRatio || 1;
  const ancho = canvas.clientWidth;
  const alto = canvas.clientHeight;
  canvas.width = ancho * dpr;
  canvas.height = alto * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ancho, alto };
}
