import process from 'node:process';
import {
  isAlphabetName,
  shiftText,
  type AlphabetName
} from './caesar.ts';

export interface CliOptions {
  text: string;
  shift: number;
  decode: boolean;
  alphabet: AlphabetName | 'auto';
  help: boolean;
}

const USAGE = [
  'Usage: caesar <text> [--shift N] [--decode] [--alphabet latin|cyrillic|greek|auto]',
  '',
  'Examples:',
  '  caesar "Hello, World!" --shift 3',
  '  caesar "Khoor, Zruog!" --shift 3 --decode'
].join('\n');

function readValue(argv: string[], index: number, flag: string): string {
  const value = argv[index];
  if (!value) {
    throw new Error(`${flag} needs a value`);
  }
  return value;
}

function parseAlphabet(value: string): AlphabetName | 'auto' {
  if (value === 'auto' || isAlphabetName(value)) {
    return value;
  }
  throw new Error(`unknown alphabet: ${value}`);
}

export function parseArgs(argv: string[]): CliOptions {
  let text = '';
  let shift = 3;
  let decode = false;
  let alphabet: AlphabetName | 'auto' = 'auto';
  let help = false;

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === '--help' || arg === '-h') {
      help = true;
      continue;
    }

    if (arg === '--decode') {
      decode = true;
      continue;
    }

    if (arg === '--shift') {
      const value = readValue(argv, index + 1, '--shift');
      index += 1;
      const parsed = Number(value);
      if (!Number.isInteger(parsed)) {
        throw new Error('--shift needs an integer');
      }
      shift = parsed;
      continue;
    }

    if (arg.startsWith('--shift=')) {
      const value = arg.slice('--shift='.length);
      const parsed = Number(value);
      if (!Number.isInteger(parsed)) {
        throw new Error('--shift needs an integer');
      }
      shift = parsed;
      continue;
    }

    if (arg === '--alphabet') {
      const value = readValue(argv, index + 1, '--alphabet');
      index += 1;
      alphabet = parseAlphabet(value);
      continue;
    }

    if (arg.startsWith('--alphabet=')) {
      alphabet = parseAlphabet(arg.slice('--alphabet='.length));
      continue;
    }

    if (arg.startsWith('-')) {
      throw new Error(`unknown flag: ${arg}`);
    }

    if (text) {
      throw new Error('provide a single text argument');
    }
    text = arg;
  }

  if (!help && !text) {
    throw new Error('text argument is required');
  }

  return { text, shift, decode, alphabet, help };
}

export function run(argv: string[]): number {
  try {
    const options = parseArgs(argv);
    if (options.help) {
      console.log(USAGE);
      return 0;
    }
    const output = shiftText(options.text, options.shift, {
      decode: options.decode,
      alphabet: options.alphabet
    });
    console.log(output);
    return 0;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`error: ${message}`);
    console.error(USAGE);
    return 2;
  }
}

function isDirectRun(): boolean {
  const entry = process.argv[1];
  if (!entry) {
    return false;
  }
  return entry.replaceAll('\\', '/').endsWith('/src/cli.ts');
}

if (isDirectRun()) {
  process.exitCode = run(process.argv.slice(2));
}
