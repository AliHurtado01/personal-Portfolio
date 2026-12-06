// Texts in ENGLISH (same shape as es.js)
export default {
  nombreIdioma: 'English',
  meta: {
    titulo: 'Ali Hurtado · Full Stack Developer',
    descripcion: 'Portfolio of Ali Hurtado, a full stack developer based in La Palma (Canary Islands). Java, Laravel, JavaScript, Flutter and cybersecurity.',
  },
  nav: {
    sobreMi: 'About',
    experiencia: 'Experience',
    habilidades: 'Skills',
    proyectos: 'Projects',
    contacto: 'Contact',
    terminalTitulo: 'Open terminal (also with the º or ` key)',
    idioma: 'Language',
  },
  hero: {
    pre: '// FULL STACK DEVELOPER',
    lema: 'I turn technical challenges into complete web and mobile applications,<br>with clean code and security by design.',
    verProyectos: 'View projects',
    descargarCv: 'Download CV',
    pista: '↓ scroll · move your mouse',
  },
  sobreMi: {
    etiqueta: 'About me',
    titulo: 'My code speaks for me… almost',
    modoCodigo: 'Code mode',
    modoHumano: 'Human mode',
    altFoto: "Photo of Ali Hurtado",
    archivoTexto: 'about-me.txt',
    codigo: `public class AliHurtado extends Developer {

    private final String base = "La Palma, Spain";
    private final List<String> erasmus = List.of("Ireland", "France");
    private String studying = "Vocational Master's in Cybersecurity"; // in progress

    private final List<String> stack = List.of(
        "Java", "Laravel", "JavaScript", "MySQL", "Flutter"
    );
    private final String extra = "Systems & networks"; // hybrid profile

    public String solve(Problem problem) {
        while (!problem.isSolved()) {
            research(problem); // if I don't know it, I learn it
        }
        return "Done ✔";
    }
}`,
    parrafos: [
      "I'm a full stack developer based in <b>La Palma</b> (Canary Islands). I started out in <b>systems and networking</b> and ended up hooked on <b>web development</b>: my go-to language is <b>Java</b>, and I'm comfortable with Laravel, JavaScript and MySQL.",
      "During my Erasmus in <b>France</b> I moved into mobile: I built an app from scratch with Flutter and Dart and published it on the App Store and Google Play. I'm now studying a <b>Vocational Master's in Cybersecurity</b> to bring security into everything I build.",
      "I speak Spanish (native) and English (<b>certified B2</b>). If I don't know how to do something, I research it until it works.",
    ],
  },
  experiencia: {
    etiqueta: 'Experience',
    titulo: "Where I've worked and what I've studied",
    colTrabajo: '// experience',
    colFormacion: '// education',
    enCurso: 'in progress',
    trabajos: [
      {
        periodo: 'Feb 2026 – Jun 2026',
        titulo: 'Mobile Development Intern',
        lugar: 'Bucares S.A. · France (Erasmus)',
        desc: 'Built the Dealheure app from scratch with Flutter, Dart and Riverpod: geolocation, Google Maps and Firebase. Published on the App Store and Google Play.',
      },
      {
        periodo: 'Feb 2024 – Jun 2024',
        titulo: 'Web Development Intern',
        lugar: 'Fiordland Travel · Spain',
        desc: 'Automations with N8N and conversational chatbots that reduced customer response times.',
      },
    ],
    estudios: [
      {
        periodo: '2026 – 2027',
        titulo: "Vocational Master's in Cybersecurity",
        lugar: 'IES José María Pérez Pulido',
        enCurso: true,
        desc: 'Network and system hardening, ethical hacking, digital forensics, cybersecurity regulations and Python.',
      },
      {
        periodo: '2023 – 2026',
        titulo: 'Higher Technician in Web Application Development',
        lugar: 'IES José María Pérez Pulido',
        desc: 'Java, databases, frontend and backend development with Laravel, application deployment.',
      },
      {
        periodo: '2025 – 2026',
        titulo: "Full Stack Developer Career Track",
        lugar: 'CoderHouse',
        desc: "Online programme in JavaScript, React and backend programming.",
      },
      {
        periodo: '2021 – 2023',
        titulo: 'Technician in Microcomputer Systems and Networks',
        lugar: 'IES Villa de Mazo',
        desc: 'Windows and Linux operating systems, local networks, hardware and IT security. Included an Erasmus placement in Ireland.',
      },
    ],
  },
  habilidades: {
    etiqueta: 'Skills',
    titulo: 'My constellation',
    subtitulo: 'The bigger and brighter the star, the better I know it. Hover over or tap a star to see what I do with it.',
    grupos: {
      backend: 'Backend & Databases',
      frontend: 'Frontend',
      ia: 'AI & Automation',
      sistemas: 'Systems & Security',
      movil: 'Mobile',
    },
    nombres: {
      iaGenerativa: 'Generative AI',
      videoIa: 'AI video',
      redes: 'Networking',
      ciberseguridad: 'Cybersecurity',
    },
    notas: {
      java: 'My main language: object-oriented programming, data structures and business logic.',
      php: 'Server-side logic, sessions and database access.',
      laravel: 'Full MVC applications: routing, Eloquent, migrations and Blade views.',
      mysql: 'Relational database design and SQL queries.',
      api: 'Designing and consuming REST APIs from web and mobile.',
      js: 'Interactivity, DOM manipulation and consuming APIs with fetch.',
      htmlcss: 'Semantic, responsive layouts with Flexbox and Grid.',
      tailwind: 'Fast, consistent interfaces with utility classes.',
      vue: 'Components and reactive state in SPAs.',
      react: 'Components, props and hooks in SPAs.',
      iaGenerativa: 'Everyday work tool (Claude, ChatGPT...) for coding, automating and creating content, always reviewing the output.',
      n8n: 'Automated workflows connecting services, APIs and AI models.',
      chatbots: 'Customer service chatbots in production (Fiordland Travel).',
      prompting: 'Clear, context-rich instructions to get reliable results from a model.',
      videoIa: 'Video editing and production supported by AI tools.',
      linux: 'System administration, command line and servers.',
      redes: 'LAN/WAN configuration and network services.',
      git: 'Version control, branching and teamwork on GitHub.',
      ciberseguridad: "Vocational Master's in progress: network and system hardening, ethical hacking, digital forensics and regulations.",
      python: "Scripting and automation of security tasks in the master's.",
      flutter: 'Cross-platform iOS and Android apps published on the stores.',
      dart: 'Strong typing, null safety and asynchronous programming.',
      riverpod: 'Scalable, testable state management in Flutter.',
      firebase: 'Authentication and cloud database for mobile apps.',
    },
  },
  proyectos: {
    etiqueta: 'Projects',
    titulo: "Things I've built",
    verCodigo: 'View code →',
    textos: {
      dealheure: {
        tipo: 'MOBILE APP · iOS & ANDROID',
        privado: 'Private code (company)',
        desc: 'App built from scratch during my Erasmus in France: geolocation, a map with points of interest and a Firebase backend. Published on the App Store and Google Play.',
      },
      mercadillos: {
        tipo: 'WEB · FULL STACK',
        privado: 'Private repository',
        desc: "Platform to browse the island's street markets, their locations, opening hours and products, connecting local sellers and buyers.",
      },
      cripto: {
        tipo: 'WEB · API CONSUMPTION',
        desc: 'Conversion calculator that fetches the prices of the main cryptocurrencies from an API in real time.',
      },
    },
    github: {
      titulo: 'More code on GitHub',
      verPerfil: 'View profile →',
      stats: (total, lenguajes) => `${total} public repos · most used: ${lenguajes}`,
    },
  },
  contacto: {
    etiqueta: 'Contact',
    titulo: "Let's talk",
    sub: "I'm open to new opportunities. Write to me and I'll get back to you as soon as possible.",
    email: 'Send email',
    cv: 'Download CV',
  },
  footer: 'Press <kbd>º</kbd> or <kbd>`</kbd> to open the terminal',
  terminal: {
    bienvenida: 'Welcome 👋 Type <span class="acento">help</span> to get started.',
    noEncontrado: (cmd) => `command not found: ${cmd}. Try <span class="acento">help</span>`,
    tituloAyuda: 'Available commands:',
    ayuda: {
      whoami: 'who I am',
      skills: 'my skills',
      experience: "where I've worked",
      education: "what I've studied",
      projects: "what I've built",
      contact: 'how to reach me',
      lang: 'change language: lang es | en | fr | de',
      clear: 'clear screen',
      exit: 'close terminal',
    },
    whoami: "Ali Hurtado · Full Stack Developer · Java ☕ · Vocational Master's in Cybersecurity (in progress) 🔐",
    sudo: 'Nice try 😏 This user is not in the sudoers file.',
    ls: 'about-me.txt  AliHurtado.java  projects/  cv.pdf',
    enCurso: 'in progress',
    idiomaCambiado: 'Language changed to English',
    idiomaInvalido: 'Available languages: es, en, fr, de',
  },
};
