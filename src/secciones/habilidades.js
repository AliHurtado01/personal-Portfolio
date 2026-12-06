// Solo la cabecera: la constelación la dibuja src/efectos/constelacion.js
export function pintarHabilidades(t) {
  const h = t.habilidades;
  document.getElementById('habilidades-cabecera').innerHTML = `
    <p class="etiqueta">${h.etiqueta}</p>
    <h2 class="titulo-seccion" id="habilidades-titulo">${h.titulo}</h2>
    <p class="-mt-3 mb-6 text-texto-2">${h.subtitulo}</p>`;
}
