// Reverse the lines of a file: read the file named by the first
// command-line argument and write its lines to stdout in reverse order.
//
// Byte-exact: the input is handled as a Buffer, never decoded, so every
// line keeps exactly its bytes (a carriage return stays part of its line).
// Lines are separated by LF (U+000A). A trailing LF terminates the last
// line rather than starting an extra empty one; output writes each line
// followed by a single LF. Empty input produces empty output.
//
// Method: walk line ranges backwards from EOF and copy each range into
// one preallocated output buffer. O(n) time, one pass, single write.
import { readFileSync, writeSync } from "node:fs";

const buf = readFileSync(process.argv[2]);
const len = buf.length;

if (len > 0) {
  // Output size: same bytes, plus one LF if the input lacked a final LF.
  const out = Buffer.allocUnsafe(buf[len - 1] === 10 ? len : len + 1);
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
  writeSync(1, out.subarray(0, cursor));
}
