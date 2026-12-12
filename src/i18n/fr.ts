import type en from './en';

// Same keys as en.ts. Every claim is a shipped feature or stated in the legal pages.
const fr: typeof en = {
  lang: 'fr',
  meta: {
    title: 'Bible · Onglets, accès rapide et surlignage à l’encre, gratuite sur Android',
    description:
      'Une Bible gratuite pour Android, par Tout est accompli : des passages en onglets, tapez un verset pour y aller, un surlignage au pinceau, des Bibles hors ligne. Sans compte, sans pub, sans pistage.',
  },
  nav: { download: 'Télécharger', switchLabel: 'English', switchHref: '/', phone3d: 'Téléphone 3D' },
  verses: {
    lamp: { before: 'Ta parole est une ', mark: 'lampe à mes pieds', after: ', et une lumière sur mon sentier.', ref: 'Psaume 119:105' },
  },
  hero: {
    by: 'par Tout est accompli',
    title: { before: 'La Bible que vous ', mark: 'aurez envie de lire' },
    lead: 'Chaque fonctionnalité est pensée pour rendre la lecture et l’étude de la Bible fluides et agréables.',
    cards: { gotoLabel: 'Accès rapide', goto: 'jh116', gotoHits: ['Jean 11:6', 'Jean 1:16'], data: { title: 'Gardez vos données', local: 'Sur ce téléphone', drive: 'Google Drive' }, study: { highlight: 'Surlignages', note: 'Notes', bookmark: 'Signets' }, tabs: ['Plusieurs', 'onglets'], offline: 'Hors ligne · Sans compte' },
    cta: 'Télécharger pour Android',
    try: "Essayer l'application ici",
    close: 'Fermer',
    facts: ['Gratuite', 'Sans compte', 'Sans pub', 'Lecture hors ligne', 'Android 7.0+'],
  },
  // La page de démo : la vraie application dans la page, en KJV.
  demo: {
    meta: {
      title: "Essayer l'application Bible · dans votre navigateur",
      description: "La vraie application Bible dans votre navigateur, sur la version King James : onglets, accès rapide, recherche et surlignages. Rien n'est envoyé nulle part.",
    },
    title: "Essayer l'application",
    lead: "La vraie application, dans cette page, sur la version King James. Vos onglets et votre place sont retenus ici ; signets, surlignages et notes restent dans la page jusqu'à sa fermeture. Rien n'est envoyé nulle part.",
    start: 'Lancer la démo',
    loading: 'Démarrage de la démo…',
    back: 'Retour',
    home: 'Accueil',
    unavailable: "La démo n'est pas disponible dans cette version.",
    back: 'Bible',
    frame: "La démo de l'application Bible",
  },
  // The chapter rail beside the paged landing.
  rail: { label: 'Pages', study: 'Étude', prev: 'Précédent', next: 'Suivant' },
  steps: {
    tabs: {
      kicker: 'Onglets',
      title: 'Chaque passage reste ouvert.',
      body: 'Les onglets marchent comme ceux d’un navigateur : la Genèse dans l’un, un psaume dans l’autre, votre Bible anglaise dans un troisième. Chaque onglet garde sa version et sa place.',
    },
    goto: {
      kicker: 'Accès rapide',
      title: 'Tapez un verset. Vous y êtes.',
      body: 'Écrivez jn 3 16, ps 23 ou gn 1. L’accès rapide comprend les noms de livres abrégés, propose des suggestions pendant la saisie et vous mène droit au verset.',
    },
    highlights: {
      kicker: 'Surlignage',
      title: 'Un surlignage comme à l’encre.',
      body: 'Le pinceau passe sur les mots d’un trait doux et irrégulier, dans la couleur choisie depuis un tiroir coulissant. Signets et notes se placent dans la marge.',
    },
    parallel: {
      kicker: 'Lecture parallèle',
      title: 'Deux versions côte à côte.',
      body: 'Un appui long sur un verset le compare dans vos Bibles, puis ouvre l’une d’elles dans un panneau partagé pour lire les deux ensemble.',
    },
    search: {
      kicker: 'Recherche',
      title: 'Cherchez chaque mot.',
      body: 'La recherche plein texte se fait sur votre téléphone, dans toutes les Bibles installées.',
    },
    library: {
      kicker: 'Bibliothèque',
      title: 'Tout retrouver.',
      body: 'La Bibliothèque réunit vos signets, notes et surlignages au même endroit, filtrés par livre.',
    },
    offline: {
      kicker: 'Bibles hors ligne',
      title: 'Téléchargez une fois. Lisez partout.',
      body: 'Choisissez des Bibles dans des dépôts ouverts, comme un système Linux installe ses paquets, ou ajoutez le vôtre. Une fois sur votre téléphone, une Bible n’a plus besoin de connexion.',
    },
    styles: {
      kicker: 'Styles',
      title: 'À votre goût.',
      body: 'Classique, ou Crayon : un style dessiné à la main aux titres au pinceau.',
    },
    dark: {
      kicker: 'Styles',
      title: 'Clair ou sombre.',
      body: 'Lisez en clair ou en sombre, et réglez la taille du texte, l’interligne et la mise en forme des versets copiés.',
    },
    daily: {
      kicker: 'Verset du jour',
      title: 'Un verset chaque matin.',
      body: 'Le verset du jour vous attend dans l’app et arrive en notification à l’heure choisie.',
    },
    widget: {
      kicker: 'Verset du jour',
      title: 'Sur votre écran d’accueil.',
      body: 'Un widget d’écran d’accueil garde le verset du jour sous vos yeux.',
    },
  },
  goto: {
    label: 'Essayez l’accès rapide',
    placeholder: 'jean 3 16',
    hint: 'Un livre, un chapitre, un verset.',
    noMatch: 'Aucun livre ne correspond pour l’instant.',
    opens: 'Dans l’app, cela ouvre le passage.',
  },
  private: {
    title: 'Gratuite. Privée. À vous.',
    body: 'Sans compte, sans pub, sans statistiques, sans pistage. Vos notes, surlignages et signets restent sur votre téléphone.',
    sync: 'Vous les voulez aussi sur un autre téléphone ? La synchronisation Google Drive est là si vous l’activez, et vous pouvez exporter une sauvegarde à tout moment.',
    policy: 'Lire la politique de confidentialité (en anglais)',
  },
  download: {
    title: 'Installez Bible.',
    body: 'Un seul APK, tiré directement des versions publiques de l’app. Les mises à jour arrivent ensuite dans l’app.',
    cta: 'Télécharger l’APK',
    checksum: 'Somme de contrôle SHA-256',
    notes: 'Notes de version',
    howTitle: 'L’installer',
    how: [
      'Ouvrez cette page sur votre téléphone Android et téléchargez l’APK.',
      'Quand Android le demande, autorisez votre navigateur à installer des apps.',
      'Ouvrez le fichier et touchez Installer.',
    ],
    requires: 'Nécessite Android 7.0 ou plus récent.',
  },
  footer: {
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    releases: 'Toutes les versions',
    label: 'Liens du site',
  },
  alt: {
    tabs: 'Le lecteur avec trois onglets ouverts',
    goto: 'L’accès rapide ouvert, avec des suggestions pour une référence tapée',
    reader: 'Un chapitre avec des surlignages au pinceau, un signet et une note',
    parallel: 'Deux versions de la Bible dans un panneau partagé',
    search: 'Des résultats de recherche pour un mot',
    library: 'La Bibliothèque avec signets, notes et surlignages',
    downloads: 'La liste des Bibles à télécharger',
    'reader-dark': 'Le lecteur en mode sombre',
    'reader-crayon': 'Le lecteur dans le style Crayon dessiné à la main',
    'daily-verse': 'La page du verset du jour',
    widget: 'Le widget du verset du jour sur un écran d’accueil Android',
  },
};

export default fr;
