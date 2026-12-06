// Lista de idiomas y sus URLs. Módulo "puro": no toca window, document ni localStorage,
// así que se puede importar tanto en el navegador como en Node (durante el build).
import es from './es.js';
import en from './en.js';
import fr from './fr.js';
import de from './de.js';

export const IDIOMAS = { es, en, fr, de };
export const IDIOMA_POR_DEFECTO = 'es';
export const SITIO = 'https://alihurtado.com';

// Cada idioma tiene su propia URL para que Google pueda indexarlos por separado:
// español en la raíz "/", el resto en "/en/", "/fr/", "/de/".
export const rutaIdioma = (codigo) => (codigo === IDIOMA_POR_DEFECTO ? '/' : `/${codigo}/`);

// "/en/" → "en"; "/" o cualquier otra ruta → null
export function idiomaDeRuta(ruta) {
  const primero = ruta.split('/')[1];
  return Object.hasOwn(IDIOMAS, primero) && primero !== IDIOMA_POR_DEFECTO ? primero : null;
}
