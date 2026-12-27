// GitHub Pages only serves existing files, so every route needs its own HTML file.
import { copyFileSync, readFileSync } from 'node:fs'

const pages = JSON.parse(readFileSync('src/content/pages.json', 'utf8'))
const routes = [...pages.map(({ path }) => path), '/404']

routes.forEach((route) => copyFileSync('dist/index.html', `dist${route}.html`))
