import { perfil, urlGithub, urlLinkedin, urlTelefono, cvSegunIdioma } from '../data/perfil.js';

const ICONO_EMAIL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>';
const ICONO_TELEFONO = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

export function pintarContacto(t, idioma) {
  const c = t.contacto;
  document.getElementById('contacto').innerHTML = `
    <p class="etiqueta">${c.etiqueta}</p>
    <h2 class="titulo-seccion text-4xl sm:text-6xl">${c.titulo}</h2>
    <p class="mx-auto mb-8 max-w-lg text-texto-2">${c.sub}</p>
    <div class="mb-8 flex flex-wrap justify-center gap-3">
      <a class="dato-contacto" href="mailto:${perfil.email}">${ICONO_EMAIL}<span>${perfil.email}</span></a>
      <a class="dato-contacto" href="${urlTelefono}">${ICONO_TELEFONO}<span>${perfil.telefono}</span></a>
    </div>
    <div class="flex flex-wrap justify-center gap-4">
      <a class="btn btn-primario" href="mailto:${perfil.email}">${c.email}</a>
      <a class="btn btn-secundario" href="${urlLinkedin}" target="_blank" rel="noopener">LinkedIn</a>
      <a class="btn btn-secundario" href="${urlGithub}" target="_blank" rel="noopener">GitHub</a>
      <a class="btn btn-secundario" href="${cvSegunIdioma(idioma)}" download>${c.cv}</a>
    </div>`;

  document.getElementById('footer').innerHTML =
    `© ${new Date().getFullYear()} ${perfil.nombre} · <span class="hidden sm:inline">${t.footer}</span>`;
}
