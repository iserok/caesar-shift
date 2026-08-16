import test from 'node:test';
import assert from 'node:assert/strict';
import { detectAlphabet, shiftText } from '../src/caesar.ts';

test('shifts latin letters and preserves punctuation', () => {
  assert.equal(shiftText('Hello, World!', 3), 'Khoor, Zruog!');
});

test('decodes by reversing the shift', () => {
  assert.equal(shiftText('Khoor, Zruog!', 3, { decode: true }), 'Hello, World!');
});

test('detects the dominant alphabet', () => {
  assert.equal(detectAlphabet('Hello'), 'latin');
  assert.equal(detectAlphabet('Привет'), 'cyrillic');
  assert.equal(detectAlphabet('Γειά'), 'greek');
  assert.equal(detectAlphabet('12345'), null);
});

test('uses an explicit alphabet for mixed text', () => {
  assert.equal(shiftText('abc АБВ', 1, { alphabet: 'latin' }), 'bcd АБВ');
});

test('normalizes large and negative shifts', () => {
  assert.equal(shiftText('abc', 29), 'def');
  assert.equal(shiftText('abc', -1), 'zab');
});

test('rejects non-integer shifts', () => {
  assert.throws(() => shiftText('abc', 1.5), /integer/);
});
