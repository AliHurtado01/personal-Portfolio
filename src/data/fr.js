// Textes en FRANÇAIS (même structure que es.js)
export default {
  nombreIdioma: 'Français',
  meta: {
    titulo: 'Ali Hurtado · Développeur Full Stack',
    descripcion: "Portfolio d'Ali Hurtado, développeur full stack basé à La Palma (îles Canaries). Java, Laravel, JavaScript, Flutter et cybersécurité.",
  },
  nav: {
    sobreMi: 'À propos',
    experiencia: 'Expérience',
    habilidades: 'Compétences',
    proyectos: 'Projets',
    contacto: 'Contact',
    terminalTitulo: 'Ouvrir le terminal (aussi avec la touche º ou `)',
    idioma: 'Langue',
  },
  hero: {
    pre: '// DÉVELOPPEUR FULL STACK',
    lema: 'Je transforme des défis techniques en applications web et mobiles complètes,<br>avec un code propre et la sécurité dès la conception.',
    verProyectos: 'Voir les projets',
    descargarCv: 'Télécharger le CV',
    pista: '↓ défiler · bougez la souris',
  },
  sobreMi: {
    etiqueta: 'À propos',
    titulo: 'Mon code parle pour moi… ou presque',
    modoCodigo: 'Mode code',
    modoHumano: 'Mode humain',
    altFoto: "Photo d'Ali Hurtado",
    archivoTexto: 'a-propos.txt',
    codigo: `public class AliHurtado extends Developpeur {

    private final String base = "La Palma, Espagne";
    private final List<String> erasmus = List.of("Irlande", "France");
    private String etudes = "Master de FP en Cybersécurité"; // en cours

    private final List<String> stack = List.of(
        "Java", "Laravel", "JavaScript", "MySQL", "Flutter"
    );
    private final String extra = "Systèmes et réseaux"; // profil hybride

    public String resoudre(Probleme probleme) {
        while (!probleme.estResolu()) {
            chercher(probleme); // si je ne sais pas, j'apprends
        }
        return "Fait ✔";
    }
}`,
    parrafos: [
      "Je suis développeur full stack, basé à <b>La Palma</b> (îles Canaries). J'ai commencé par les <b>systèmes et les réseaux</b> avant de me passionner pour le <b>développement web</b> : mon langage de prédilection est <b>Java</b>, et je suis à l'aise avec Laravel, JavaScript et MySQL.",
      "Pendant mon Erasmus en <b>France</b>, je me suis lancé dans le mobile : j'ai créé une application de zéro avec Flutter et Dart et je l'ai publiée sur l'App Store et Google Play. Je suis maintenant un <b>Master de formation professionnelle en cybersécurité</b> pour intégrer la sécurité à tout ce que je construis.",
      "Je parle espagnol (langue maternelle) et anglais (<b>B2 certifié</b>). Si je ne sais pas faire quelque chose, je cherche jusqu'à ce que ça marche.",
    ],
  },
  experiencia: {
    etiqueta: 'Expérience',
    titulo: "Où j'ai travaillé et ce que j'ai étudié",
    colTrabajo: '// expérience',
    colFormacion: '// formation',
    enCurso: 'en cours',
    trabajos: [
      {
        periodo: 'Févr. 2026 – juin 2026',
        titulo: 'Stagiaire en développement mobile',
        lugar: 'Bucares S.A. · France (Erasmus)',
        desc: "Application Dealheure créée de zéro avec Flutter, Dart et Riverpod : géolocalisation, Google Maps et Firebase. Publiée sur l'App Store et Google Play.",
      },
      {
        periodo: 'Févr. 2024 – juin 2024',
        titulo: 'Stagiaire en développement web',
        lugar: 'Fiordland Travel · Espagne',
        desc: 'Automatisations avec N8N et chatbots conversationnels qui ont réduit les délais de réponse aux clients.',
      },
    ],
    estudios: [
      {
        periodo: '2026 – 2027',
        titulo: 'Master de formation professionnelle en cybersécurité',
        lugar: 'IES José María Pérez Pulido',
        enCurso: true,
        desc: 'Durcissement des réseaux et des systèmes, hacking éthique, analyse forensique, réglementation en cybersécurité et Python.',
      },
      {
        periodo: '2023 – 2026',
        titulo: "Technicien supérieur en développement d'applications web",
        lugar: 'IES José María Pérez Pulido',
        desc: "Java, bases de données, développement frontend et backend avec Laravel, déploiement d'applications.",
      },
      {
        periodo: '2025 – 2026',
        titulo: "Parcours Développeur Full Stack",
        lugar: 'CoderHouse',
        desc: "Formation en ligne en JavaScript, React et programmation backend.",
      },
      {
        periodo: '2021 – 2023',
        titulo: 'Technicien en systèmes micro-informatiques et réseaux',
        lugar: 'IES Villa de Mazo',
        desc: "Systèmes d'exploitation Windows et Linux, réseaux locaux, matériel et sécurité informatique. Comprenait une mobilité Erasmus en Irlande.",
      },
    ],
  },
  habilidades: {
    etiqueta: 'Compétences',
    titulo: 'Ma constellation',
    subtitulo: "Plus l'étoile est grande et brillante, mieux je la maîtrise. Survolez ou touchez une étoile pour voir ce que j'en fais.",
    grupos: {
      backend: 'Backend & BDD',
      frontend: 'Frontend',
      ia: 'IA & Automatisation',
      sistemas: 'Systèmes & Sécurité',
      movil: 'Mobile',
    },
    nombres: {
      iaGenerativa: 'IA générative',
      videoIa: 'Vidéo avec IA',
      redes: 'Réseaux',
      ciberseguridad: 'Cybersécurité',
    },
    notas: {
      java: 'Mon langage principal : programmation orientée objet, structures de données et logique métier.',
      php: 'Logique côté serveur, sessions et accès aux bases de données.',
      laravel: 'Applications MVC complètes : routes, Eloquent, migrations et vues Blade.',
      mysql: 'Conception de bases de données relationnelles et requêtes SQL.',
      api: "Conception et consommation d'API REST depuis le web et le mobile.",
      js: "Interactivité, manipulation du DOM et consommation d'API avec fetch.",
      htmlcss: 'Intégration sémantique et responsive avec Flexbox et Grid.',
      tailwind: 'Interfaces rapides et cohérentes avec des classes utilitaires.',
      vue: 'Composants et état réactif dans des SPA.',
      react: 'Composants, props et hooks dans des SPA.',
      iaGenerativa: 'Outil de travail quotidien (Claude, ChatGPT...) pour coder, automatiser et créer du contenu, en vérifiant toujours le résultat.',
      n8n: "Workflows automatisés reliant services, API et modèles d'IA.",
      chatbots: 'Chatbots de service client en production (Fiordland Travel).',
      prompting: "Des instructions claires et contextualisées pour obtenir des résultats fiables d'un modèle.",
      videoIa: "Montage et production vidéo assistés par des outils d'IA.",
      linux: 'Administration système, terminal et serveurs.',
      redes: 'Configuration de réseaux LAN/WAN et services réseau.',
      git: 'Gestion de versions, branches et travail en équipe sur GitHub.',
      ciberseguridad: 'Master de FP en cours : durcissement des réseaux et systèmes, hacking éthique, analyse forensique et réglementation.',
      python: 'Scripts et automatisation de tâches de sécurité dans le cadre du master.',
      flutter: 'Applications multiplateformes iOS et Android publiées sur les stores.',
      dart: 'Typage fort, null safety et programmation asynchrone.',
      riverpod: "Gestion d'état évolutive et testable avec Flutter.",
      firebase: 'Authentification et base de données cloud pour applications mobiles.',
    },
  },
  proyectos: {
    etiqueta: 'Projets',
    titulo: "Ce que j'ai construit",
    verCodigo: 'Voir le code →',
    textos: {
      dealheure: {
        tipo: 'APPLICATION MOBILE · iOS & ANDROID',
        privado: 'Code privé (entreprise)',
        desc: "Application créée de zéro pendant mon Erasmus en France : géolocalisation, carte avec points d'intérêt et backend Firebase. Publiée sur l'App Store et Google Play.",
      },
      mercadillos: {
        tipo: 'WEB · FULL STACK',
        privado: 'Dépôt privé',
        desc: "Plateforme pour consulter les marchés de l'île, leurs emplacements, horaires et produits, en mettant en relation vendeurs et acheteurs locaux.",
      },
      cripto: {
        tipo: "WEB · CONSOMMATION D'API",
        desc: 'Calculatrice de conversion qui récupère en temps réel le prix des principales cryptomonnaies via une API.',
      },
    },
    github: {
      titulo: 'Plus de code sur GitHub',
      verPerfil: 'Voir le profil →',
      stats: (total, lenguajes) => `${total} dépôts publics · les plus utilisés : ${lenguajes}`,
    },
  },
  contacto: {
    etiqueta: 'Contact',
    titulo: 'On en parle ?',
    sub: 'Je suis ouvert à de nouvelles opportunités. Écrivez-moi et je vous répondrai dès que possible.',
    email: 'Envoyer un e-mail',
    cv: 'Télécharger le CV',
  },
  footer: 'Appuyez sur <kbd>º</kbd> ou <kbd>`</kbd> pour ouvrir le terminal',
  terminal: {
    bienvenida: 'Bienvenue 👋 Tapez <span class="acento">help</span> pour commencer.',
    noEncontrado: (cmd) => `commande introuvable : ${cmd}. Essayez <span class="acento">help</span>`,
    tituloAyuda: 'Commandes disponibles :',
    ayuda: {
      whoami: 'qui je suis',
      skills: 'mes compétences',
      experience: "où j'ai travaillé",
      education: "ce que j'ai étudié",
      projects: "ce que j'ai construit",
      contact: 'comment me joindre',
      lang: 'changer de langue : lang es | en | fr | de',
      clear: "effacer l'écran",
      exit: 'fermer le terminal',
    },
    whoami: 'Ali Hurtado · Développeur Full Stack · Java ☕ · Master en cybersécurité (en cours) 🔐',
    sudo: "Bien essayé 😏 Cet utilisateur n'est pas dans le fichier sudoers.",
    ls: 'a-propos.txt  AliHurtado.java  projets/  cv.pdf',
    enCurso: 'en cours',
    idiomaCambiado: 'Langue changée : français',
    idiomaInvalido: 'Langues disponibles : es, en, fr, de',
  },
};
