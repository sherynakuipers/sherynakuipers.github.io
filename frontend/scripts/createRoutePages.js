// GitHub Pages only serves existing files, so every route needs its own HTML file.
import { copyFileSync, readFileSync } from 'node:fs'

const pages = JSON.parse(readFileSync('src/content/pages.json', 'utf8'))
const EXTRA_ROUTES = ['/facts', '/404']

const routes = pages
  .flatMap((page) => [page, ...(page.children ?? [])])
  .map(({ path }) => path)

for (const route of [...routes, ...EXTRA_ROUTES]) {
  copyFileSync('dist/index.html', `dist${route}.html`)
}
