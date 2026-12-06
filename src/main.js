// Punto de entrada: Vite empieza por aquí y sigue todos los imports.
import './styles.css';
import { t, idioma, alCambiarIdioma, cambiarIdioma, aplicarMeta, sincronizarUrl } from './i18n.js';
import { htmlSecciones } from './secciones/index.js';
import { htmlSobreMi } from './secciones/sobreMi.js';

import { iniciarCielo } from './efectos/cielo.js';
import { iniciarConstelacion, actualizarTextosConstelacion } from './efectos/constelacion.js';
import { iniciarCursor } from './efectos/cursor.js';
import { iniciarTerminal, abrirTerminal, actualizarTextosTerminal } from './efectos/terminal.js';
import { pintarStatsGithub } from './efectos/github.js';
import { iniciarAparicion, iniciarBrilloTarjetas } from './efectos/interacciones.js';

// Estado de "Sobre mí" (código o humano): vive aquí para conservarse al cambiar de idioma
let modoSobreMi = 'codigo';

// 1. Todo lo que tiene TEXTO se pinta aquí, y se vuelve a pintar al cambiar de idioma.
//    El HTML llega ya pre-renderizado desde el build; pintarlo otra vez es barato y
//    garantiza que coincide con el idioma real (por ejemplo, si el visitante eligió otro antes).
function pintarTodo(textos = t()) {
  for (const [id, html] of Object.entries(htmlSecciones(textos, idioma(), modoSobreMi))) {
    document.getElementById(id).innerHTML = html;
  }
  pintarStatsGithub(textos);
  actualizarTextosConstelacion(textos);
  actualizarTextosTerminal(textos);
}

function cambiarModo(nuevo) {
  if (nuevo === modoSobreMi) return;
  modoSobreMi = nuevo;
  document.getElementById('sobre-mi').innerHTML = htmlSobreMi(t(), modoSobreMi); // solo esta sección
}

sincronizarUrl(); // si entró por "/" pero había elegido inglés antes → la URL pasa a "/en/"
aplicarMeta();
pintarTodo();
alCambiarIdioma(pintarTodo); // patrón observador: "avísame cuando cambie el idioma"

// 2. Efectos: se inician UNA sola vez
iniciarCielo();
iniciarConstelacion(t());
iniciarCursor();
iniciarTerminal();
iniciarAparicion();
iniciarBrilloTarjetas();

// 3. Delegación de eventos: un único listener para todos los botones que se repintan.
//    Si pusiéramos addEventListener en cada botón, al repintar (cambio de idioma)
//    esos botones se destruyen y habría que volver a enlazarlos.
document.addEventListener('click', (e) => {
  // Ctrl/Cmd + clic o clic central: dejamos que el navegador abra la otra versión en una pestaña nueva
  const enlaceIdioma = e.target.closest('[data-idioma]');
  if (enlaceIdioma && !(e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0)) {
    e.preventDefault();
    cambiarIdioma(enlaceIdioma.dataset.idioma);
  }

  const botonModo = e.target.closest('[data-modo]');
  if (botonModo) cambiarModo(botonModo.dataset.modo);

  if (e.target.closest('#abrir-terminal')) abrirTerminal();
});
