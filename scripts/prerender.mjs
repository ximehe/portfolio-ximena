// Último paso de `npm run build`: escribe la página ya armada dentro de dist/index.html.
import { readFileSync, writeFileSync } from 'node:fs'
import { html } from '../node_modules/.prerender/prerender.js'

const file = new URL('../dist/index.html', import.meta.url)
const page = readFileSync(file, 'utf8')
const empty = '<div id="root"></div>'
if (!page.includes(empty)) throw new Error('No encontré dónde escribir la página en dist/index.html')
// React antepone avisos de precarga que no miran si la pantalla es ancha o vertical: harían bajar imágenes de más.
const app = html().replace(/^(<link rel="preload"[^>]*>)+/, '')
writeFileSync(file, page.replace(empty, () => `<div id="root">${app}</div>`))
