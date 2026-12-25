import { copyFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

const dist = 'dist'
const routes = ['product', 'docs', 'wiki', 'support', 'dl']

copyFileSync(join(dist, 'index.html'), join(dist, '404.html'))

for (const route of routes) {
  const dir = join(dist, route)
  mkdirSync(dir, { recursive: true })
  copyFileSync(join(dist, 'index.html'), join(dir, 'index.html'))
}

console.log('SPA fallback written for GitHub Pages routes:', routes.join(', '))
