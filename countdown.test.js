// Run with: node countdown.test.js
const assert = require('node:assert');
globalThis.window = {};
require('./countdown.js');
require('./inspirations.js');
const { ageOn, countdownRows, parseDateOnly } = window.CountdownLogic;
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
// Inspiration: uses the current age, stays the same all day, changes the next day, and can be turned off.
const inspiration = (birthday, showInspiration, ...date) =>
  countdownRows({ ...data, birthday, showInspiration, milestones: [], order: ['birthday'] }, new Date(...date), facts)[0].inspiration;
const morning = inspiration('2000-06-15', true, 2025, 5, 14, 0, 1);
assert.match(morning.text, /^At 24, /);
assert.deepStrictEqual(inspiration('2000-06-15', true, 2025, 5, 14, 23, 59), morning);
assert.notDeepStrictEqual(inspiration('2000-06-15', true, 2025, 5, 13), morning);
assert.match(inspiration('2000-06-15', true, 2025, 5, 15).text, /^At 25, /, 'switches on the birthday');
assert.strictEqual(inspiration('2000-06-15', false, 2025, 5, 14), null);
assert.strictEqual(inspiration('1950-06-15', true, 2025, 5, 14), null, 'no facts for this age');

const perAge = {};
facts.forEach((fact) => {
  assert.ok(parseDateOnly(fact.born) && parseDateOnly(fact.date), `bad date: ${fact.name}`);
  assert.ok(fact.name && fact.text && fact.url.startsWith('https://en.wikipedia.org/wiki/'), `incomplete: ${fact.name}`);
  const age = ageOn(fact.born, fact.date);
  perAge[age] = (perAge[age] || 0) + 1;
});
const expected = Object.fromEntries(Array.from({ length: 25 }, (_, index) => [index + 16, 7]));
assert.deepStrictEqual(perAge, expected, '7 facts for every age from 16 to 40');
console.log('ok');
