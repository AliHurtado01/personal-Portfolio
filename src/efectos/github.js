// Datos en vivo de GitHub, con CACHÉ en localStorage.
// La API pública permite ~60 peticiones/hora por IP: guardando la respuesta 6 horas,
// un visitante que recarga la web no gasta peticiones de más.
const URL_API = 'https://api.github.com/users/AliHurtado01/repos?per_page=100';
const CLAVE_CACHE = 'githubStats';
const DURACION_CACHE = 6 * 60 * 60 * 1000; // 6 horas en milisegundos

let promesa = null; // "memoización": la petición se hace UNA vez aunque se llame muchas veces

async function pedirDatos() {
  try {
    const cache = JSON.parse(localStorage.getItem(CLAVE_CACHE));
    if (cache && Date.now() - cache.fecha < DURACION_CACHE) return cache.datos;
  } catch { /* caché corrupta: la ignoramos */ }

  try {
    const resp = await fetch(URL_API);
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const repos = await resp.json();
    // Contamos cuántos repos hay de cada lenguaje → { JavaScript: 4, PHP: 2, ... }
    const conteo = repos.reduce((acc, r) => {
      if (r.language) acc[r.language] = (acc[r.language] ?? 0) + 1;
      return acc;
    }, {});
    const top = Object.entries(conteo).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([lenguaje]) => lenguaje);
    const datos = { total: repos.length, top };
    localStorage.setItem(CLAVE_CACHE, JSON.stringify({ fecha: Date.now(), datos }));
    return datos;
  } catch {
    return null; // sin red o sin cupo: la tarjeta se queda con el texto por defecto
  }
}

export function pintarStatsGithub(t) {
  promesa ??= pedirDatos();
  promesa.then((datos) => {
    const el = document.getElementById('gh-stats');
    if (datos && el) el.textContent = t.proyectos.github.stats(datos.total, datos.top.join(', '));
  });
}
