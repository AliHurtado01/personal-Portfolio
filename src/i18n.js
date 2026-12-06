// Sistema de idiomas con el patrón OBSERVADOR.
// Las partes de la web se "suscriben" con alCambiarIdioma(fn) y, cuando
// el idioma cambia, se les avisa para que se vuelvan a pintar.
// (La misma idea que un provider de Riverpod: quien lo escucha se reconstruye.)
import es from './data/es.js';
import en from './data/en.js';
import fr from './data/fr.js';
import de from './data/de.js';

export const IDIOMAS = { es, en, fr, de };
const CLAVE_STORAGE = 'portfolioLang'; // misma clave que la web anterior: se respeta lo que eligió cada visitante

function detectarIdioma() {
  const guardado = localStorage.getItem(CLAVE_STORAGE);
  if (Object.hasOwn(IDIOMAS, guardado ?? '')) return guardado;
  const delNavegador = navigator.language.slice(0, 2); // "fr-FR" → "fr"
  return Object.hasOwn(IDIOMAS, delNavegador) ? delNavegador : 'es';
}

let actual = detectarIdioma();
const suscriptores = [];

/** Código del idioma actual: 'es', 'en', 'fr' o 'de' */
export const idioma = () => actual;

/** Textos del idioma actual */
export const t = () => IDIOMAS[actual];

export function alCambiarIdioma(fn) {
  suscriptores.push(fn);
}

export function cambiarIdioma(nuevo) {
  if (!Object.hasOwn(IDIOMAS, nuevo) || nuevo === actual) return false;
  actual = nuevo;
  localStorage.setItem(CLAVE_STORAGE, nuevo);
  aplicarMeta();
  suscriptores.forEach((fn) => fn(t(), actual));
  return true;
}

// <html lang>, <title> y descripción: importantes para accesibilidad y SEO
export function aplicarMeta() {
  document.documentElement.lang = actual;
  document.title = t().meta.titulo;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t().meta.descripcion);
}
