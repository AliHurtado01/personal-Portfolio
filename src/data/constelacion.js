// Estructura de la constelación de habilidades (común a todos los idiomas).
// Los nombres traducibles y las notas de cada estrella están en los archivos de idioma.
//
// - centro / centroMovil: posición del grupo en proporción (0-1) al ancho y alto del canvas.
// - El PRIMER elemento de cada grupo se dibuja en el centro: debe ser el principal.
// - nivel (0-1): controla el tamaño y el brillo de la estrella.

export const grupos = {
  backend:  { color: '#ff8c42', centro: [0.18, 0.30], centroMovil: [0.30, 0.12] },
  frontend: { color: '#7dd3fc', centro: [0.82, 0.27], centroMovil: [0.70, 0.31] },
  ia:       { color: '#fde68a', centro: [0.50, 0.50], centroMovil: [0.32, 0.50] },
  sistemas: { color: '#d8b4fe', centro: [0.20, 0.77], centroMovil: [0.68, 0.69] },
  movil:    { color: '#a7f3a0', centro: [0.80, 0.76], centroMovil: [0.32, 0.88] },
};

// "etiqueta" es el nombre por defecto; cada idioma puede sobrescribirlo (p. ej. Redes → Networking)
export const habilidades = [
  { id: 'java',           etiqueta: 'Java',          grupo: 'backend',  nivel: 1.0 },
  { id: 'php',            etiqueta: 'PHP',           grupo: 'backend',  nivel: 0.75 },
  { id: 'laravel',        etiqueta: 'Laravel',       grupo: 'backend',  nivel: 0.8 },
  { id: 'mysql',          etiqueta: 'MySQL',         grupo: 'backend',  nivel: 0.75 },
  { id: 'api',            etiqueta: 'API REST',      grupo: 'backend',  nivel: 0.65 },

  { id: 'js',             etiqueta: 'JavaScript',    grupo: 'frontend', nivel: 0.8 },
  { id: 'htmlcss',        etiqueta: 'HTML/CSS',      grupo: 'frontend', nivel: 0.85 },
  { id: 'tailwind',       etiqueta: 'Tailwind',      grupo: 'frontend', nivel: 0.65 },
  { id: 'vue',            etiqueta: 'Vue',           grupo: 'frontend', nivel: 0.5 },
  { id: 'react',          etiqueta: 'React',         grupo: 'frontend', nivel: 0.45 },

  { id: 'iaGenerativa',   etiqueta: 'IA generativa', grupo: 'ia',       nivel: 0.75 },
  { id: 'n8n',            etiqueta: 'N8N',           grupo: 'ia',       nivel: 0.6 },
  { id: 'chatbots',       etiqueta: 'Chatbots',      grupo: 'ia',       nivel: 0.6 },
  { id: 'prompting',      etiqueta: 'Prompting',     grupo: 'ia',       nivel: 0.6 },
  { id: 'videoIa',        etiqueta: 'Vídeo con IA',  grupo: 'ia',       nivel: 0.5 },

  { id: 'linux',          etiqueta: 'Linux',         grupo: 'sistemas', nivel: 0.7 },
  { id: 'redes',          etiqueta: 'Redes',         grupo: 'sistemas', nivel: 0.7 },
  { id: 'git',            etiqueta: 'Git',           grupo: 'sistemas', nivel: 0.7 },
  { id: 'ciberseguridad', etiqueta: 'Ciberseguridad', grupo: 'sistemas', nivel: 0.55 },
  { id: 'python',         etiqueta: 'Python',        grupo: 'sistemas', nivel: 0.5 },

  { id: 'flutter',        etiqueta: 'Flutter',       grupo: 'movil',    nivel: 0.65 },
  { id: 'dart',           etiqueta: 'Dart',          grupo: 'movil',    nivel: 0.6 },
  { id: 'riverpod',       etiqueta: 'Riverpod',      grupo: 'movil',    nivel: 0.5 },
  { id: 'firebase',       etiqueta: 'Firebase',      grupo: 'movil',    nivel: 0.55 },
];

// Líneas entre estrellas: dentro de cada grupo y algunos "puentes" entre grupos
export const enlaces = [
  ['java', 'php'], ['php', 'laravel'], ['laravel', 'mysql'], ['mysql', 'api'], ['api', 'java'],
  ['js', 'htmlcss'], ['htmlcss', 'tailwind'], ['js', 'vue'], ['js', 'react'],
  ['flutter', 'dart'], ['flutter', 'riverpod'], ['flutter', 'firebase'],
  ['linux', 'redes'], ['linux', 'git'], ['redes', 'ciberseguridad'], ['linux', 'ciberseguridad'],
  ['python', 'ciberseguridad'], ['python', 'linux'],
  ['iaGenerativa', 'prompting'], ['iaGenerativa', 'n8n'], ['iaGenerativa', 'videoIa'], ['n8n', 'chatbots'], ['prompting', 'chatbots'],
  ['api', 'js'], ['n8n', 'api'], ['python', 'iaGenerativa'],
];
