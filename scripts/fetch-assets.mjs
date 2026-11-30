// Fetches every image the original site uses into public/images/ (run on a machine with internet access).
// Usage: node scripts/fetch-assets.mjs   (optional: yarn add -D sharp, then it also writes .webp copies)
import { readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join, extname, basename } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const out = join(here, '..', 'public', 'images')
mkdirSync(out, { recursive: true })
const base = 'https://www.reactairambulance.com/'
const names = readFileSync(join(here, 'images.txt'), 'utf8').split('\n').map((s) => s.trim()).filter(Boolean)

let sharp = null
try { sharp = (await import('sharp')).default } catch { console.log('sharp not installed – skipping .webp conversion') }

for (const n of names) {
  try {
    const res = await fetch(base + n)
    if (!res.ok) throw new Error(res.status)
    const buf = Buffer.from(await res.arrayBuffer())
    writeFileSync(join(out, n), buf)
    const ext = extname(n).toLowerCase()
    if (sharp && (ext === '.jpg' || ext === '.jpeg' || ext === '.png')) {
      await sharp(buf).webp({ quality: 82 }).toFile(join(out, basename(n, ext) + '.webp'))
    }
    console.log('ok  ', n)
  } catch (e) {
    console.log('FAIL', n, String(e))
  }
}
