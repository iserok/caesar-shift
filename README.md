# caesar-shift

A small TypeScript CLI for Caesar shifts. It detects Latin, Cyrillic, or Greek letters, leaves punctuation and digits alone, and can encode or decode in one step.

The tool uses only Node built-ins and erasable TypeScript syntax. Run it with Node 22 or newer.

```sh
node --experimental-strip-types src/cli.ts "Hello, World!" --shift 3
```

Output: `Khoor, Zruog!`
