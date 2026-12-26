import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'

const SAMPLES_BASE_URL =
  'https://raw.githubusercontent.com/IO-Design-Team/hive_ce_samples/master/'
const SAMPLES_DIR = resolve('.vitepress/samples')
const TUTORIALS_DIR = resolve('tutorials')
const INCLUDE_PATTERN = /^<<<\s+@\/\.vitepress\/samples\/([^\s\[{]+)/gm

async function collectSamplePaths() {
  const entries = await readdir(TUTORIALS_DIR)
  const paths = new Set()

  for (const entry of entries) {
    if (!entry.endsWith('.md')) continue
    const content = await readFile(join(TUTORIALS_DIR, entry), 'utf8')
    for (const match of content.matchAll(INCLUDE_PATTERN)) {
      paths.add(match[1])
    }
  }

  return [...paths].sort()
}

async function fetchSample(relPath) {
  const dest = join(SAMPLES_DIR, relPath)
  const url = `${SAMPLES_BASE_URL}${relPath}`

  try {
    const res = await fetch(url)
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} ${res.statusText}`)
    }
    const text = await res.text()
    await mkdir(dirname(dest), { recursive: true })
    await writeFile(dest, text, 'utf8')
  } catch (err) {
    try {
      await readFile(dest, 'utf8')
      console.warn(`Warning: failed to refresh ${relPath} (${err.message}); using cached copy.`)
    } catch {
      throw new Error(`Failed to fetch sample ${url}: ${err.message}`)
    }
  }
}

const samplePaths = await collectSamplePaths()
await Promise.all(samplePaths.map(fetchSample))
console.log(`Synced ${samplePaths.length} tutorial sample files.`)
