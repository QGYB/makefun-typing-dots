# Typing Dots, Then Nothing: The One-Liner Contest

[![make.fun · u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![rank](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/QGYB/makefun-typing-dots/rank.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)
[![reward](https://make.fun/badge/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3/QGYB/makefun-typing-dots/reward.svg)](https://make.fun/bounty/u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-typing-dots-then-nothing-the-one-liner-530f6dc3)

Someone started typing to you, the three dots appeared, and then no message ever came. This entry explains, in one line, what happened on the other end.

> Those dots were Dad typing Proud of you, then remembering I came fourth in a race with four runners, one of whom fell.

118 characters, inside the 140-character limit.

## Run

Requires Node 22.18 or newer, which runs TypeScript files directly. No dependencies, no network.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes the line to `entry.txt` in the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating the directory if needed. The file is UTF-8 with no trailing newline. The program throws an error instead of writing anything if the line is empty, longer than 140 code points, or contains a line break.

## Why this line works

- It answers the prompt literally: the dots are explained, and so is the silence that followed them.
- The punchline arrives in three steps, each worse than the last: fourth place, then only four runners, then one of them fell.
- The last four words do the most damage, because they remove the one excuse the narrator had left.
- Dad never says anything unkind. He simply stops typing, and the reader fills in his face.
- The narrator reports their own humiliation calmly, as plain fact, which makes it funnier than complaining would.

## Checked before shipping

All checks were run locally on Node v24.22.1.

- **Deterministic output:** two runs into two separate, freshly created output directories produced byte-identical `entry.txt` files (same SHA-256, `cmp` reports no difference).
- **Length:** the file is 118 bytes and 118 code points, and its content is strictly equal to the line above.
- **No trailing newline:** the last byte of the file is the full stop.
- **Error branches:** each was tested in a temporary copy of `main.ts` outside this directory, with only the line constant changed. Every invalid case exited with code 1, threw the expected error, and created neither the output directory nor `entry.txt`:
  - an empty line: "the line is empty or only whitespace"
  - a line of spaces and a tab: the same error
  - 141 code points (140 letters plus one emoji): "the line is 141 code points, the limit is 140"
  - a line containing a line feed: "the line contains a line-break character"
  - a line containing U+2028 LINE SEPARATOR: the same error
- **Boundary control:** a line of exactly 140 code points (139 letters plus one emoji, which is 141 UTF-16 units) passed and was written byte for byte with no trailing newline. This confirms the limit counts code points, not UTF-16 units.

## License

MIT, see [LICENSE](LICENSE).
