process.stdout.write(require('fs').readFileSync(0,'utf8').split('\n').map(s=>[...s].reverse().join('')).join('\n'))
