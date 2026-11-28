// The 66 books: English name, French name, chapter count, extra short names people type.
export type Book = [en: string, fr: string, chapters: number, short: string[]];

export const books: Book[] = [
  ['Genesis', 'Genèse', 50, ['gn', 'gen']],
  ['Exodus', 'Exode', 40, ['ex', 'exo']],
  ['Leviticus', 'Lévitique', 27, ['lv', 'lev']],
  ['Numbers', 'Nombres', 36, ['nb', 'num']],
  ['Deuteronomy', 'Deutéronome', 34, ['dt', 'deut']],
  ['Joshua', 'Josué', 24, ['jos', 'josh']],
  ['Judges', 'Juges', 21, ['jg', 'judg']],
  ['Ruth', 'Ruth', 4, ['rt']],
  ['1 Samuel', '1 Samuel', 31, ['1s', '1sam']],
  ['2 Samuel', '2 Samuel', 24, ['2s', '2sam']],
  ['1 Kings', '1 Rois', 22, ['1r', '1ki']],
  ['2 Kings', '2 Rois', 25, ['2r', '2ki']],
  ['1 Chronicles', '1 Chroniques', 29, ['1ch', '1chr']],
  ['2 Chronicles', '2 Chroniques', 36, ['2ch', '2chr']],
  ['Ezra', 'Esdras', 10, ['esd', 'ezr']],
  ['Nehemiah', 'Néhémie', 13, ['ne', 'neh']],
  ['Esther', 'Esther', 10, ['est']],
  ['Job', 'Job', 42, ['jb']],
  ['Psalms', 'Psaumes', 150, ['ps', 'psa']],
  ['Proverbs', 'Proverbes', 31, ['pr', 'prov']],
  ['Ecclesiastes', 'Ecclésiaste', 12, ['ec', 'eccl', 'qo']],
  ['Song of Songs', 'Cantique des cantiques', 8, ['ct', 'song', 'sg']],
  ['Isaiah', 'Ésaïe', 66, ['es', 'is', 'isa']],
  ['Jeremiah', 'Jérémie', 52, ['jr', 'jer']],
  ['Lamentations', 'Lamentations', 5, ['lm', 'lam']],
  ['Ezekiel', 'Ézéchiel', 48, ['ez', 'ezk']],
  ['Daniel', 'Daniel', 12, ['dn', 'dan']],
  ['Hosea', 'Osée', 14, ['os', 'hos']],
  ['Joel', 'Joël', 3, ['jl']],
  ['Amos', 'Amos', 9, ['am']],
  ['Obadiah', 'Abdias', 1, ['ab', 'ob']],
  ['Jonah', 'Jonas', 4, ['jon']],
  ['Micah', 'Michée', 7, ['mi', 'mic']],
  ['Nahum', 'Nahoum', 3, ['na']],
  ['Habakkuk', 'Habaquq', 3, ['ha', 'hab']],
  ['Zephaniah', 'Sophonie', 3, ['so', 'zep']],
  ['Haggai', 'Aggée', 2, ['ag', 'hag']],
  ['Zechariah', 'Zacharie', 14, ['za', 'zec']],
  ['Malachi', 'Malachie', 4, ['ml', 'mal']],
  ['Matthew', 'Matthieu', 28, ['mt', 'matt']],
  ['Mark', 'Marc', 16, ['mc', 'mk']],
  ['Luke', 'Luc', 24, ['lc', 'lk']],
  ['John', 'Jean', 21, ['jn', 'jhn']],
  ['Acts', 'Actes', 28, ['ac']],
  ['Romans', 'Romains', 16, ['rm', 'rom']],
  ['1 Corinthians', '1 Corinthiens', 16, ['1co', '1cor']],
  ['2 Corinthians', '2 Corinthiens', 13, ['2co', '2cor']],
  ['Galatians', 'Galates', 6, ['ga', 'gal']],
  ['Ephesians', 'Éphésiens', 6, ['ep', 'eph']],
  ['Philippians', 'Philippiens', 4, ['ph', 'phil']],
  ['Colossians', 'Colossiens', 4, ['col']],
  ['1 Thessalonians', '1 Thessaloniciens', 5, ['1th', '1thess']],
  ['2 Thessalonians', '2 Thessaloniciens', 3, ['2th', '2thess']],
  ['1 Timothy', '1 Timothée', 6, ['1tm', '1tim']],
  ['2 Timothy', '2 Timothée', 4, ['2tm', '2tim']],
  ['Titus', 'Tite', 3, ['tt', 'tit']],
  ['Philemon', 'Philémon', 1, ['phm']],
  ['Hebrews', 'Hébreux', 13, ['he', 'heb']],
  ['James', 'Jacques', 5, ['jc', 'jas']],
  ['1 Peter', '1 Pierre', 5, ['1p', '1pet']],
  ['2 Peter', '2 Pierre', 3, ['2p', '2pet']],
  ['1 John', '1 Jean', 5, ['1jn']],
  ['2 John', '2 Jean', 1, ['2jn']],
  ['3 John', '3 Jean', 1, ['3jn']],
  ['Jude', 'Jude', 1, ['jud']],
  ['Revelation', 'Apocalypse', 22, ['ap', 'rev', 'rv']],
];

const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

export type Suggestion = { name: string; chapter?: number; verse?: number; chapters: number };

/** "jn 3 16", "1 co 13", "ps23:1" → up to 4 matching references, best first. */
export function suggest(query: string, lang: 'en' | 'fr'): Suggestion[] {
  const m = query.trim().match(/^([1-3]?\s*[^\d\s:.,]+)\s*(\d+)?\s*[\s:.,]?\s*(\d+)?/i);
  if (!m) return [];
  const key = norm(m[1]);
  const chapter = m[2] ? Number(m[2]) : undefined;
  const verse = m[3] ? Number(m[3]) : undefined;
  const scored: [number, Book][] = [];
  for (const b of books) {
    const own = norm(lang === 'fr' ? b[1] : b[0]);
    const other = norm(lang === 'fr' ? b[0] : b[1]);
    // Exact short name beats a prefix of this language's name, which beats the other language.
    const score = b[3].includes(key) ? 0 : own.startsWith(key) ? 1 : other.startsWith(key) ? 2 : -1;
    if (score >= 0) scored.push([score, b]);
  }
  return scored
    .sort((a, b) => a[0] - b[0])
    .slice(0, 4)
    .map(([, b]) => ({ name: lang === 'fr' ? b[1] : b[0], chapter, verse, chapters: b[2] }));
}
