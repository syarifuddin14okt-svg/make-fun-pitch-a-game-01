// Pitch a Game in One Line — entry for u-shino-pitch-a-game-in-one-line-a0014c57
// (Node 22, standard library only). The program writes exactly one line —
// the pitch — to /output/entry.txt. The gate requires UTF-8 text of 1 to
// 140 characters, not only white space. The output is fully deterministic:
// the same line every run, no input, no network, no randomness.
//
// The pitch (118 characters):
//   UNDERSTUDY: the hero died in act one — now you must finish the quest
//   live while the audience boos your every move.
// Revised: cut the repeated word "understudy" (the title already says it),
// added "live" so the line conjures the moment of play, and trimmed the
// ending — every word earns its place, and a shorter text also wins the
// byte tie-break.

import { mkdirSync, writeFileSync } from 'node:fs';

const PITCH =
  'UNDERSTUDY: the hero died in act one — now you must finish the quest live while the audience boos your every move.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate check, run before writing: 1–140 characters, not only white space.
const chars = [...PITCH].length;
if (chars < 1 || chars > 140) {
  throw new Error(`pitch is ${chars} characters, must be 1–140`);
}
if (PITCH.trim().length === 0) {
  throw new Error('pitch must not be only white space');
}

mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, PITCH, 'utf8');
console.log(`wrote ${chars} characters to ${out}/entry.txt`);
