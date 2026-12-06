import { perfil, urlGithub, urlLinkedin, cvSegunIdioma } from '../data/perfil.js';

export function pintarContacto(t, idioma) {
  const c = t.contacto;
  document.getElementById('contacto').innerHTML = `
    <p class="etiqueta">${c.etiqueta}</p>
    <h2 class="titulo-seccion text-4xl sm:text-6xl">${c.titulo}</h2>
    <p class="mx-auto mb-8 max-w-lg text-texto-2">${c.sub}</p>
    <div class="flex flex-wrap justify-center gap-4">
      <a class="btn btn-primario" href="mailto:${perfil.email}">${c.email}</a>
      <a class="btn btn-secundario" href="${urlLinkedin}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="btn btn-secundario" href="${urlGithub}" target="_blank" rel="noopener">GitHub</a>
      <a class="btn btn-secundario" href="${cvSegunIdioma(idioma)}" download>${c.cv}</a>
    </div>`;

  document.getElementById('footer').innerHTML =
    `© ${new Date().getFullYear()} ${perfil.nombre} · <span class="hidden sm:inline">${t.footer}</span>`;
}
