// Punto de entrada: Vite empieza por aquí y sigue todos los imports.
import './styles.css';
import { t, idioma, alCambiarIdioma, cambiarIdioma, aplicarMeta } from './i18n.js';

import { pintarNav } from './secciones/nav.js';
import { pintarHero } from './secciones/hero.js';
import { pintarSobreMi, cambiarModo } from './secciones/sobreMi.js';
import { pintarExperiencia } from './secciones/experiencia.js';
import { pintarHabilidades } from './secciones/habilidades.js';
import { pintarProyectos } from './secciones/proyectos.js';
import { pintarContacto } from './secciones/contacto.js';

import { iniciarCielo } from './efectos/cielo.js';
import { iniciarConstelacion, actualizarTextosConstelacion } from './efectos/constelacion.js';
import { iniciarCursor } from './efectos/cursor.js';
import { iniciarTerminal, abrirTerminal, actualizarTextosTerminal } from './efectos/terminal.js';
import { pintarStatsGithub } from './efectos/github.js';
import { iniciarAparicion, iniciarBrilloTarjetas } from './efectos/interacciones.js';

// 1. Todo lo que tiene TEXTO se pinta aquí, y se vuelve a pintar al cambiar de idioma
function pintarTodo(textos = t()) {
  const codigo = idioma();
  pintarNav(textos);
  pintarHero(textos, codigo);
  pintarSobreMi(textos);
  pintarExperiencia(textos);
  pintarHabilidades(textos);
  pintarProyectos(textos);
  pintarContacto(textos, codigo);
  pintarStatsGithub(textos);
  actualizarTextosConstelacion(textos);
  actualizarTextosTerminal(textos);
}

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
  const botonIdioma = e.target.closest('[data-idioma]');
  if (botonIdioma) cambiarIdioma(botonIdioma.dataset.idioma);

  const botonModo = e.target.closest('[data-modo]');
  if (botonModo) cambiarModo(botonModo.dataset.modo);

  if (e.target.closest('#abrir-terminal')) abrirTerminal();
});
