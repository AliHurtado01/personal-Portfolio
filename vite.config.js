import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { prerender } from './plugins/prerender.js';

// Vite: servidor de desarrollo con recarga instantánea + empaquetado para producción.
// - Tailwind genera SOLO el CSS de las clases que usamos.
// - prerender escribe el contenido en el HTML de cada idioma (SEO), ver plugins/prerender.js
export default defineConfig({
  plugins: [tailwindcss(), prerender()],
});
