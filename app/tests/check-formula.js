const fs = require('fs');
const s = fs.readFileSync(process.argv[2], 'utf8');
const js = [...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
js.forEach(b => new Function(b));
console.log('script blocks parsed OK:', js.length);
const src = js[0].match(/function predicted[\s\S]*?\n}\n/)[0];
const predicted = new Function(src + 'return predicted;')();
const table = JSON.parse(fs.readFileSync('pef_table.json', 'utf8'));
for (const sex of ['M', 'F']) {
  let max = 0, off = 0;
  for (const [a, h, v] of table[sex]) { const d = Math.abs(Math.round(predicted(sex, a, h)) - v); max = Math.max(max, d); if (d) off++; }
  console.log(sex, 'cells', table[sex].length, 'max diff after rounding', max, 'cells differing', off);
}
console.log('F 29y 160cm', Math.round(predicted('F', 29, 160)), ' M 64y 168cm', Math.round(predicted('M', 64, 168)));
