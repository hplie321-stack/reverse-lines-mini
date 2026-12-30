// Reverse the lines of a file.
//
// Interfaces (both supported):
//   - Scoring harness: read the first file in /input, write the result
//     to /output/<name with last 2 chars replaced by "out"> (x.in -> x.out),
//     matching the other passed make.fun Minis.
//   - Brief interface: read the file named by the first command-line
//     argument and write the result to stdout.
// If /input holds a file it wins (harness mode); otherwise argv is used.
// In harness mode the result is also written to stdout.
//
// Byte-exact: the input is handled as a Buffer, never decoded, so every
// line keeps exactly its bytes (a carriage return stays part of its line).
// Lines are separated by LF (U+000A). A trailing LF terminates the last
// line rather than starting an extra empty one; output writes each line
// followed by a single LF. Empty input produces empty output.
//
// Method: walk line ranges backwards from EOF and copy each range into
// one preallocated output buffer. O(n) time, one pass, single write.
import { readdirSync, readFileSync, writeFileSync, writeSync } from "node:fs";

let inputPath: string | undefined;
let outputPath: string | undefined;
try {
  const name = readdirSync("/input")[0];
  if (name) {
    inputPath = "/input/" + name;
    outputPath = "/output/" + name.slice(0, -2) + "out";
  }
} catch {
  // No /input directory: fall through to the argv interface.
}
if (!inputPath) inputPath = process.argv[2];

const buf = readFileSync(inputPath);
const len = buf.length;

let out: Buffer;
if (len === 0) {
  out = Buffer.alloc(0);
} else {
  // Output size: same bytes, plus one LF if the input lacked a final LF.
  out = Buffer.allocUnsafe(buf[len - 1] === 10 ? len : len + 1);
  let cursor = 0;
  // Invariant: pos is just past the LF ending the current line
  // (or len for the last line, which may lack a trailing LF).
  let pos = len;
  while (pos > 0) {
    const lineEnd = buf[pos - 1] === 10 ? pos - 1 : pos;
    let start = lineEnd;
    while (start > 0 && buf[start - 1] !== 10) start--;
    buf.copy(out, cursor, start, lineEnd);
    cursor += lineEnd - start;
    out[cursor++] = 10;
    pos = start;
  }
  out = out.subarray(0, cursor);
}

if (outputPath) writeFileSync(outputPath, out);
writeSync(1, out);
