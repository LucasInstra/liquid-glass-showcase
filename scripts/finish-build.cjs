const fs = require('node:fs')
const path = require('node:path')

fs.copyFileSync('dist/index.html', 'liquid-glass.html')

for (const file of ['llms.txt', 'llms-full.txt']) {
  if (fs.existsSync(file)) fs.copyFileSync(file, `dist/${file}`)
}

// shadcn registry item for the whole kit, served from the site at /r/liquid-glass.json.
const kitDir = path.join('src', 'components', 'liquid-glass')
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'))

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

const files = walk(kitDir)
  .filter((file) => /\.(ts|tsx)$/.test(file))
  .sort()
  .map((file) => {
    const rel = path.relative(kitDir, file).split(path.sep).join('/')
    return {
      path: `components/liquid-glass/${rel}`,
      type: 'registry:ui',
      target: `components/liquid-glass/${rel}`,
      content: fs.readFileSync(file, 'utf8'),
    }
  })

const item = {
  $schema: 'https://ui.shadcn.com/schema/registry-item.json',
  name: 'liquid-glass',
  type: 'registry:ui',
  title: 'Liquid Glass UI',
  description: 'WebGL2 liquid glass components for React 19 and Tailwind CSS v4, installed as source.',
  dependencies: [`@ui-sdk/react@${pkg.dependencies['@ui-sdk/react']}`],
  files,
}

fs.mkdirSync(path.join('dist', 'r'), { recursive: true })
fs.writeFileSync(path.join('dist', 'r', 'liquid-glass.json'), JSON.stringify(item, null, 2))
console.log(`registry: dist/r/liquid-glass.json (${files.length} files)`)
