import { resaltarJava } from '../utils/html.js';
import { t } from '../i18n.js';

// Estado de la sección: se conserva aunque se cambie de idioma
let modo = 'codigo';

const ICONO_CODIGO = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
const ICONO_PERSONA = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg>';

// <picture>: el navegador elige el primer formato que entienda (WebP) y,
// con srcset + sizes, el tamaño justo: 300 px en pantallas normales, 600 px en retina.
// width/height evitan que la página "salte" mientras carga la imagen.
const foto = (alt) => `
  <figure class="foto-marco">
    <picture>
      <source type="image/webp" srcset="/docs/foto-300.webp 300w, /docs/foto-600.webp 600w" sizes="(min-width: 1024px) 260px, 260px" />
      <img src="/docs/foto-600.jpg" srcset="/docs/foto-300.jpg 300w, /docs/foto-600.jpg 600w" sizes="(min-width: 1024px) 260px, 260px"
           alt="${alt}" width="600" height="600" loading="lazy" decoding="async" />
    </picture>
    <span class="marco" aria-hidden="true"></span>
    <span class="destello" aria-hidden="true"></span>
  </figure>`;

export function pintarSobreMi(textos) {
  const s = textos.sobreMi;
  const esHumano = modo === 'humano';
  document.getElementById('sobre-mi').innerHTML = `
    <p class="etiqueta">${s.etiqueta}</p>
    <h2 class="titulo-seccion">${s.titulo}</h2>
    <div class="grid grid-cols-[minmax(0,1fr)] items-start gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
      ${foto(s.altFoto)}
      <div>
        <div class="toggle">
          <button type="button" data-modo="codigo" aria-pressed="${!esHumano}">${ICONO_CODIGO} ${s.modoCodigo}</button>
          <button type="button" data-modo="humano" aria-pressed="${esHumano}">${ICONO_PERSONA} ${s.modoHumano}</button>
        </div>
        <div class="panel">
          <div class="panel-barra">
            <span class="punto"></span><span class="punto"></span><span class="punto"></span>
            <span class="ml-3">${esHumano ? s.archivoTexto : 'AliHurtado.java'}</span>
          </div>
          ${esHumano
            ? `<div class="humano">${s.parrafos.map((p) => `<p>${p}</p>`).join('')}</div>`
            : `<pre class="codigo"><code>${resaltarJava(s.codigo)}</code></pre>`}
        </div>
      </div>
    </div>`;
}

export function cambiarModo(nuevo) {
  if (nuevo === modo) return;
  modo = nuevo;
  pintarSobreMi(t());
}
