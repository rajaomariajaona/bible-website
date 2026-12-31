// Every claim here is a shipped feature (the app's CHANGELOG) or stated in the legal pages.
export default {
  lang: 'en',
  meta: {
    title: 'Bible by Tout est accompli · Free Bible app for Android',
    description:
      'A free Android Bible reader by Tout est accompli: passages in tabs, type a verse to jump there, brush highlights, offline Bibles. No account, no ads, no tracking in the app.',
  },
  nav: { download: 'Download', switchLabel: 'Français', switchHref: '/fr/', phone3d: '3D phone' },
  // Scripture set as display type. KJV and Louis Segond 1910, both public domain and both in the app.
  verses: {
    coworkers: { before: 'For we are ', mark: 'labourers together with God', after: '.', ref: '1 Corinthians 3:9' },
  },
  // Tout est accompli's own statement of who they are.
  about: {
    title: 'Tout est accompli',
    body: 'Tout est accompli is a group of co-labourers with Christ, called to proclaim the Gospel, to manifest the power of the Kingdom of God, and to equip the saints for the work of the ministry, until they reach maturity in Christ.',
    more: { label: 'Visit our website', href: 'https://tout-est-accompli.site/en/' },
  },
  hero: {
    by: 'by Tout est accompli',
    title: { before: 'The Bible you ', mark: 'want to read' },
    lead: 'Every feature is designed to make reading and studying the Bible smooth and enjoyable.',
    cards: { gotoLabel: 'Quick go-to', goto: 'jh116', gotoHits: ['John 11:6', 'John 1:16'], data: { title: 'Save your data', local: 'On this phone', drive: 'Google Drive' }, study: { highlight: 'Highlights', note: 'Notes', bookmark: 'Bookmarks' }, tabs: ['Multiple', 'tabs'], offline: 'Reads offline · No account' },
    try: 'Try the app here',
    close: 'Close',
    facts: ['Free', 'No account', 'No ads', 'Reads offline', 'Android 7.0+'],
  },
  // The demo page: the real app in the page, on KJV (never says where the app's source lives).
  demo: {
    meta: {
      title: 'Try the Bible app · in your browser',
      description: 'The real Bible app running in your browser on the King James Version: tabs, quick go-to, search and highlights. What you do in it stays in your browser.',
    },
    title: 'Try the app',
    lead: 'The real app, running in this page on the King James Version. Your tabs, place, bookmarks, highlights and notes are kept in this browser and sent nowhere.',
    start: 'Start the demo',
    loading: 'Starting the demo…',
    back: 'Back',
    home: 'Home',
    unavailable: 'The demo is not available in this build.',
    back: 'Bible',
    frame: 'The Bible app demo',
  },
  // The chapter rail beside the paged landing.
  rail: { label: 'Pages', study: 'Study', prev: 'Previous', next: 'Next' },
  steps: {
    tabs: {
      kicker: 'Tabs',
      title: 'Keep every passage open.',
      body: 'Tabs work like a browser’s: Genesis in one, a Psalm in another, your French Bible in a third. Each tab keeps its version and its place.',
    },
    goto: {
      kicker: 'Quick go-to',
      title: 'Type a verse. You’re there.',
      body: 'Write jn 3 16, ps 23 or gn 1. Quick go-to understands short book names, suggests as you type, and takes you straight to the verse.',
    },
    highlights: {
      kicker: 'Highlights',
      title: 'Highlights, like on paper.',
      body: 'Mark the verses that speak to you, so you can find them again. Give each theme its own colour, one for promises, another for prayer, and the threads of your reading show at a glance.',
    },
    parallel: {
      kicker: 'Parallel reading',
      title: 'Read two versions side by side.',
      body: 'Sometimes another version speaks more to your heart. Long-press a verse to compare it across your Bibles, then open one in a split panel: both scroll together, verse by verse.',
    },
    search: {
      kicker: 'Search',
      title: 'Search every word.',
      body: 'An AI assistant can find a passage too, but some moments call for being fully offline. So we built a complete search that runs on your phone, across every word of every Bible you have installed.',
    },
    library: {
      kicker: 'Library',
      title: 'Find it all again.',
      body: 'The Library gathers your bookmarks, notes and highlights in one place, filtered by book.',
    },
    offline: {
      kicker: 'Offline Bibles',
      title: 'Download once. Read anywhere.',
      body: 'Pick the Bibles you want and download them once: from then on they read without any connection, wherever you are. Publish a Bible version and want it in the app? Get in touch with us.',
      more: { label: 'Contact us', href: 'https://tout-est-accompli.site/en/#contact' },
    },
    styles: {
      kicker: 'Styles',
      title: 'Make it yours.',
      body: 'Two themes to choose from, the clean Classic or the hand-drawn Crayon, and several fonts, so every page reads the way you like.',
    },
    dark: {
      kicker: 'Styles',
      title: 'Light or dark.',
      body: 'Read in light or dark, and set the font size, the line height, and how copied verses are formatted.',
    },
    daily: {
      kicker: 'Daily verse',
      title: 'A verse for every morning.',
      body: 'Read the daily verse wherever suits you: in the app, on a home screen widget, or as a notification at the time you choose.',
    },
    widget: {
      kicker: 'Daily verse',
      title: 'On your home screen.',
      body: 'Read the daily verse wherever suits you: in the app, on a home screen widget, or as a notification at the time you choose.',
    },
  },
  goto: {
    label: 'Try quick go-to',
    placeholder: 'john 3 16',
    hint: 'A book, a chapter, a verse.',
    noMatch: 'No book matches that yet.',
    opens: 'In the app, this opens the passage.',
  },
  download: {
    title: 'Get Bible.',
    body: 'Free on Google Play, which also keeps it up to date. You can also download the APK from GitHub.',
    cta: 'Get it on Google Play',
    github: 'Download from GitHub',
    // Shown instead while the Google Play listing is in early access (EARLY_ACCESS).
    early: {
      body: 'Free. The app is in early access on Google Play: contact us to join, or download the APK from GitHub.',
      cta: 'Google Play early access (contact us)',
      how: [
        'On your Android phone, tap “Download from GitHub”.',
        'When Android asks, allow your browser to install apps.',
        'Open the file and tap Install.',
      ],
    },
    notes: 'Release notes',
    qrAlt: 'QR code to Bible on Google Play',
    // Replaces the first step on wide screens, where the QR code shows.
    scan: 'Scan the QR code with your Android phone.',
    howTitle: 'Installing it',
    how: [
      'Tap “Get it on Google Play”.',
      'On the Google Play page, tap Install, then Open.',
    ],
    requires: 'Requires Android 7.0 or later.',
  },
  footer: {
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    releases: 'All releases',
    label: 'Site links',
  },
  cookies: {
    text: 'Do you accept cookies, to help us see how this website is used? Without them, we count visits without recognising you. The app itself tracks nothing.',
    yes: 'Accept',
    no: 'Decline',
  },
  alt: {
    tabs: 'The reader with three tabs open',
    goto: 'Quick go-to open, with suggestions for a typed reference',
    reader: 'A chapter with brush highlights, a bookmark and a note marker',
    parallel: 'Two Bible versions in a split panel',
    search: 'Search results for a word',
    library: 'The Library with bookmarks, notes and highlights',
    downloads: 'The list of Bibles to download',
    'reader-dark': 'The reader in dark mode',
    'reader-crayon': 'The reader in the hand-drawn Crayon style',
    'daily-verse': 'The daily verse page',
    widget: 'The daily verse widget on an Android home screen',
  } as Record<string, string>,
};
