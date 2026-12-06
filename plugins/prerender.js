// Plugin de Vite que se ejecuta AL TERMINAR el build (solo en producción).
//
// Problema que resuelve: el contenido de la web lo pinta JavaScript. Google ejecuta JS,
// pero tarde y no siempre; y LinkedIn, WhatsApp o Bing a menudo NO lo ejecutan.
// Para ellos, la página estaba vacía.
//
// Solución (pre-renderizado): en Node, llamamos a las MISMAS funciones que usa el
// navegador (src/secciones/index.js) y escribimos su HTML dentro de los huecos de
// index.html. Generamos un .html por idioma, cada uno en su URL:
//   dist/index.html (es) · dist/en/index.html · dist/fr/index.html · dist/de/index.html
// Además: <head> con SEO completo por idioma y sitemap.xml.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

import { IDIOMAS, IDIOMA_POR_DEFECTO, SITIO, rutaIdioma } from '../src/data/idiomas.js';
import { htmlSecciones } from '../src/secciones/index.js';
import { perfil, urlGithub, urlLinkedin } from '../src/data/perfil.js';
import { escaparHtml as esc } from '../src/utils/html.js';

const LOCALES = { es: 'es_ES', en: 'en_GB', fr: 'fr_FR', de: 'de_DE' };
const url = (codigo) => SITIO + rutaIdioma(codigo);

// Mete `contenido` dentro del elemento vacío con ese id: <section id="x" ...></section>.
// Si no lo encuentra, el build FALLA a propósito: mejor enterarse ahora que en producción.
function rellenar(html, id, contenido) {
  const patron = new RegExp(`(<([a-z]+)\\b[^>]*\\bid="${id}"[^>]*>)(</\\2>)`);
  if (!patron.test(html)) throw new Error(`[prerender] No encuentro el hueco vacío id="${id}" en index.html`);
  return html.replace(patron, (_, apertura, _tag, cierre) => apertura + contenido + cierre);
}

// replace() normal no avisa si no encuentra nada: este sí (y para el build)
function reemplazarObligatorio(texto, patron, nuevo) {
  if (!patron.test(texto)) throw new Error(`[prerender] No encuentro ${patron} en index.html`);
  return texto.replace(patron, () => nuevo);
}

function cabeceraSeo(codigo) {
  const t = IDIOMAS[codigo];
  const { titulo, descripcion } = t.meta;
  const puesto = titulo.split(' · ')[1]; // "Ali Hurtado · Desarrollador Full Stack" → "Desarrollador Full Stack"
  const imagen = `${SITIO}/og/${codigo}.jpg`;

  // hreflang: le dice a Google "esta página existe también en estos idiomas, en estas URLs".
  // x-default: la versión para quien no encaje en ninguno.
  const alternativas = Object.keys(IDIOMAS)
    .map((c) => `<link rel="alternate" hreflang="${c}" href="${url(c)}" />`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${url(IDIOMA_POR_DEFECTO)}" />`)
    .join('\n    ');

  // Datos estructurados (schema.org): Google entiende que la página es de una PERSONA,
  // con su puesto, ubicación y perfiles. Ayuda a que el buscador relacione la web con
  // tu LinkedIn y GitHub cuando alguien busca "Ali Hurtado".
  const persona = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: perfil.nombre,
    url: url(codigo),
    image: `${SITIO}/docs/foto-600.jpg`,
    jobTitle: puesto,
    email: `mailto:${perfil.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'La Palma', addressRegion: 'Islas Canarias', addressCountry: 'ES' },
    knowsLanguage: ['es', 'en'],
    knowsAbout: ['Java', 'Laravel', 'PHP', 'JavaScript', 'MySQL', 'Flutter', 'Dart', 'Ciberseguridad'],
    sameAs: [urlGithub, urlLinkedin],
  };
  // "<" escapado: así ningún texto podría cerrar el <script> antes de tiempo
  const jsonLd = JSON.stringify(persona).replaceAll('<', '\\u003c');

  return `<title>${esc(titulo)}</title>
    <meta name="description" content="${esc(descripcion)}" />
    <link rel="canonical" href="${url(codigo)}" />
    ${alternativas}

    <!-- Vista previa al compartir (LinkedIn, WhatsApp, X...) -->
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="${perfil.nombre}" />
    <meta property="og:url" content="${url(codigo)}" />
    <meta property="og:title" content="${esc(titulo)}" />
    <meta property="og:description" content="${esc(descripcion)}" />
    <meta property="og:image" content="${imagen}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(titulo)}" />
    <meta property="og:locale" content="${LOCALES[codigo]}" />
    <meta name="twitter:card" content="summary_large_image" />

    <script type="application/ld+json">${jsonLd}</script>`;
}

function sitemap() {
  // Cada URL lista sus versiones en otros idiomas (lo mismo que hreflang, en formato sitemap)
  const hoy = new Date().toISOString().slice(0, 10);
  const alternativas = Object.keys(IDIOMAS)
    .map((c) => `    <xhtml:link rel="alternate" hreflang="${c}" href="${url(c)}"/>`)
    .join('\n');
  const urls = Object.keys(IDIOMAS)
    .map((c) => `  <url>\n    <loc>${url(c)}</loc>\n    <lastmod>${hoy}</lastmod>\n${alternativas}\n  </url>`)
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
}

export function prerender() {
  let salida;
  return {
    name: 'prerender-seo',
    apply: 'build', // en "npm run dev" no hace falta: JavaScript pinta todo igualmente
    configResolved(config) {
      salida = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      // index.html ya procesado por Vite (con las rutas a /assets/... con hash)
      const plantilla = await readFile(resolve(salida, 'index.html'), 'utf-8');

      for (const codigo of Object.keys(IDIOMAS)) {
        let html = reemplazarObligatorio(plantilla, /<html lang="[a-z]+">/, `<html lang="${codigo}">`);
        // "*?" (perezoso): coge desde seo:inicio hasta el PRIMER seo:fin, no hasta el último
        html = reemplazarObligatorio(html, /<!-- seo:inicio[\s\S]*?<!-- seo:fin -->/, cabeceraSeo(codigo));

        for (const [id, contenido] of Object.entries(htmlSecciones(IDIOMAS[codigo], codigo))) {
          html = rellenar(html, id, contenido);
        }

        const carpeta = resolve(salida, rutaIdioma(codigo).slice(1)); // "/en/" → dist/en/
        await mkdir(carpeta, { recursive: true });
        await writeFile(resolve(carpeta, 'index.html'), html);
      }

      await writeFile(resolve(salida, 'sitemap.xml'), sitemap());
      console.log(`✓ pre-renderizado: ${Object.keys(IDIOMAS).length} idiomas + sitemap.xml`);
    },
  };
}
