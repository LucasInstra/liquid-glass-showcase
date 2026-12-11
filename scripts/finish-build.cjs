const fs = require('node:fs')

fs.copyFileSync('dist/index.html', 'liquid-glass.html')

for (const file of ['llms.txt', 'llms-full.txt']) {
  if (fs.existsSync(file)) fs.copyFileSync(file, `dist/${file}`)
}
