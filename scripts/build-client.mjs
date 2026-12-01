#!/usr/bin/env node
/**
 * Build the DSH client bundle from src/client.js.
 *
 * The DSH client loader expects a single script that calls
 * window.__ModuleLoader__.load({ id, factory }). The source keeps a
 * __DSH_PLUGIN_ID__ placeholder; this script substitutes the id for the
 * target package (local dev link vs. published npm package).
 *
 * Usage:
 *   node scripts/build-client.mjs                 # local dev id
 *   DSH_PLUGIN_ID=dsh-branch-aside node scripts/build-client.mjs
 *   node scripts/build-client.mjs --minify        # minified artifact
 */
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const sourcePath = resolve(root, 'src', 'client.js')
const outputPath = resolve(root, 'client.js')
const pkg = JSON.parse(await readFile(resolve(root, 'package.json'), 'utf8'))
const pluginId = process.env.DSH_PLUGIN_ID ?? pkg.name ?? 'dsh-branch-aside'
const minify = process.argv.includes('--minify') || process.env.DSH_MINIFY === '1'

if (!/^[a-z0-9@/_.-]+$/i.test(pluginId)) {
  throw new Error(`Invalid DSH_PLUGIN_ID: ${pluginId}`)
}

let code = await readFile(sourcePath, 'utf8')
if (!code.includes("'__DSH_PLUGIN_ID__'")) {
  throw new Error('src/client.js is missing the __DSH_PLUGIN_ID__ placeholder')
}
code = code.split("'__DSH_PLUGIN_ID__'").join(`'${pluginId}'`)

if (minify) {
  try {
    const { transform } = await import('esbuild')
    const result = await transform(code, { loader: 'js', minify: true, target: 'es2020' })
    code = result.code
  } catch {
    console.warn('[build] esbuild unavailable, writing unminified artifact')
  }
}

await writeFile(outputPath, code, 'utf8')
console.log(`[build] ${outputPath} <- src/client.js (id=${pluginId}, minify=${minify})`)
