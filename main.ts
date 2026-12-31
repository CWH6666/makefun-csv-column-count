// Only LF ends a line. Each line starts with one field, even an empty line.
// Quotes toggle anywhere. Only unquoted commas separate fields ("a,b" ,c = 2).
// LF resets even an unterminated quote. Ignore any bytes after the last LF.
const fs = require('node:fs');

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const name = fs.readdirSync(inputDir, { withFileTypes: true })
  .find(entry => entry.isFile() && entry.name.endsWith('.in'))?.name;
if (!name) {
  throw new Error(`No .in file found in ${inputDir}`);
}
const id = name.slice(0, -3);
const input = fs.readFileSync(inputDir + '/' + name);

let fields = 1;
let quoted = false;
const counts = [];
for (let i = 0; i < input.length; i++) {
  const byte = input[i];
  if (byte === 34) {
    // Only quote parity matters. A doubled quote inside quotes toggles twice
    // with no comma or LF between, so it acts like a literal quote.
    quoted = !quoted;
  } else if (byte === 44 && !quoted) {
    fields++;
  } else if (byte === 10) {
    counts.push(fields);
    fields = 1;
    quoted = false;
  }
}

const answer = counts.length ? counts.join('\n') + '\n' : '';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputDir + '/' + id + '.out', answer, 'ascii');
