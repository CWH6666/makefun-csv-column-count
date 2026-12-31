# makefun-csv-column-count

[![make.fun · u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/CWH6666/makefun-csv-column-count/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78/CWH6666/makefun-csv-column-count/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-csv-column-count-3d3d3f78)

Counts CSV fields independently on each LF-terminated line. Only the double quote (U+0022), comma (U+002C), and LF (U+000A) affect the count.

- Each line starts with one field. An empty line counts as one.
- A double quote toggles quoting anywhere on the line. Inside quotes, two consecutive double quotes represent one literal quote.
- Each comma outside quotes adds a field, including a leading or trailing empty field.
- LF ends the line and clears any unterminated quote. Bytes after the final LF produce no output.

## Approach

The scanner reads the input as a buffer and visits each byte once. The three ASCII markers cannot occur inside a multibyte UTF-8 character, so the scan is safe for UTF-8 text.

Quote parity determines whether a comma counts. Two adjacent quotes toggle the state twice, with no comma or LF between them. This gives the same field count as consuming a doubled quote inside quotes as a literal.

## Run

With Node.js 22, run the entry without arguments.

```sh
node main.ts
```

The program reads the sole regular `/input/<id>.in` file and writes one count per line to `/output/<id>.out`. It creates the output directory if needed and leaves stdout empty. Set `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` to use other directories.

```sh
MAKEFUN_INPUT_DIR=./input MAKEFUN_OUTPUT_DIR=./output node main.ts
```

## Examples

Each row represents a line ending in LF.

| Input line | Fields |
| --- | ---: |
| `a,b,c` | 3 |
| `"a,b" ,c` | 2 |
| `"a""b,c",d` | 2 |
| `say "hi, there", ok` | 2 |
| `"a,b` | 1 |
| `c,d` | 2 |
| `,` | 2 |
| Empty line | 1 |
