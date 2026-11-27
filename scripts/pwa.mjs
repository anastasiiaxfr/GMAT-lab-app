import { createHash } from 'node:crypto'
import { readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

export default function pwa() {
  return {
    name: 'gmat-pwa',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const output = fileURLToPath(dir)
        const files = (await readdir(output, { recursive: true, withFileTypes: true }))
          .filter((file) => file.isFile() && !file.name.startsWith('.'))
          .map((file) => relative(output, join(file.parentPath, file.name)).split('\\').join('/'))
          .filter((file) => /(^|\/)index\.html$|^_astro\/|^icons\/|^brain-.*\.webp$|^favicon\.svg$|^manifest\.webmanifest$/.test(file))
          .sort()
        const worker = await readFile(new URL('./worker.js', import.meta.url), 'utf8')
        const digest = createHash('sha256').update(worker)
        for (const file of files) digest.update(await readFile(join(output, file)))
        const precache = files.map((file) => '/' + file.replace(/(^|\/)index\.html$/, '$1'))
        const config = `const CACHE = 'gmat-lab-${digest.digest('hex').slice(0, 16)}';\nconst PRECACHE = ${JSON.stringify(precache)};\n`
        await writeFile(join(output, 'sw.js'), config + worker)
      }
    }
  }
}
