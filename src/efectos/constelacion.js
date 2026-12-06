import { grupos, habilidades, enlaces } from '../data/constelacion.js';
import { bucleSiVisible, ajustarCanvas, reducirMovimiento } from '../utils/animacion.js';

// Constelación de habilidades: estrellas agrupadas por categoría y unidas por líneas.
let textos = null;
const etiqueta = (h) => textos.habilidades.nombres[h.id] ?? h.etiqueta;

export function actualizarTextosConstelacion(t) {
  textos = t;
  // Leyenda generada desde los datos: si añades un grupo, aparece solo
  document.getElementById('leyenda').innerHTML = Object.entries(grupos)
    .map(([clave, g]) => `<span><i style="background:${g.color}"></i>${t.habilidades.grupos[clave]}</span>`)
    .join('');
}

export function iniciarConstelacion(t) {
  actualizarTextosConstelacion(t);
  const canvas = document.getElementById('constelacion');
  const ctx = canvas.getContext('2d');
  const tooltip = document.getElementById('tooltip');
  const porId = Object.fromEntries(habilidades.map((h) => [h.id, h])); // búsqueda O(1) por id
  let ancho, alto, puntero = { x: -999, y: -999 };

  // Coloca cada estrella en círculo alrededor del centro de su grupo
  function colocar() {
    ({ ancho, alto } = ajustarCanvas(canvas, ctx));
    const esMovil = ancho < 640;
    const radio = Math.min(ancho, alto) * (esMovil ? 0.27 : 0.16);
    for (const [clave, g] of Object.entries(grupos)) {
      const [cx, cy] = esMovil ? g.centroMovil : g.centro;
      const miembros = habilidades.filter((h) => h.grupo === clave);
      miembros.forEach((h, i) => {
        const angulo = (i / miembros.length) * Math.PI * 2 + clave.length; // rotación distinta por grupo
        const r = i === 0 ? 0 : radio; // la principal, en el centro
        // "clamp": la estrella nunca se acerca al borde lo suficiente como para cortar su nombre
        const margen = esMovil ? 52 : 40;
        h.x = Math.min(Math.max(cx * ancho + Math.cos(angulo) * r, margen), ancho - margen);
        h.y = cy * alto + Math.sin(angulo) * r * (esMovil ? 0.55 : 0.8);
        h.fase ??= Math.random() * 6;
      });
    }
  }

  // Pointer Events: un mismo código para ratón, dedo y lápiz
  function actualizarPuntero(e) {
    const rect = canvas.getBoundingClientRect();
    puntero = { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }
  canvas.addEventListener('pointermove', actualizarPuntero);
  canvas.addEventListener('pointerdown', actualizarPuntero); // un toque en el móvil
  canvas.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') puntero = { x: -999, y: -999 }; // en táctil dejamos la nota visible
  });

  function dibujar(t) {
    ctx.clearRect(0, 0, ancho, alto);

    // ¿Qué estrella está bajo el puntero? (distancia euclídea, con margen generoso para dedos)
    const hover = habilidades.find((h) => Math.hypot(h.x - puntero.x, h.y - puntero.y) < 14 + h.nivel * 14) ?? null;
    const vecinos = new Set();
    if (hover) {
      for (const [a, b] of enlaces) {
        if (a === hover.id) vecinos.add(b);
        if (b === hover.id) vecinos.add(a);
      }
    }

    // Líneas
    for (const [a, b] of enlaces) {
      const A = porId[a], B = porId[b];
      const activa = hover && (a === hover.id || b === hover.id);
      ctx.strokeStyle = activa ? 'rgba(250,90,0,.9)' : 'rgba(255,255,255,.12)';
      ctx.lineWidth = activa ? 1.6 : 1;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.stroke();
    }

    // Estrellas
    for (const h of habilidades) {
      const color = grupos[h.grupo].color;
      const atenuada = hover && h !== hover && !vecinos.has(h.id);
      const parpadeo = reducirMovimiento ? 1 : 0.85 + 0.15 * Math.sin(t / 600 + h.fase);
      const r = (3 + h.nivel * 7) * parpadeo * (h === hover ? 1.3 : 1);

      ctx.globalAlpha = atenuada ? 0.25 : 1;
      const halo = ctx.createRadialGradient(h.x, h.y, 0, h.x, h.y, r * 4);
      halo.addColorStop(0, color + 'aa');
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(h.x, h.y, r * 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(h.x, h.y, r * 0.55, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = h === hover ? '#fff' : 'rgba(243,239,230,.8)';
      ctx.font = `${h.nivel > 0.9 ? 700 : 500} ${11 + h.nivel * 4}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(etiqueta(h), h.x, h.y + r * 2 + 14);
    }
    ctx.globalAlpha = 1;

    // Nota: encima de la estrella y siempre dentro de la caja (Math.min / Math.max)
    if (hover) {
      tooltip.innerHTML = `<strong>${etiqueta(hover)}</strong><span>${textos.habilidades.notas[hover.id]}</span>`;
      const w = tooltip.offsetWidth, hT = tooltip.offsetHeight;
      tooltip.style.left = `${Math.max(8, Math.min(hover.x - w / 2, ancho - w - 8))}px`;
      const arriba = hover.y - hT - 22;
      tooltip.style.top = `${arriba > 8 ? arriba : hover.y + 40}px`;
      tooltip.style.opacity = 1;
    } else {
      tooltip.style.opacity = 0;
    }
  }

  addEventListener('resize', colocar);
  colocar();
  bucleSiVisible(canvas, dibujar);
}
