import { t, cambiarIdioma, IDIOMAS } from '../i18n.js';
import { grupos, habilidades } from '../data/constelacion.js';
import { perfil, proyectos, urlGithub, urlLinkedin, urlTelefono } from '../data/perfil.js';
import { escaparHtml } from '../utils/html.js';

// Terminal (easter egg).
// Los comandos son un OBJETO de funciones: buscar un comando es comandos[nombre]
// y añadir uno nuevo es añadir una clave. Sin cadenas de if/else.
// Los nombres de comando van en inglés en todos los idiomas, como en una terminal real.

const term = () => document.getElementById('terminal');
const salida = () => document.getElementById('salida');
const entrada = () => document.getElementById('entrada');
const historial = [];
let posHistorial = 0;
let focoAnterior = null;

const etiqueta = (h) => t().habilidades.nombres[h.id] ?? h.etiqueta;

const comandos = {
  help: () => {
    const textos = t().terminal;
    const filas = Object.entries(textos.ayuda)
      .map(([cmd, desc]) => `  <span class="acento">${cmd.padEnd(11)}</span> ${desc}`)
      .join('\n');
    return `${textos.tituloAyuda}\n${filas}`;
  },
  whoami: () => t().terminal.whoami,
  skills: () =>
    Object.keys(grupos)
      .map((clave) => {
        const nombres = habilidades.filter((h) => h.grupo === clave).map(etiqueta).join(', ');
        return `<span class="acento">${t().habilidades.grupos[clave]}</span>\n  ${nombres}`;
      })
      .join('\n'),
  experience: () => t().experiencia.trabajos.map((e) => `• ${e.titulo} — ${e.lugar}`).join('\n'),
  education: () =>
    t().experiencia.estudios
      .map((e) => `• ${e.titulo}${e.enCurso ? ` <span class="acento">(${t().terminal.enCurso})</span>` : ''}`)
      .join('\n'),
  projects: () => proyectos.map((p) => `• ${p.nombre.padEnd(22)} ${p.tags.join(', ')}`).join('\n'),
  contact: () =>
    [
      `Email    → <a href="mailto:${perfil.email}">${perfil.email}</a>`,
      `Tel      → <a href="${urlTelefono}">${perfil.telefono}</a>`,
      `GitHub   → <a href="${urlGithub}" target="_blank" rel="noopener">${urlGithub.replace('https://', '')}</a>`,
      `LinkedIn → <a href="${urlLinkedin}" target="_blank" rel="noopener">${urlLinkedin.replace('https://', '')}</a>`,
    ].join('\n'),
  lang: (codigo = '') => {
    const c = codigo.toLowerCase();
    if (!Object.hasOwn(IDIOMAS, c)) return t().terminal.idiomaInvalido;
    cambiarIdioma(c);
    return t().terminal.idiomaCambiado; // t() ya devuelve el idioma nuevo
  },
  ls: () => t().terminal.ls,
  sudo: () => t().terminal.sudo,
  clear: () => {
    salida().innerHTML = '';
    return null;
  },
  exit: () => {
    cerrarTerminal();
    return null;
  },
};

function escribir(html) {
  salida().insertAdjacentHTML('beforeend', `${html}\n`);
  salida().scrollTop = salida().scrollHeight;
}

function ejecutar(linea) {
  const [nombre, ...args] = linea.trim().split(/\s+/);
  const cmd = nombre.toLowerCase();
  historial.push(linea);
  posHistorial = historial.length;
  // ¡OJO! escaparHtml: lo que escribe el visitante NUNCA entra crudo en innerHTML
  escribir(`<span class="prompt">ali@lapalma:~$</span> ${escaparHtml(linea)}`);
  const fn = Object.hasOwn(comandos, cmd) ? comandos[cmd] : null;
  const resultado = fn ? fn(...args) : t().terminal.noEncontrado(escaparHtml(cmd));
  if (resultado !== null) escribir(`${resultado}\n`);
}

export function abrirTerminal() {
  focoAnterior = document.activeElement;
  term().classList.add('abierta');
  if (!salida().innerHTML) escribir(`${t().terminal.bienvenida}\n`);
  entrada().focus();
}

export function cerrarTerminal() {
  term().classList.remove('abierta');
  focoAnterior?.focus?.(); // accesibilidad: devolvemos el foco a donde estaba
}

export function iniciarTerminal() {
  entrada().addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const linea = entrada().value;
      entrada().value = '';
      if (linea.trim()) ejecutar(linea);
    } else if (e.key === 'ArrowUp') { // historial, como en una terminal de verdad
      e.preventDefault();
      posHistorial = Math.max(0, posHistorial - 1);
      entrada().value = historial[posHistorial] ?? '';
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      posHistorial = Math.min(historial.length, posHistorial + 1);
      entrada().value = historial[posHistorial] ?? '';
    } else if (e.key === 'Escape') {
      cerrarTerminal();
    }
  });

  document.getElementById('cerrar-terminal').addEventListener('click', cerrarTerminal);

  // Atajo global: tecla º (teclado español) o ` (teclado inglés)
  document.addEventListener('keydown', (e) => {
    const escribiendo = ['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName);
    if ((e.key === 'º' || e.key === '`') && !escribiendo) {
      e.preventDefault();
      term().classList.contains('abierta') ? cerrarTerminal() : abrirTerminal();
    }
  });
}

// La etiqueta accesible del campo de texto también se traduce
export function actualizarTextosTerminal(textos) {
  entrada().setAttribute('aria-label', textos.nav.terminalTitulo);
}
