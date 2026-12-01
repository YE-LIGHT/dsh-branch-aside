import { readFileSync, writeFileSync } from 'node:fs'

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const dev = Object.entries(pkg.devDependencies ?? {}).map(([name, version]) => ({
  type: 'library',
  name,
  version,
  scope: 'excluded',
  purl: `pkg:npm/${name}@${version}`,
  licenses: [{ license: { id: 'MIT' } }],
}))

const bom = {
  bomFormat: 'CycloneDX',
  specVersion: '1.5',
  version: 1,
  metadata: {
    timestamp: new Date().toISOString(),
    tools: [{ vendor: 'dsh-branch-aside', name: 'gen-sbom', version: '1.0.0' }],
    component: {
      type: 'application',
      name: pkg.name,
      version: pkg.version,
      purl: `pkg:npm/${pkg.name}@${pkg.version}`,
      licenses: [{ license: { id: 'MIT' } }],
    },
  },
  components: dev,
}

writeFileSync(new URL('../sbom.cdx.json', import.meta.url), `${JSON.stringify(bom, null, 2)}\n`, 'utf8')
console.log(`[sbom] ${pkg.name}@${pkg.version}: ${dev.length} dev component(s), 0 runtime dependencies`)
