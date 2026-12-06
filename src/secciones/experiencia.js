// La MISMA función pinta las dos columnas (experiencia y formación):
// solo cambian los datos que le pasamos.
function pintarHitos(hitos, textoEnCurso) {
  return hitos
    .map((h) => `
      <div class="hito ${h.enCurso ? 'en-curso' : ''}">
        <p class="font-mono text-xs text-naranja-suave">
          ${h.periodo}${h.enCurso ? `<span class="chip-curso">${textoEnCurso}</span>` : ''}
        </p>
        <h3 class="mt-1 text-lg font-semibold">${h.titulo}</h3>
        <p class="text-sm text-texto/75">${h.lugar}</p>
        <p class="mt-1.5 text-sm text-texto-2">${h.desc}</p>
      </div>`)
    .join('');
}

export function pintarExperiencia(t) {
  const e = t.experiencia;
  document.getElementById('experiencia').innerHTML = `
    <p class="etiqueta">${e.etiqueta}</p>
    <h2 class="titulo-seccion">${e.titulo}</h2>
    <div class="grid gap-12 md:grid-cols-2">
      <div>
        <h3 class="mb-5 font-mono text-sm text-texto-2">${e.colTrabajo}</h3>
        <div class="linea-tiempo">${pintarHitos(e.trabajos, e.enCurso)}</div>
      </div>
      <div>
        <h3 class="mb-5 font-mono text-sm text-texto-2">${e.colFormacion}</h3>
        <div class="linea-tiempo">${pintarHitos(e.estudios, e.enCurso)}</div>
      </div>
    </div>`;
}
