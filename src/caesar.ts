export type AlphabetName = 'latin' | 'cyrillic' | 'greek';

export interface Alphabet {
  name: AlphabetName;
  upper: string;
  lower: string;
}

export const ALPHABETS: readonly Alphabet[] = [
  {
    name: 'latin',
    upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lower: 'abcdefghijklmnopqrstuvwxyz'
  },
  {
    name: 'cyrillic',
    upper: 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ',
    lower: 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'
  },
  {
    name: 'greek',
    upper: 'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ',
    lower: 'αβγδεζηθικλμνξοπρστυφχψω'
  }
];

export function isAlphabetName(value: string): value is AlphabetName {
  return ALPHABETS.some((alphabet) => alphabet.name === value);
}

function getAlphabet(name: AlphabetName): Alphabet {
  const alphabet = ALPHABETS.find((item) => item.name === name);
  if (!alphabet) {
    throw new Error(`unknown alphabet: ${name}`);
  }
  return alphabet;
}

export function detectAlphabet(text: string): AlphabetName | null {
  const counts = new Map<AlphabetName, number>();
  for (const alphabet of ALPHABETS) {
    counts.set(alphabet.name, 0);
  }

  for (const char of text) {
    for (const alphabet of ALPHABETS) {
      if (alphabet.upper.includes(char) || alphabet.lower.includes(char)) {
        counts.set(alphabet.name, (counts.get(alphabet.name) ?? 0) + 1);
      }
    }
  }

  let best: AlphabetName | null = null;
  let bestCount = 0;
  for (const alphabet of ALPHABETS) {
    const count = counts.get(alphabet.name) ?? 0;
    if (count > bestCount) {
      best = alphabet.name;
      bestCount = count;
    }
  }
  return best;
}

export interface ShiftOptions {
  decode?: boolean;
  alphabet?: AlphabetName | 'auto';
}

export function shiftText(text: string, shift: number, options: ShiftOptions = {}): string {
  if (!Number.isInteger(shift)) {
    throw new Error('shift must be an integer');
  }

  const requested = options.alphabet ?? 'auto';
  const detected = requested === 'auto' ? detectAlphabet(text) ?? 'latin' : requested;
  const alphabet = getAlphabet(detected);
  const length = alphabet.upper.length;
  const direction = options.decode ? -1 : 1;
  const offset = ((shift * direction) % length + length) % length;
  let output = '';

  for (const char of text) {
    const upperIndex = alphabet.upper.indexOf(char);
    if (upperIndex >= 0) {
      output += alphabet.upper[(upperIndex + offset) % length];
      continue;
    }

    const lowerIndex = alphabet.lower.indexOf(char);
    if (lowerIndex >= 0) {
      output += alphabet.lower[(lowerIndex + offset) % length];
      continue;
    }

    output += char;
  }

  return output;
}
