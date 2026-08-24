import test from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs } from '../src/cli.ts';

test('parses text with default options', () => {
  const options = parseArgs(['Hello']);
  assert.equal(options.text, 'Hello');
  assert.equal(options.shift, 3);
  assert.equal(options.decode, false);
  assert.equal(options.alphabet, 'auto');
  assert.equal(options.help, false);
});

test('parses flags before or after text', () => {
  const options = parseArgs(['--decode', '--shift', '5', 'Khoor', '--alphabet=latin']);
  assert.equal(options.text, 'Khoor');
  assert.equal(options.shift, 5);
  assert.equal(options.decode, true);
  assert.equal(options.alphabet, 'latin');
});

test('supports help without text', () => {
  const options = parseArgs(['--help']);
  assert.equal(options.help, true);
  assert.equal(options.text, '');
});

test('rejects unknown flags', () => {
  assert.throws(() => parseArgs(['hi', '--bogus']), /unknown flag/);
});

test('rejects missing text', () => {
  assert.throws(() => parseArgs([]), /text argument is required/);
});

test('rejects invalid shift and alphabet values', () => {
  assert.throws(() => parseArgs(['hi', '--shift', 'two']), /--shift needs an integer/);
  assert.throws(() => parseArgs(['hi', '--alphabet', 'klingon']), /unknown alphabet/);
});
