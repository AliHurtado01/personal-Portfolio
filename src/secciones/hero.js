import { cvSegunIdioma } from '../data/perfil.js';

export function pintarHero(t, idioma) {
  document.getElementById('hero-texto').innerHTML = `
    <p class="font-mono text-sm tracking-widest text-naranja-suave">${t.hero.pre}</p>
    <h1 class="my-3 text-5xl leading-none font-bold tracking-tight sm:text-7xl lg:text-8xl">
      Ali <span class="text-naranja">Hurtado</span>
    </h1>
    <p class="text-base text-texto-2 sm:text-xl">${t.hero.lema}</p>
    <div class="mt-8 flex flex-wrap justify-center gap-4">
      <a class="btn btn-primario" href="#proyectos">${t.hero.verProyectos}</a>
      <a class="btn btn-secundario" href="${cvSegunIdioma(idioma)}" download>${t.hero.descargarCv}</a>
    </div>`;
  document.getElementById('hero-pista').textContent = t.hero.pista;
}
