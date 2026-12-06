import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

// Vite: servidor de desarrollo con recarga instantánea + empaquetado para producción.
// El plugin de Tailwind genera SOLO el CSS de las clases que usamos.
export default defineConfig({
  plugins: [tailwindcss()],
});
