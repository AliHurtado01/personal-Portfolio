// Sistema de idiomas con el patrón OBSERVADOR.
// Las partes de la web se "suscriben" con alCambiarIdioma(fn) y, cuando
// el idioma cambia, se les avisa para que se vuelvan a pintar.
// (La misma idea que un provider de Riverpod: quien lo escucha se reconstruye.)
import { IDIOMAS, IDIOMA_POR_DEFECTO, SITIO, rutaIdioma, idiomaDeRuta } from './data/idiomas.js';

export { IDIOMAS };
const CLAVE_STORAGE = 'portfolioLang'; // misma clave que la web anterior: se respeta lo que eligió cada visitante

// Prioridad: 1) la URL (/en/ → inglés), 2) lo que el visitante eligió antes, 3) español.
// No redirigimos según el idioma del navegador: Google lo desaconseja, porque su robot
// navega en inglés y acabaría viendo la versión inglesa en la URL española.
function detectarIdioma() {
  const deLaUrl = idiomaDeRuta(location.pathname);
  if (deLaUrl) return deLaUrl;
  const guardado = localStorage.getItem(CLAVE_STORAGE);
  return Object.hasOwn(IDIOMAS, guardado ?? '') ? guardado : IDIOMA_POR_DEFECTO;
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
  sincronizarUrl();
  aplicarMeta();
  suscriptores.forEach((fn) => fn(t(), actual));
  return true;
}

// Cambia la URL sin recargar (/ → /en/), conservando ?parámetros y #ancla.
// replaceState y no pushState: cambiar de idioma no debe llenar el historial del botón "atrás".
export function sincronizarUrl() {
  const ruta = rutaIdioma(actual);
  if (location.pathname !== ruta) history.replaceState(null, '', ruta + location.search + location.hash);
}

// <html lang>, <title> y descripción: importantes para accesibilidad y SEO
export function aplicarMeta() {
  document.documentElement.lang = actual;
  document.title = t().meta.titulo;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t().meta.descripcion);
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITIO + rutaIdioma(actual));
}
