import { IDIOMAS, idioma } from '../i18n.js';

export function pintarNav(t) {
  const enlaces = [
    ['sobre-mi', t.nav.sobreMi],
    ['experiencia', t.nav.experiencia],
    ['habilidades', t.nav.habilidades],
    ['proyectos', t.nav.proyectos],
    ['contacto', t.nav.contacto],
  ];

  // Los botones no llevan addEventListener aquí: main.js usa DELEGACIÓN de eventos
  // (un único listener en el documento), así sobreviven a cada repintado.
  document.getElementById('nav').innerHTML = `
    <a href="#hero" class="logo">ali<span>.</span>hurtado</a>
    <ul class="hidden gap-6 text-sm lg:flex">
      ${enlaces.map(([id, texto]) => `<li><a class="nav-enlace" href="#${id}">${texto}</a></li>`).join('')}
    </ul>
    <div class="flex items-center gap-2">
      <div class="selector-idioma" role="group" aria-label="${t.nav.idioma}">
        ${Object.keys(IDIOMAS)
          .map((codigo) => `
            <button type="button" data-idioma="${codigo}" lang="${codigo}"
                    aria-pressed="${codigo === idioma()}" title="${IDIOMAS[codigo].nombreIdioma}">
              ${codigo.toUpperCase()}
            </button>`)
          .join('')}
      </div>
      <button type="button" class="btn-terminal" id="abrir-terminal" title="${t.nav.terminalTitulo}" aria-label="${t.nav.terminalTitulo}">&gt;_</button>
    </div>`;
}
