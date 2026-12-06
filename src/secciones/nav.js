import { IDIOMAS, rutaIdioma } from '../data/idiomas.js';

export function htmlNav(t, idioma) {
  const enlaces = [
    ['sobre-mi', t.nav.sobreMi],
    ['experiencia', t.nav.experiencia],
    ['habilidades', t.nav.habilidades],
    ['proyectos', t.nav.proyectos],
    ['contacto', t.nav.contacto],
  ];

  // Los idiomas son ENLACES reales (<a href="/en/">) y no botones: así los buscadores
  // descubren las demás versiones. main.js intercepta el clic (delegación de eventos)
  // y cambia el idioma sin recargar; sin JavaScript, el enlace funciona igual.
  return `
    <a href="#hero" class="logo">ali<span>.</span>hurtado</a>
    <ul class="hidden gap-6 text-sm lg:flex">
      ${enlaces.map(([id, texto]) => `<li><a class="nav-enlace" href="#${id}">${texto}</a></li>`).join('')}
    </ul>
    <div class="flex items-center gap-2">
      <div class="selector-idioma" role="group" aria-label="${t.nav.idioma}">
        ${Object.keys(IDIOMAS)
          .map((codigo) => `
            <a href="${rutaIdioma(codigo)}" data-idioma="${codigo}" hreflang="${codigo}" lang="${codigo}"
               ${codigo === idioma ? 'aria-current="true"' : ''} title="${IDIOMAS[codigo].nombreIdioma}">
              ${codigo.toUpperCase()}
            </a>`)
          .join('')}
      </div>
      <button type="button" class="btn-terminal" id="abrir-terminal" title="${t.nav.terminalTitulo}" aria-label="${t.nav.terminalTitulo}">&gt;_</button>
    </div>`;
}
