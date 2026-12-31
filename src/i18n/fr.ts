import type en from './en';

// Same keys as en.ts. Every claim is a shipped feature or stated in the legal pages.
const fr: typeof en = {
  lang: 'fr',
  meta: {
    title: 'Bible par Tout est accompli · Bible gratuite pour Android',
    description:
      'Une Bible gratuite pour Android, par Tout est accompli : des passages en onglets, tapez un verset pour y aller, un surlignage au pinceau, des Bibles hors ligne. Sans compte, sans pub, sans pistage dans l’app.',
  },
  nav: { download: 'Télécharger', switchLabel: 'English', switchHref: '/', phone3d: 'Téléphone 3D' },
  verses: {
    coworkers: { before: 'Car nous sommes ', mark: 'ouvriers avec Dieu', after: '.', ref: '1 Corinthiens 3:9' },
  },
  about: {
    title: 'Tout est accompli',
    body: 'Tout est accompli est un groupe de collaborateurs de Christ, appelés à annoncer l’Évangile, à manifester la puissance du Royaume de Dieu et à équiper les saints pour l’œuvre du ministère, jusqu’à ce qu’ils parviennent à la maturité en Christ.',
    more: { label: 'Visiter notre site', href: 'https://tout-est-accompli.site/' },
  },
  hero: {
    by: 'par Tout est accompli',
    title: { before: 'La Bible que vous ', mark: 'aurez envie de lire' },
    lead: 'Chaque fonctionnalité est pensée pour rendre la lecture et l’étude de la Bible fluides et agréables.',
    cards: { gotoLabel: 'Accès rapide', goto: 'jh116', gotoHits: ['Jean 11:6', 'Jean 1:16'], data: { title: 'Gardez vos données', local: 'Sur ce téléphone', drive: 'Google Drive' }, study: { highlight: 'Surlignages', note: 'Notes', bookmark: 'Signets' }, tabs: ['Plusieurs', 'onglets'], offline: 'Hors ligne · Sans compte' },
    try: "Essayer l'application ici",
    close: 'Fermer',
    facts: ['Gratuite', 'Sans compte', 'Sans pub', 'Lecture hors ligne', 'Android 7.0+'],
  },
  // La page de démo : la vraie application dans la page, en KJV.
  demo: {
    meta: {
      title: "Essayer l'application Bible · dans votre navigateur",
      description: "La vraie application Bible dans votre navigateur, sur la version King James : onglets, accès rapide, recherche et surlignages. Ce que vous y faites reste dans votre navigateur.",
    },
    title: "Essayer l'application",
    lead: "La vraie application, dans cette page, sur la version King James. Vos onglets, votre place, vos signets, surlignages et notes sont gardés dans ce navigateur et ne sont envoyés nulle part.",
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
      title: 'Surligner comme sur le papier.',
      body: 'Marquez les versets qui vous parlent, pour les retrouver. Donnez à chaque thème sa couleur, une pour les promesses, une autre pour la prière, et le fil de votre lecture se voit d’un coup d’œil.',
    },
    parallel: {
      kicker: 'Lecture parallèle',
      title: 'Deux versions côte à côte.',
      body: 'Parfois, une autre version parle davantage à votre cœur. Un appui long sur un verset le compare dans vos Bibles, puis ouvre l’une d’elles dans un panneau partagé : les deux défilent ensemble, verset par verset.',
    },
    search: {
      kicker: 'Recherche',
      title: 'Cherchez chaque mot.',
      body: 'Un assistant IA peut aussi retrouver un passage, mais certains moments demandent d’être complètement déconnecté. Nous avons donc conçu une recherche complète qui tourne sur votre téléphone, dans chaque mot de toutes vos Bibles installées.',
    },
    library: {
      kicker: 'Bibliothèque',
      title: 'Tout retrouver.',
      body: 'La Bibliothèque réunit vos signets, notes et surlignages au même endroit, filtrés par livre.',
    },
    offline: {
      kicker: 'Bibles hors ligne',
      title: 'Téléchargez une fois. Lisez partout.',
      body: 'Choisissez les Bibles que vous voulez et téléchargez-les une fois : elles se lisent ensuite sans connexion, où que vous soyez. Vous publiez une version de la Bible et souhaitez la voir dans l’application ? Écrivez-nous.',
      more: { label: 'Nous contacter', href: 'https://tout-est-accompli.site/#contact' },
    },
    styles: {
      kicker: 'Styles',
      title: 'À votre goût.',
      body: 'Deux thèmes au choix, le Classique épuré ou le Crayon dessiné à la main, et plusieurs polices, pour que chaque page se lise comme vous l’aimez.',
    },
    dark: {
      kicker: 'Styles',
      title: 'Clair ou sombre.',
      body: 'Lisez en clair ou en sombre, et réglez la taille du texte, l’interligne et la mise en forme des versets copiés.',
    },
    daily: {
      kicker: 'Verset du jour',
      title: 'Un verset chaque matin.',
      body: 'Lisez le verset du jour là où ça vous convient : dans l’app, sur un widget d’écran d’accueil, ou en notification à l’heure choisie.',
    },
    widget: {
      kicker: 'Verset du jour',
      title: 'Sur votre écran d’accueil.',
      body: 'Lisez le verset du jour là où ça vous convient : dans l’app, sur un widget d’écran d’accueil, ou en notification à l’heure choisie.',
    },
  },
  goto: {
    label: 'Essayez l’accès rapide',
    placeholder: 'jean 3 16',
    hint: 'Un livre, un chapitre, un verset.',
    noMatch: 'Aucun livre ne correspond pour l’instant.',
    opens: 'Dans l’app, cela ouvre le passage.',
  },
  download: {
    title: 'Installez Bible.',
    body: 'Gratuite sur Google Play, qui la garde aussi à jour. Vous pouvez aussi télécharger l’APK depuis GitHub.',
    cta: 'Disponible sur Google Play',
    github: 'Télécharger depuis GitHub',
    early: {
      body: 'Gratuite. En accès anticipé sur Google Play : contactez-nous, ou téléchargez l’APK depuis GitHub.',
      cta: 'Accès anticipé Google Play (nous contacter)',
      how: [
        'Sur Android, touchez « Télécharger depuis GitHub ».',
        'Autorisez l’installation d’apps si Android le demande.',
        'Ouvrez le fichier et touchez Installer.',
      ],
    },
    notes: 'Notes de version',
    qrAlt: 'Code QR vers Bible sur Google Play',
    scan: 'Scannez le code QR avec votre téléphone Android.',
    howTitle: 'L’installer',
    how: [
      'Touchez « Disponible sur Google Play ».',
      'Sur la page Google Play, touchez Installer, puis Ouvrir.',
    ],
    requires: 'Nécessite Android 7.0 ou plus récent.',
  },
  footer: {
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    releases: 'Toutes les versions',
    label: 'Liens du site',
  },
  cookies: {
    text: 'Acceptez-vous des cookies pour nous aider à comprendre comment ce site est utilisé ? Sans eux, nous comptons les visites sans vous reconnaître. L’app, elle, ne suit rien.',
    yes: 'Accepter',
    no: 'Refuser',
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
