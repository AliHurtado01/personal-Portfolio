import { reducirMovimiento } from '../utils/animacion.js';

// Cursor estelar:
// - La estrella va EXACTAMENTE donde está el ratón.
// - El halo la persigue con LERP (interpolación lineal): en cada frame recorre
//   un 18 % de la distancia que le falta → movimiento suave y elástico.
// - Al moverte sueltas "polvo de estrellas"; al hacer clic, explota una lluvia de chispas.
export function iniciarCursor() {
  // Solo con ratón de verdad y si el usuario no ha pedido menos movimiento
  if (!matchMedia('(pointer: fine)').matches || reducirMovimiento) return;
  // Empieza oculto: hasta el primer movimiento no sabemos dónde está el ratón
  document.body.classList.add('cursor-activo', 'cursor-fuera');

  const estrella = document.querySelector('.cursor-estrella');
  const halo = document.querySelector('.cursor-halo');
  const canvas = document.getElementById('estela');
  const ctx = canvas.getContext('2d');
  const COLORES = ['#ffffff', '#ffd9b8', '#ff8c42', '#fa5a00'];
  let raton = { x: innerWidth / 2, y: innerHeight / 2 };
  const posHalo = { ...raton };
  let particulas = [];

  function ajustar() {
    const dpr = devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  ajustar();
  addEventListener('resize', ajustar);

  function crearParticula(x, y, fuerza = 0.6) {
    const angulo = Math.random() * Math.PI * 2;
    const velocidad = Math.random() * fuerza;
    particulas.push({
      x, y,
      vx: Math.cos(angulo) * velocidad,
      vy: Math.sin(angulo) * velocidad + 0.15, // cae un poquito, como polvo
      r: Math.random() * 1.6 + 0.4,
      vida: 1,
      decaimiento: 0.015 + Math.random() * 0.02,
      color: COLORES[Math.floor(Math.random() * COLORES.length)],
    });
  }

  addEventListener('mousemove', (e) => {
    const distancia = Math.hypot(e.clientX - raton.x, e.clientY - raton.y); // más rápido = más polvo
    raton = { x: e.clientX, y: e.clientY };
    document.body.classList.remove('cursor-fuera');
    estrella.style.transform = `translate(${raton.x}px, ${raton.y}px)`;
    const cantidad = Math.min(3, Math.floor(distancia / 12));
    for (let i = 0; i < cantidad; i++) crearParticula(raton.x, raton.y);
  });

  addEventListener('mousedown', () => {
    halo.classList.add('pulsado');
    for (let i = 0; i < 18; i++) crearParticula(raton.x, raton.y, 3.2); // explosión
  });
  addEventListener('mouseup', () => halo.classList.remove('pulsado'));

  // Delegación de eventos: UN listener en el documento en vez de uno por enlace.
  // closest() sube por el árbol del DOM buscando un elemento "clicable".
  const CLICABLES = 'a, button, .proyecto';
  document.addEventListener('mouseover', (e) => {
    halo.classList.toggle('sobre-enlace', Boolean(e.target.closest(CLICABLES)));
  });
  document.documentElement.addEventListener('mouseleave', () => document.body.classList.add('cursor-fuera'));
  // No hace falta 'mouseenter': el siguiente mousemove ya vuelve a mostrar el cursor

  function animar() {
    posHalo.x += (raton.x - posHalo.x) * 0.18; // LERP
    posHalo.y += (raton.y - posHalo.y) * 0.18;
    halo.style.transform = `translate(${posHalo.x}px, ${posHalo.y}px)`;

    if (particulas.length) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of particulas) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.vida -= p.decaimiento;
        if (p.vida <= 0) continue; // ya apagada: no la dibujamos (un radio negativo daría error)
        ctx.globalAlpha = p.vida;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.vida, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      particulas = particulas.filter((p) => p.vida > 0);
      if (!particulas.length) ctx.clearRect(0, 0, innerWidth, innerHeight);
    }
    requestAnimationFrame(animar);
  }
  requestAnimationFrame(animar);
}
