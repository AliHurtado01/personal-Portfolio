// "Fuente única de verdad" del contenido: devuelve el HTML de cada hueco de index.html
// (clave = id del elemento). Lo usan DOS sitios:
//   - main.js, en el navegador, para pintar y repintar al cambiar de idioma.
//   - vite.config.js, en Node, para escribir ese mismo HTML dentro de los .html del build
//     (pre-renderizado), y que los buscadores lo lean sin ejecutar JavaScript.
import { htmlNav } from './nav.js';
import { htmlHero } from './hero.js';
import { htmlSobreMi } from './sobreMi.js';
import { htmlExperiencia } from './experiencia.js';
import { htmlHabilidades } from './habilidades.js';
import { htmlProyectos } from './proyectos.js';
import { htmlContacto } from './contacto.js';

export function htmlSecciones(textos, idioma, modoSobreMi = 'codigo') {
  const hero = htmlHero(textos, idioma);
  const contacto = htmlContacto(textos, idioma);
  return {
    nav: htmlNav(textos, idioma),
    'hero-texto': hero.texto,
    'hero-pista': hero.pista,
    'sobre-mi': htmlSobreMi(textos, modoSobreMi),
    experiencia: htmlExperiencia(textos),
    'habilidades-cabecera': htmlHabilidades(textos),
    proyectos: htmlProyectos(textos),
    contacto: contacto.contacto,
    footer: contacto.footer,
  };
}
