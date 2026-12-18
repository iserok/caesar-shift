import test from 'node:test';
import assert from 'node:assert/strict';
import { detectAlphabet, shiftText } from '../src/caesar.ts';

test('returns text unchanged when no letters are present', () => {
  assert.equal(shiftText('12345 !?', 7), '12345 !?');
});

test('keeps case for cyrillic and greek text', () => {
  assert.equal(shiftText('Привет', 1), 'Рсйгёу');
  assert.equal(shiftText('αβγ', 1), 'βγδ');
});

test('detects the alphabet with the most letters', () => {
  assert.equal(detectAlphabet('abc Привет'), 'cyrillic');
});
