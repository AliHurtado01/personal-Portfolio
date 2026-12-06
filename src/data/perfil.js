// Datos que NO dependen del idioma: se escriben una sola vez.
export const perfil = {
  nombre: 'Ali Hurtado',
  email: 'alihurtado16@gmail.com',
  telefono: '+34 669 234 224',
  github: 'AliHurtado01',
  linkedin: 'ali-hurtado-a5a32a1b7',
  // CV según idioma: español para "es", inglés para el resto
  cv: {
    es: '/docs/CV Ali Hurtado.pdf',
    otros: '/docs/CV Ali Hurtado English.pdf',
  },
};

// Para el enlace tel: quitamos los espacios ("+34 669..." → "tel:+34669...")
export const urlTelefono = `tel:${perfil.telefono.replaceAll(' ', '')}`;
export const urlGithub = `https://github.com/${perfil.github}`;
export const urlLinkedin = `https://linkedin.com/in/${perfil.linkedin}`;
export const cvSegunIdioma = (idioma) => (idioma === 'es' ? perfil.cv.es : perfil.cv.otros);

// Proyectos: la parte común (enlace, tecnologías). Los textos van en cada idioma.
export const proyectos = [
  { id: 'dealheure', nombre: 'Dealheure', url: null, tags: ['Flutter', 'Dart', 'Riverpod', 'Firebase', 'Google Maps'] },
  { id: 'mercadillos', nombre: 'Mercadillos La Palma', url: null, tags: ['Laravel', 'PHP', 'MySQL', 'Blade', 'JavaScript'] },
  { id: 'cripto', nombre: 'CriptoConverter', url: 'https://github.com/AliHurtado01/CriptoConverter', tags: ['JavaScript', 'API REST', 'HTML', 'CSS'] },
];
