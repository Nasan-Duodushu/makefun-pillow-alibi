// The Pillow's Alibi — why you were late, in the pillow's voice.
// Angle: courtroom formality from an object with no legal standing,
// plus the two-minute cliffhanger that makes the excuse feel true.

import { mkdirSync, writeFileSync } from "node:fs";

function testify(): string {
  const address = "Your honour,";
  const act = "I held his head hostage";
  const motive = "because the alarm was set for 7";
  const cliffhanger = "and his dream hit a cliffhanger at 6:58. I had to know.";
  return [address, act, motive, cliffhanger].join(" ");
}

const alibi = testify();
if (alibi.length > 160) throw new Error(`too long: ${alibi.length}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alibi, "utf8");
console.log(alibi.length, alibi);
