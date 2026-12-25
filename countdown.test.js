// Run with: node countdown.test.js
const assert = require('node:assert');
const { existsSync } = require('node:fs');
globalThis.window = {};
require('./countdown.js');
require('./inspirations.js');
const { factAge, countdownRows, parseDateOnly } = window.CountdownLogic;
const facts = window.CountdownInspirations;

const data = {
  birthday: '2000-02-29',
  birthdayEnabled: true,
  showInspiration: false,
  milestones: [
    { id: 'a', title: 'Trip', subtitle: 'Pack', date: '2025-01-31', time: '12:00' },
    { id: 'bad', title: 'Broken', subtitle: '', date: 'nope', time: '' }
  ],
  order: ['a', 'birthday', 'bad']
};
const rows = (...date) => countdownRows(data, new Date(...date), []);

assert.deepStrictEqual(rows(2025, 0, 30, 11, 59, 59), [
  { value: '1 : 00 : 00 : 01', title: 'Trip', support: 'Pack' },
  { value: '28 : 12 : 00 : 01', title: '', support: 'Until I turn 25 years old', inspiration: null }
]);
assert.strictEqual(rows(2025, 0, 31, 12)[0].value, 'This milestone has arrived.');
assert.strictEqual(rows(2025, 0, 31, 23, 59, 59)[0].title, 'Trip');
assert.strictEqual(rows(2025, 1, 1)[0].title, '', 'arrived milestone is hidden the next day');
assert.deepStrictEqual(countdownRows({ ...data, birthdayEnabled: false }, new Date(2025, 1, 1), []), []);
// Inspiration: same all day, changes the next day, someone younger every third day, and can be turned off.
const inspiration = (birthday, showInspiration, ...date) =>
  countdownRows({ ...data, birthday, showInspiration, milestones: [], order: ['birthday'] }, new Date(...date), facts)[0].inspiration;
const morning = inspiration('2000-06-15', true, 2025, 5, 14, 0, 1);
assert.deepStrictEqual(inspiration('2000-06-15', true, 2025, 5, 14, 23, 59), morning);
assert.notDeepStrictEqual(inspiration('2000-06-15', true, 2025, 5, 13), morning);
assert.strictEqual(inspiration('2000-06-15', false, 2025, 5, 14), null);
assert.strictEqual(inspiration('2015-06-15', true, 2025, 5, 14), null, 'nobody that young in the list');
const shownAges = (birthday, start, days) =>
  Array.from({ length: days }, (_, day) => factAge(inspiration(birthday, true, 2025, 5, start + day)));
const twoMonths = shownAges('2000-01-01', 1, 60);
assert.strictEqual(twoMonths.filter((age) => age === 25).length, 40, 'own age two days out of three');
assert.strictEqual(twoMonths.filter((age) => age < 25).length, 20, 'someone younger every third day');
assert.ok(new Set(twoMonths).size > 8, 'younger days cover many ages');
assert.ok(!shownAges('2000-06-15', 12, 3).includes(25) && shownAges('2000-06-15', 15, 3).includes(25), 'switches on the birthday');
const afterSkips = (inspirationSkips, day) => countdownRows({ ...data, birthday: '2000-01-01', showInspiration: true, inspirationSkips }, new Date(2025, 5, day), facts)
  .find((row) => row.inspiration).inspiration;
for (let skips = 0; skips < 40; skips += 1) {
  assert.notStrictEqual(afterSkips(skips + 1, 1).name, afterSkips(skips, 1).name, 'refresh shows someone else');
  assert.ok(factAge(afterSkips(skips, 1)) <= 25, 'refresh never shows someone older');
}
assert.notStrictEqual(afterSkips(3, 2).name, afterSkips(3, 1).name, 'the next day still brings a new one after refreshing');
assert.ok(shownAges('1950-01-01', 1, 6).every((age) => age <= 40), 'older than the list still gets a fact');

const perAge = {};
facts.forEach((fact) => {
  assert.ok((fact.age || parseDateOnly(fact.born)) && parseDateOnly(fact.date), `bad date: ${fact.name}`);
  assert.ok(fact.name && fact.text && fact.url.startsWith('https://'), `incomplete: ${fact.name}`);
  if (fact.image) {
    assert.ok(existsSync(`${__dirname}/images/${fact.image}`), `missing picture: ${fact.name}`);
    assert.ok(fact.credit && fact.creditUrl.startsWith('https://'), `missing photo credit: ${fact.name}`);
  }
  const age = factAge(fact);
  perAge[age] = (perAge[age] || 0) + 1;
});
for (let age = 13; age <= 40; age += 1) assert.ok(perAge[age] >= 7, `fewer than 7 facts for age ${age}`);

// Refreshing only writes its own key, and a count saved by an older version still applies until then.
require('./shared-storage.js');
const stored = { countdownData: { birthday: '2000-01-01', inspirationSkips: 4 } };
globalThis.chrome = { runtime: {}, storage: { local: {
  get: (keys, done) => done(structuredClone(stored)),
  set: async (values) => { Object.assign(stored, values); }
} } };
(async () => {
  const { get, saveSkips } = window.CountdownStorage;
  assert.strictEqual((await get()).inspirationSkips, 4);
  await saveSkips(5);
  assert.strictEqual((await get()).inspirationSkips, 5);
  assert.deepStrictEqual(stored.countdownData, { birthday: '2000-01-01', inspirationSkips: 4 }, 'refresh leaves countdown data alone');
  console.log('ok');
})();
