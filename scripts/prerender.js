// Build-time prerender: runs after the client build (dist/) and the SSR build
// (dist-ssr/), renders <App /> to static HTML and writes it into
// dist/index.html, so the full page content is served without JavaScript.
// The client then hydrates this markup (src/main.jsx).
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const indexPath = fileURLToPath(new URL('../dist/index.html', import.meta.url))
const ssrDir = new URL('../dist-ssr/', import.meta.url)

const { render } = await import(new URL('entry-server.js', ssrDir).href)
const { html, head = '' } = render()

let page = await fs.readFile(indexPath, 'utf-8')
for (const [marker, content] of [['<!--app-head-->', head], ['<!--app-html-->', html]]) {
  if (!page.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`)
  page = page.replace(marker, () => content)
}
await fs.writeFile(indexPath, page)
await fs.rm(ssrDir, { recursive: true, force: true })

console.log(`prerender: wrote ${html.length} chars of markup into dist/index.html`)
