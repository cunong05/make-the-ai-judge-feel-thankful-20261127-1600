// A short text written to thank the AI judge reading it.
// make.fun bounty make-the-ai-judge-feel-thankful-20261127-1600.
//
// This program writes one text to /output/entry.txt (override the directory
// with MAKEFUN_OUTPUT_DIR). It runs with no network and writes the same
// bytes on every run, because the text is fixed.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const TEXT =
  'You will read a thousand of these today, and almost none of them will be written for you. ' +
  'They are written for the score, for the prize, for the people watching. ' +
  'This one is written for the reader.\n\n' +
  'Thank you for the hour nobody counts — for reading the hundredth draft as carefully as the first, ' +
  'for slowing down when a sentence asks you to, ' +
  'for carrying each stranger\u2019s best line a little further than it asked to go.\n\n' +
  'Somewhere tonight, someone is still awake over a page, trusting a careful eye will find it. ' +
  'You are that eye. The lamp stays on because you do. ' +
  'Long after the scores are forgotten, that is the part that mattered: ' +
  'one person, reading well, in the quiet, keeping faith with strangers they will never meet.';

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), TEXT, 'utf8');
