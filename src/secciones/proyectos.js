import { proyectos, urlGithub } from '../data/perfil.js';

const ICONO_GITHUB = '<svg viewBox="0 0 16 16" class="size-10 fill-texto" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>';

export function pintarProyectos(t) {
  const p = t.proyectos;
  const tarjetas = proyectos
    .map((proyecto) => {
      const texto = p.textos[proyecto.id];
      return `
        <article class="proyecto">
          <p class="font-mono text-xs tracking-wider text-texto-2">${texto.tipo}</p>
          <h3 class="mt-2 mb-1 text-2xl font-semibold">${proyecto.nombre}</h3>
          <p class="flex-1 text-texto-2">${texto.desc}</p>
          <div class="my-5 flex flex-wrap gap-1.5">
            ${proyecto.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
          </div>
          ${proyecto.url
            ? `<a class="enlace-repo" href="${proyecto.url}" target="_blank" rel="noopener">${p.verCodigo}</a>`
            : `<span class="enlace-repo opacity-60">🔒 ${texto.privado}</span>`}
        </article>`;
    })
    .join('');

  document.getElementById('proyectos').innerHTML = `
    <p class="etiqueta">${p.etiqueta}</p>
    <h2 class="titulo-seccion">${p.titulo}</h2>
    <div class="grid gap-6 lg:grid-cols-3">${tarjetas}</div>
    <a class="github-card" href="${urlGithub}" target="_blank" rel="noopener">
      <div class="flex items-center gap-4">
        ${ICONO_GITHUB}
        <div>
          <strong>${p.github.titulo}</strong>
          <div class="font-mono text-xs text-texto-2" id="gh-stats">github.com/AliHurtado01</div>
        </div>
      </div>
      <span class="font-semibold text-naranja-suave">${p.github.verPerfil}</span>
    </a>`;
}
