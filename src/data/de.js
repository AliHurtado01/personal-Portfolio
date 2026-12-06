// Texte auf DEUTSCH (gleiche Struktur wie es.js)
export default {
  nombreIdioma: 'Deutsch',
  meta: {
    titulo: 'Ali Hurtado · Full-Stack-Entwickler',
    descripcion: 'Portfolio von Ali Hurtado, Full-Stack-Entwickler mit Sitz auf La Palma (Kanarische Inseln). Java, Laravel, JavaScript, Flutter und Cybersicherheit.',
  },
  nav: {
    sobreMi: 'Über mich',
    experiencia: 'Erfahrung',
    habilidades: 'Fähigkeiten',
    proyectos: 'Projekte',
    contacto: 'Kontakt',
    terminalTitulo: 'Terminal öffnen (auch mit der Taste º oder `)',
    idioma: 'Sprache',
  },
  hero: {
    pre: '// FULL-STACK-ENTWICKLER',
    lema: 'Ich verwandle technische Herausforderungen in vollständige Web- und Mobile-Anwendungen –<br>mit sauberem Code und Security by Design.',
    verProyectos: 'Projekte ansehen',
    descargarCv: 'Lebenslauf herunterladen',
    pista: '↓ scrollen · Maus bewegen',
  },
  sobreMi: {
    etiqueta: 'Über mich',
    titulo: 'Mein Code spricht für mich … fast',
    modoCodigo: 'Code-Modus',
    modoHumano: 'Mensch-Modus',
    altFoto: "Foto von Ali Hurtado",
    archivoTexto: 'ueber-mich.txt',
    codigo: `public class AliHurtado extends Entwickler {

    private final String base = "La Palma, Spanien";
    private final List<String> erasmus = List.of("Irland", "Frankreich");
    private String studium = "Berufsbildender Master in Cybersicherheit"; // laufend

    private final List<String> stack = List.of(
        "Java", "Laravel", "JavaScript", "MySQL", "Flutter"
    );
    private final String extra = "Systeme und Netzwerke"; // hybrides Profil

    public String loesen(Problem problem) {
        while (!problem.istGeloest()) {
            recherchieren(problem); // was ich nicht weiß, lerne ich
        }
        return "Erledigt ✔";
    }
}`,
    parrafos: [
      "Ich bin Full-Stack-Entwickler auf <b>La Palma</b> (Kanarische Inseln). Angefangen habe ich mit <b>Systemen und Netzwerken</b>, hängen geblieben bin ich bei der <b>Webentwicklung</b>: Meine Lieblingssprache ist <b>Java</b>, und ich arbeite gern mit Laravel, JavaScript und MySQL.",
      "Bei meinem Erasmus in <b>Frankreich</b> bin ich in die mobile Entwicklung eingestiegen: Mit Flutter und Dart habe ich eine App von Grund auf entwickelt und im App Store und bei Google Play veröffentlicht. Jetzt absolviere ich einen <b>berufsbildenden Master in Cybersicherheit</b>, um Sicherheit in alles einzubringen, was ich baue.",
      "Ich spreche Spanisch (Muttersprache) und Englisch (<b>zertifiziertes B2</b>). Wenn ich etwas nicht kann, recherchiere ich, bis es funktioniert.",
    ],
  },
  experiencia: {
    etiqueta: 'Erfahrung',
    titulo: 'Wo ich gearbeitet und was ich gelernt habe',
    colTrabajo: '// erfahrung',
    colFormacion: '// ausbildung',
    enCurso: 'laufend',
    trabajos: [
      {
        periodo: 'Feb. 2026 – Juni 2026',
        titulo: 'Mobile-Entwicklungs-Praktikant',
        lugar: 'Bucares S.A. · Frankreich (Erasmus)',
        desc: 'Entwicklung der App Dealheure von Grund auf mit Flutter, Dart und Riverpod: Geolokalisierung, Google Maps und Firebase. Veröffentlicht im App Store und bei Google Play.',
      },
      {
        periodo: 'Feb. 2024 – Juni 2024',
        titulo: 'Webentwicklungs-Praktikant',
        lugar: 'Fiordland Travel · Spanien',
        desc: 'Automatisierungen mit N8N und Chatbots, die die Antwortzeiten im Kundenservice verkürzt haben.',
      },
    ],
    estudios: [
      {
        periodo: '2026 – 2027',
        titulo: 'Berufsbildender Master in Cybersicherheit',
        lugar: 'IES José María Pérez Pulido',
        enCurso: true,
        desc: 'Härtung von Netzwerken und Systemen, Ethical Hacking, IT-Forensik, Cybersicherheitsrecht und Python.',
      },
      {
        periodo: '2023 – 2026',
        titulo: 'Höherer Techniker für Webanwendungsentwicklung',
        lugar: 'IES José María Pérez Pulido',
        desc: 'Java, Datenbanken, Frontend- und Backend-Entwicklung mit Laravel, Deployment von Anwendungen.',
      },
      {
        periodo: '2025 – 2026',
        titulo: "Karriereprogramm Full-Stack-Entwickler",
        lugar: 'CoderHouse',
        desc: "Online-Weiterbildung in JavaScript, React und Backend-Programmierung.",
      },
      {
        periodo: '2021 – 2023',
        titulo: 'Techniker für Mikrocomputersysteme und Netzwerke',
        lugar: 'IES Villa de Mazo',
        desc: 'Windows- und Linux-Betriebssysteme, lokale Netzwerke, Hardware und IT-Sicherheit. Inklusive Erasmus-Aufenthalt in Irland.',
      },
    ],
  },
  habilidades: {
    etiqueta: 'Fähigkeiten',
    titulo: 'Meine Konstellation',
    subtitulo: 'Je größer und heller der Stern, desto besser beherrsche ich es. Fahren Sie mit der Maus über einen Stern oder tippen Sie ihn an, um zu sehen, was ich damit mache.',
    grupos: {
      backend: 'Backend & Datenbanken',
      frontend: 'Frontend',
      ia: 'KI & Automatisierung',
      sistemas: 'Systeme & Sicherheit',
      movil: 'Mobile',
    },
    nombres: {
      iaGenerativa: 'Generative KI',
      videoIa: 'KI-Video',
      redes: 'Netzwerke',
      ciberseguridad: 'Cybersicherheit',
    },
    notas: {
      java: 'Meine Hauptsprache: objektorientierte Programmierung, Datenstrukturen und Geschäftslogik.',
      php: 'Serverseitige Logik, Sessions und Datenbankzugriff.',
      laravel: 'Vollständige MVC-Anwendungen: Routing, Eloquent, Migrationen und Blade-Views.',
      mysql: 'Entwurf relationaler Datenbanken und SQL-Abfragen.',
      api: 'Entwurf und Nutzung von REST-APIs in Web und Mobile.',
      js: 'Interaktivität, DOM-Manipulation und API-Aufrufe mit fetch.',
      htmlcss: 'Semantische, responsive Layouts mit Flexbox und Grid.',
      tailwind: 'Schnelle, konsistente Oberflächen mit Utility-Klassen.',
      vue: 'Komponenten und reaktiver Zustand in SPAs.',
      react: 'Komponenten, Props und Hooks in SPAs.',
      iaGenerativa: 'Tägliches Arbeitswerkzeug (Claude, ChatGPT...) zum Programmieren, Automatisieren und Erstellen von Inhalten – das Ergebnis prüfe ich immer.',
      n8n: 'Automatisierte Workflows, die Dienste, APIs und KI-Modelle verbinden.',
      chatbots: 'Kundenservice-Chatbots im Produktiveinsatz (Fiordland Travel).',
      prompting: 'Klare Anweisungen mit Kontext für verlässliche Ergebnisse eines Modells.',
      videoIa: 'Videobearbeitung und -produktion mit KI-Werkzeugen.',
      linux: 'Systemadministration, Kommandozeile und Server.',
      redes: 'Konfiguration von LAN/WAN und Netzwerkdiensten.',
      git: 'Versionskontrolle, Branches und Teamarbeit auf GitHub.',
      ciberseguridad: 'Berufsbildender Master (laufend): Härtung von Netzwerken und Systemen, Ethical Hacking, IT-Forensik und Recht.',
      python: 'Skripte und Automatisierung von Sicherheitsaufgaben im Master.',
      flutter: 'Plattformübergreifende iOS- und Android-Apps, in den Stores veröffentlicht.',
      dart: 'Starke Typisierung, Null Safety und asynchrone Programmierung.',
      riverpod: 'Skalierbares, testbares State-Management in Flutter.',
      firebase: 'Authentifizierung und Cloud-Datenbank für mobile Apps.',
    },
  },
  proyectos: {
    etiqueta: 'Projekte',
    titulo: 'Was ich gebaut habe',
    verCodigo: 'Code ansehen →',
    textos: {
      dealheure: {
        tipo: 'MOBILE APP · iOS & ANDROID',
        privado: 'Privater Code (Unternehmen)',
        desc: 'App, die ich während meines Erasmus in Frankreich von Grund auf entwickelt habe: Geolokalisierung, Karte mit Points of Interest und Firebase-Backend. Veröffentlicht im App Store und bei Google Play.',
      },
      mercadillos: {
        tipo: 'WEB · FULL STACK',
        privado: 'Privates Repository',
        desc: 'Plattform, um die Märkte der Insel mit Standorten, Öffnungszeiten und Produkten abzufragen und lokale Verkäufer und Käufer zusammenzubringen.',
      },
      cripto: {
        tipo: 'WEB · API-NUTZUNG',
        desc: 'Umrechnungsrechner, der die Kurse der wichtigsten Kryptowährungen in Echtzeit über eine API abruft.',
      },
    },
    github: {
      titulo: 'Mehr Code auf GitHub',
      verPerfil: 'Profil ansehen →',
      stats: (total, lenguajes) => `${total} öffentliche Repos · am häufigsten: ${lenguajes}`,
    },
  },
  contacto: {
    etiqueta: 'Kontakt',
    titulo: 'Lassen Sie uns reden',
    sub: 'Ich bin offen für neue Möglichkeiten. Schreiben Sie mir, ich antworte so schnell wie möglich.',
    email: 'E-Mail senden',
    cv: 'Lebenslauf herunterladen',
  },
  footer: 'Drücken Sie <kbd>º</kbd> oder <kbd>`</kbd>, um das Terminal zu öffnen',
  terminal: {
    bienvenida: 'Willkommen 👋 Tippen Sie <span class="acento">help</span>, um zu beginnen.',
    noEncontrado: (cmd) => `Befehl nicht gefunden: ${cmd}. Versuchen Sie <span class="acento">help</span>`,
    tituloAyuda: 'Verfügbare Befehle:',
    ayuda: {
      whoami: 'wer ich bin',
      skills: 'meine Fähigkeiten',
      experience: 'wo ich gearbeitet habe',
      education: 'was ich gelernt habe',
      projects: 'was ich gebaut habe',
      contact: 'wie Sie mich erreichen',
      lang: 'Sprache ändern: lang es | en | fr | de',
      clear: 'Bildschirm leeren',
      exit: 'Terminal schließen',
    },
    whoami: 'Ali Hurtado · Full-Stack-Entwickler · Java ☕ · Master in Cybersicherheit (laufend) 🔐',
    sudo: 'Netter Versuch 😏 Dieser Benutzer steht nicht in der sudoers-Datei.',
    ls: 'ueber-mich.txt  AliHurtado.java  projekte/  lebenslauf.pdf',
    enCurso: 'laufend',
    idiomaCambiado: 'Sprache geändert: Deutsch',
    idiomaInvalido: 'Verfügbare Sprachen: es, en, fr, de',
  },
};
