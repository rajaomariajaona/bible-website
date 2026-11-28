// Self-check for the go-to parser: `node src/scripts/books.test.ts`.
import assert from 'node:assert/strict';
import { suggest } from './books.ts';

assert.deepEqual(suggest('jn 3 16', 'en')[0], { name: 'John', chapter: 3, verse: 16, chapters: 21 });
assert.equal(suggest('jn 3 16', 'fr')[0].name, 'Jean');
assert.equal(suggest('ps23:1', 'en')[0].name, 'Psalms');
assert.equal(suggest('ps23:1', 'en')[0].verse, 1);
assert.equal(suggest('1 co 13', 'en')[0].name, '1 Corinthians');
assert.equal(suggest('gen', 'fr')[0].name, 'Genèse');
assert.equal(suggest('esa', 'fr')[0].name, 'Ésaïe');
assert.equal(suggest('zzz', 'en').length, 0);
assert.equal(suggest('', 'en').length, 0);
console.log('ok: go-to parser');
