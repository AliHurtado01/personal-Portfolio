// Solo la cabecera: la constelación la dibuja src/efectos/constelacion.js
export function htmlHabilidades(t) {
  const h = t.habilidades;
  return `
    <p class="etiqueta">${h.etiqueta}</p>
    <h2 class="titulo-seccion" id="habilidades-titulo">${h.titulo}</h2>
    <p class="-mt-3 mb-6 text-texto-2">${h.subtitulo}</p>`;
}
