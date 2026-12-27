const fs = require('fs');
const data = fs.readFileSync(0, 'utf8');
const lines = data.split('\n');
const reversed = lines.map((line) => Array.from(line).reverse().join(''));
process.stdout.write(reversed.join('\n'));
