// Every claim here is a shipped feature (the app's CHANGELOG) or stated in the legal pages.
export default {
  lang: 'en',
  meta: {
    title: 'Bible · Tabs, quick go-to and ink highlights, free for Android',
    description:
      'A free Android Bible reader by Tout est accompli: passages in tabs, type a verse to jump there, brush highlights, offline Bibles. No account, no ads, no tracking.',
  },
  nav: { download: 'Download', switchLabel: 'Français', switchHref: '/fr/', phone3d: '3D phone' },
  // Scripture set as display type. KJV and Louis Segond 1910, both public domain and both in the app.
  verses: {
    lamp: { before: 'Thy word is a ', mark: 'lamp unto my feet', after: ', and a light unto my path.', ref: 'Psalm 119:105' },
  },
  hero: {
    by: 'by Tout est accompli',
    title: { before: 'The Bible you ', mark: 'want to read' },
    lead: 'Every feature is designed to make reading and studying the Bible smooth and enjoyable.',
    cards: { gotoLabel: 'Quick go-to', goto: 'jh116', gotoHits: ['John 11:6', 'John 1:16'], data: { title: 'Save your data', local: 'On this phone', drive: 'Google Drive' }, study: { highlight: 'Highlights', note: 'Notes', bookmark: 'Bookmarks' }, tabs: ['Multiple', 'tabs'], offline: 'Reads offline · No account' },
    cta: 'Download for Android',
    try: 'Try the app here',
    close: 'Close',
    facts: ['Free', 'No account', 'No ads', 'Reads offline', 'Android 7.0+'],
  },
  // The demo page: the real app in the page, on KJV (never says where the app's source lives).
  demo: {
    meta: {
      title: 'Try the Bible app · in your browser',
      description: 'The real Bible app running in your browser on the King James Version: tabs, quick go-to, search and highlights. Nothing is sent anywhere.',
    },
    title: 'Try the app',
    lead: 'The real app, running in this page on the King James Version. Your tabs and place are remembered here; bookmarks, highlights and notes stay in the page until you close it. Nothing is sent anywhere.',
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
      title: 'Highlights that look like ink.',
      body: 'The brush paints over the words with a soft, uneven stroke, in the colour you pick from a sliding drawer. Bookmarks and notes sit right in the margin.',
    },
    parallel: {
      kicker: 'Parallel reading',
      title: 'Read two versions side by side.',
      body: 'Long-press a verse to compare it across your Bibles, then open one in a split panel and read both together.',
    },
    search: {
      kicker: 'Search',
      title: 'Search every word.',
      body: 'Full-text search runs on your phone, across every Bible you have installed.',
    },
    library: {
      kicker: 'Library',
      title: 'Find it all again.',
      body: 'The Library gathers your bookmarks, notes and highlights in one place, filtered by book.',
    },
    offline: {
      kicker: 'Offline Bibles',
      title: 'Download once. Read anywhere.',
      body: 'Pick Bibles from open repositories, the way a Linux system installs packages, or add your own. Once a Bible is on your phone, it needs no connection.',
    },
    styles: {
      kicker: 'Styles',
      title: 'Make it yours.',
      body: 'Classic, or Crayon: a hand-drawn style with brush titles.',
    },
    dark: {
      kicker: 'Styles',
      title: 'Light or dark.',
      body: 'Read in light or dark, and set the font size, the line height, and how copied verses are formatted.',
    },
    daily: {
      kicker: 'Daily verse',
      title: 'A verse for every morning.',
      body: 'The daily verse waits in the app and arrives as a notification at the time you choose.',
    },
    widget: {
      kicker: 'Daily verse',
      title: 'On your home screen.',
      body: 'A home-screen widget keeps the day’s verse in sight.',
    },
  },
  goto: {
    label: 'Try quick go-to',
    placeholder: 'john 3 16',
    hint: 'A book, a chapter, a verse.',
    noMatch: 'No book matches that yet.',
    opens: 'In the app, this opens the passage.',
  },
  private: {
    title: 'Free. Private. Yours.',
    body: 'No account, no ads, no analytics, no tracking. Your notes, highlights and bookmarks stay on your phone.',
    sync: 'Want them on another phone too? Google Drive sync is there if you turn it on, and you can export a backup file anytime.',
    policy: 'Read the privacy policy',
  },
  download: {
    title: 'Get Bible.',
    body: 'One APK, straight from the app’s public releases. Updates then arrive inside the app.',
    cta: 'Download the APK',
    checksum: 'SHA-256 checksum',
    notes: 'Release notes',
    howTitle: 'Installing it',
    how: [
      'Open this page on your Android phone and download the APK.',
      'When Android asks, allow your browser to install apps.',
      'Open the file and tap Install.',
    ],
    requires: 'Requires Android 7.0 or later.',
  },
  footer: {
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    releases: 'All releases',
    label: 'Site links',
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
