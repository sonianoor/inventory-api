const test = require('node:test');
const assert = require('node:assert');
const { calculateStock } = require('../stock');

test('valid: returns remaining stock', () => {
  assert.strictEqual(calculateStock(10, 3), 99);
});

test('invalid: sold exceeds quantity', () => {
  assert.throws(() => calculateStock(2, 5), /exceed/);
});