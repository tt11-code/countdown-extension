// Run with: node countdown.test.js
const assert = require('node:assert');
globalThis.window = {};
require('./countdown.js');
const { countdownRows } = window.CountdownLogic;

const data = {
  birthday: '2000-02-29',
  birthdayEnabled: true,
  milestones: [
    { id: 'a', title: 'Trip', subtitle: 'Pack', date: '2025-01-31', time: '12:00' },
    { id: 'bad', title: 'Broken', subtitle: '', date: 'nope', time: '' }
  ],
  order: ['a', 'birthday', 'bad']
};
const rows = (...date) => countdownRows(data, new Date(...date));

assert.deepStrictEqual(rows(2025, 0, 30, 11, 59, 59), [
  { value: '1 : 00 : 00 : 01', title: 'Trip', support: 'Pack' },
  { value: '28 : 12 : 00 : 01', title: '', support: 'Until I turn 25 years old' }
]);
assert.strictEqual(rows(2025, 0, 31, 12)[0].value, 'This milestone has arrived.');
assert.strictEqual(rows(2025, 0, 31, 23, 59, 59)[0].title, 'Trip');
assert.strictEqual(rows(2025, 1, 1)[0].title, '', 'arrived milestone is hidden the next day');
assert.deepStrictEqual(countdownRows({ ...data, birthdayEnabled: false }, new Date(2025, 1, 1)), []);
console.log('ok');
