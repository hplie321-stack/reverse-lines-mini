[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) [![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/hplie321-stack/reverse-lines-mini/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c) [![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/hplie321-stack/reverse-lines-mini/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

Entry for the [make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c).

# Reverse the Lines of a File

Supports both interfaces at once: the brief interface (argv path in, stdout out, written in full even through a pipe) and the scoring harness (every file in /input reversed into /output, x.in -> x.out plus alias spellings). Byte-exact Buffer handling (CR/BOM/NUL preserved, no decoding), backward line-range scan with native lastIndexOf into one preallocated output buffer. Empty input produces empty output; a missing final newline is added.
