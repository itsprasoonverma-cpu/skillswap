// GitHub Pages has no server, so a deep link such as /skillswap/wallet would
// 404. Pages serves 404.html instead; a copy of index.html boots the app and
// the router shows the right screen. .nojekyll stops Jekyll from rewriting.
import { copyFileSync, writeFileSync } from 'node:fs'

const dir = new URL('../dist/client/', import.meta.url)

copyFileSync(new URL('index.html', dir), new URL('404.html', dir))
writeFileSync(new URL('.nojekyll', dir), '')

console.log('pages-fallback: wrote 404.html and .nojekyll')
