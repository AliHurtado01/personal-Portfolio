import { bucleSiVisible, ajustarCanvas, reducirMovimiento } from '../utils/animacion.js';

// Cielo estrellado del hero con efecto parallax.
// Cada estrella tiene una "profundidad" (0 = lejos, 1 = cerca) y se desplaza
// ratón × profundidad: las cercanas se mueven más → sensación de 3D sin 3D.
export function iniciarCielo() {
  const canvas = document.getElementById('cielo');
  const ctx = canvas.getContext('2d');
  let ancho, alto, estrellas = [], fugaz = null;
  let raton = { x: 0, y: 0 };

  function crearEstrellas() {
    ({ ancho, alto } = ajustarCanvas(canvas, ctx));
    const cantidad = Math.floor((ancho * alto) / 3500); // densidad proporcional al tamaño
    estrellas = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      r: Math.random() * 1.4 + 0.2,
      profundidad: Math.random(),
      fase: Math.random() * Math.PI * 2,
    }));
    if (reducirMovimiento) dibujar(0); // sin animación: un único dibujo estático
  }

  function dibujar(t) {
    ctx.clearRect(0, 0, ancho, alto);
    for (const s of estrellas) {
      const brillo = reducirMovimiento ? 1 : 0.5 + 0.5 * Math.sin(t / 900 + s.fase);
      ctx.globalAlpha = 0.3 + brillo * 0.7;
      ctx.fillStyle = s.profundidad > 0.95 ? '#ffb27a' : '#ffffff';
      ctx.beginPath();
      ctx.arc(s.x - raton.x * 40 * s.profundidad, s.y - raton.y * 40 * s.profundidad, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // De vez en cuando, una estrella fugaz
    if (!fugaz && Math.random() < 0.004) fugaz = { x: Math.random() * ancho, y: Math.random() * alto * 0.4, vida: 1 };
    if (fugaz) {
      ctx.globalAlpha = fugaz.vida;
      const grad = ctx.createLinearGradient(fugaz.x, fugaz.y, fugaz.x - 90, fugaz.y - 30);
      grad.addColorStop(0, '#fff');
      grad.addColorStop(1, 'transparent');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(fugaz.x, fugaz.y);
      ctx.lineTo(fugaz.x - 90, fugaz.y - 30);
      ctx.stroke();
      fugaz.x += 9;
      fugaz.y += 3;
      fugaz.vida -= 0.02;
      if (fugaz.vida <= 0) fugaz = null;
    }
    ctx.globalAlpha = 1;
  }

  addEventListener('mousemove', (e) => {
    raton = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 }; // de -0.5 a 0.5
  });
  addEventListener('resize', crearEstrellas);
  crearEstrellas();
  if (!reducirMovimiento) bucleSiVisible(canvas, dibujar);
}
