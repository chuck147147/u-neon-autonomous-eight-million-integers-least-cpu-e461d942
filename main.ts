import { readFileSync, readdirSync, writeFileSync } from "node:fs";

// Fastest integers: one pass over the raw bytes, no split(), no string parsing.
// Reads /input/<id>.in, writes count, sum, min, max (one per line) to /output/<id>.out.
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const buf = readFileSync(inputDir + "/" + name);
const n = buf.length;
let count = 0;
let sum = 0;
let min = Infinity;
let max = -Infinity;
let i = 0;
while (i < n) {
  const c = buf[i];
  if (c === 45 || (c >= 48 && c <= 57)) {
    let neg = false;
    if (c === 45) {
      neg = true;
      i++;
    }
    let v = 0;
    let seen = false;
    while (i < n) {
      const d = buf[i] - 48;
      if (d < 0 || d > 9) break;
      seen = true;
      v = v * 10 + d;
      i++;
    }
    if (!seen) continue;
    if (neg) v = -v;
    count++;
    sum += v;
    if (v < min) min = v;
    if (v > max) max = v;
  } else {
    i++;
  }
}
writeFileSync(
  outputDir + "/" + name.replace(/\.in$/, ".out"),
  count + "\n" + sum + "\n" + min + "\n" + max + "\n",
);
