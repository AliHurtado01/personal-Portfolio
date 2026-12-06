// Textos en ESPAÑOL. Los otros idiomas (en, fr, de) tienen exactamente la misma forma.
export default {
  nombreIdioma: 'Español',
  meta: {
    titulo: 'Ali Hurtado · Desarrollador Full Stack',
    descripcion: 'Portfolio de Ali Hurtado, desarrollador full stack con base en La Palma (Canarias). Java, Laravel, JavaScript, Flutter y ciberseguridad.',
  },
  nav: {
    sobreMi: 'Sobre mí',
    experiencia: 'Experiencia',
    habilidades: 'Habilidades',
    proyectos: 'Proyectos',
    contacto: 'Contacto',
    terminalTitulo: 'Abrir terminal (también con la tecla º o `)',
    idioma: 'Idioma',
  },
  hero: {
    pre: '// DESARROLLADOR FULL STACK',
    lema: 'Convierto retos técnicos en aplicaciones web y móviles completas,<br>con código limpio y seguridad desde el diseño.',
    verProyectos: 'Ver proyectos',
    descargarCv: 'Descargar CV',
    pista: '↓ scroll · mueve el ratón',
  },
  sobreMi: {
    etiqueta: 'Sobre mí',
    titulo: 'El código habla por mí… o casi',
    modoCodigo: 'Modo código',
    modoHumano: 'Modo humano',
    altFoto: "Foto de Ali Hurtado",
    archivoTexto: 'sobre-mi.txt',
    codigo: `public class AliHurtado extends Desarrollador {

    private final String base = "La Palma, España";
    private final List<String> erasmus = List.of("Irlanda", "Francia");
    private String estudiando = "Máster de FP en Ciberseguridad"; // en curso

    private final List<String> stack = List.of(
        "Java", "Laravel", "JavaScript", "MySQL", "Flutter"
    );
    private final String extra = "Sistemas y redes (SMR)"; // perfil híbrido

    public String resolver(Problema problema) {
        while (!problema.estaResuelto()) {
            investigar(problema); // si no lo sé, lo aprendo
        }
        return "Hecho ✔";
    }
}`,
    parrafos: [
      "Soy desarrollador full stack en <b>La Palma</b> (Canarias). Empecé por los <b>sistemas y las redes</b> y acabé enganchado al <b>desarrollo web</b>: mi lenguaje de cabecera es <b>Java</b>, y trabajo a gusto con Laravel, JavaScript y MySQL.",
      "En mi Erasmus en <b>Francia</b> di el salto al móvil: creé con Flutter y Dart una app desde cero y la publiqué en App Store y Google Play. Ahora curso el <b>Máster de FP en Ciberseguridad</b> para sumar la seguridad a todo lo que construyo.",
      "Hablo español (nativo) e inglés (<b>B2 certificado</b>). Si no sé hacer algo, lo investigo hasta que funciona.",
    ],
  },
  experiencia: {
    etiqueta: 'Experiencia',
    titulo: 'Dónde he trabajado y qué he estudiado',
    colTrabajo: '// experiencia',
    colFormacion: '// formación',
    enCurso: 'en curso',
    trabajos: [
      {
        periodo: 'Feb 2026 – Jun 2026',
        titulo: 'Becario de Desarrollo Móvil',
        lugar: 'Bucares S.A. · Francia (Erasmus)',
        desc: 'App Dealheure desde cero con Flutter, Dart y Riverpod: geolocalización, Google Maps y Firebase. Publicada en App Store y Google Play.',
      },
      {
        periodo: 'Feb 2024 – Jun 2024',
        titulo: 'Becario de Desarrollo Web',
        lugar: 'Fiordland Travel · España',
        desc: 'Automatizaciones con N8N y chatbots conversacionales que redujeron los tiempos de respuesta al cliente.',
      },
    ],
    estudios: [
      {
        periodo: '2026 – 2027',
        titulo: 'Máster de Formación Profesional en Ciberseguridad',
        lugar: 'IES José María Pérez Pulido',
        enCurso: true,
        desc: 'Bastionado de redes y sistemas, hacking ético, análisis forense, normativa de ciberseguridad y Python.',
      },
      {
        periodo: '2023 – 2026',
        titulo: 'Técnico Superior en Desarrollo de Aplicaciones Web',
        lugar: 'IES José María Pérez Pulido',
        desc: 'Java, bases de datos, desarrollo frontend y backend con Laravel, despliegue de aplicaciones.',
      },
      {
        periodo: '2025 – 2026',
        titulo: "Carrera de Desarrollador Full Stack",
        lugar: 'CoderHouse',
        desc: "Formación online en JavaScript, React y programación backend.",
      },
      {
        periodo: '2021 – 2023',
        titulo: 'Técnico en Sistemas Microinformáticos y Redes',
        lugar: 'IES Villa de Mazo',
        desc: 'Sistemas operativos Windows y Linux, redes locales, hardware y seguridad informática. Incluyó una movilidad Erasmus en Irlanda.',
      },
    ],
  },
  habilidades: {
    etiqueta: 'Habilidades',
    titulo: 'Mi constelación',
    subtitulo: 'Cuanto más grande y brillante es la estrella, más la domino. Pasa el ratón o toca una estrella para ver qué hago con ella.',
    grupos: {
      backend: 'Backend & BBDD',
      frontend: 'Frontend',
      ia: 'IA & Automatización',
      sistemas: 'Sistemas & Seguridad',
      movil: 'Móvil',
    },
    nombres: {}, // en español usamos las etiquetas por defecto
    notas: {
      java: 'Mi lenguaje principal: programación orientada a objetos, estructuras de datos y lógica de negocio.',
      php: 'Lógica de servidor, sesiones y acceso a bases de datos.',
      laravel: 'Aplicaciones MVC completas: rutas, Eloquent, migraciones y vistas Blade.',
      mysql: 'Diseño de bases de datos relacionales y consultas SQL.',
      api: 'Diseño y consumo de APIs REST desde web y móvil.',
      js: 'Interactividad, manipulación del DOM y consumo de APIs con fetch.',
      htmlcss: 'Maquetación semántica y responsive con Flexbox y Grid.',
      tailwind: 'Interfaces rápidas y consistentes con clases de utilidad.',
      vue: 'Componentes y estado reactivo en aplicaciones SPA.',
      react: 'Componentes, props y hooks en aplicaciones SPA.',
      iaGenerativa: 'Herramienta de trabajo diaria (Claude, ChatGPT...) para programar, automatizar y crear contenido, revisando siempre el resultado.',
      n8n: 'Flujos automatizados que conectan servicios, APIs y modelos de IA.',
      chatbots: 'Chatbots de atención al cliente en producción (Fiordland Travel).',
      prompting: 'Instrucciones claras y con contexto para obtener resultados fiables de un modelo.',
      videoIa: 'Edición y producción de vídeo apoyada en herramientas de IA.',
      linux: 'Administración de sistemas, terminal y servidores.',
      redes: 'Configuración de redes LAN/WAN y servicios de red.',
      git: 'Control de versiones, ramas y trabajo en equipo con GitHub.',
      ciberseguridad: 'Máster de FP en curso: bastionado de redes y sistemas, hacking ético, análisis forense y normativa.',
      python: 'Scripting y automatización de tareas de seguridad en el máster.',
      flutter: 'Apps multiplataforma iOS y Android publicadas en las tiendas.',
      dart: 'Tipado fuerte, null safety y programación asíncrona.',
      riverpod: 'Gestión de estado escalable y testeable en Flutter.',
      firebase: 'Autenticación y base de datos en la nube para apps móviles.',
    },
  },
  proyectos: {
    etiqueta: 'Proyectos',
    titulo: 'Cosas que he construido',
    verCodigo: 'Ver código →',
    textos: {
      dealheure: {
        tipo: 'APP MÓVIL · iOS & ANDROID',
        privado: 'Código privado (empresa)',
        desc: 'App desarrollada desde cero durante mi Erasmus en Francia: geolocalización, mapa con puntos de interés y backend en Firebase. Publicada en App Store y Google Play.',
      },
      mercadillos: {
        tipo: 'WEB · FULL STACK',
        privado: 'Repositorio privado',
        desc: 'Plataforma para consultar los mercadillos de la isla, sus ubicaciones, horarios y productos, conectando a vendedores y compradores locales.',
      },
      cripto: {
        tipo: 'WEB · CONSUMO DE API',
        desc: 'Calculadora de conversión que obtiene los precios de las principales criptomonedas desde una API en tiempo real.',
      },
    },
    github: {
      titulo: 'Más código en GitHub',
      verPerfil: 'Ver perfil →',
      stats: (total, lenguajes) => `${total} repos públicos · más usados: ${lenguajes}`,
    },
  },
  contacto: {
    etiqueta: 'Contacto',
    titulo: '¿Hablamos?',
    sub: 'Estoy abierto a nuevas oportunidades. Escríbeme y te respondo lo antes posible.',
    email: 'Enviar email',
    cv: 'Descargar CV',
  },
  footer: 'Pulsa <kbd>º</kbd> o <kbd>`</kbd> para abrir la terminal',
  terminal: {
    bienvenida: 'Bienvenido 👋 Escribe <span class="acento">help</span> para empezar.',
    noEncontrado: (cmd) => `comando no encontrado: ${cmd}. Prueba con <span class="acento">help</span>`,
    tituloAyuda: 'Comandos disponibles:',
    ayuda: {
      whoami: 'quién soy',
      skills: 'mis habilidades',
      experience: 'dónde he trabajado',
      education: 'qué he estudiado',
      projects: 'lo que he construido',
      contact: 'cómo encontrarme',
      lang: 'cambiar idioma: lang es | en | fr | de',
      clear: 'limpiar pantalla',
      exit: 'cerrar terminal',
    },
    whoami: 'Ali Hurtado · Desarrollador Full Stack · Java ☕ · Máster de FP en Ciberseguridad (en curso) 🔐',
    sudo: 'Buen intento 😏 Este usuario no está en el archivo sudoers.',
    ls: 'sobre-mi.txt  AliHurtado.java  proyectos/  cv.pdf',
    enCurso: 'en curso',
    idiomaCambiado: 'Idioma cambiado a español',
    idiomaInvalido: 'Idiomas disponibles: es, en, fr, de',
  },
};
