import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, realpathSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { build, preview } from 'vite'
import { installPackagedConsumer, prepareReleaseTarballs } from '../../../scripts/test-package-install.js'

const rootDir = fileURLToPath(new URL('../../..', import.meta.url))
const fixtureDir = fileURLToPath(new URL('./app', import.meta.url))
const vueTsc = fileURLToPath(new URL('../node_modules/vue-tsc/bin/vue-tsc.js', import.meta.url))
const temporaryRoot = realpathSync(mkdtempSync(join(tmpdir(), 'tiny-robot-browser-consumer-')))
process.env.npm_config_cache ??= join(tmpdir(), 'tiny-robot-browser-consumer-npm-cache')
const clean = () => rmSync(temporaryRoot, { recursive: true, force: true })
process.on('exit', clean)
process.on('SIGTERM', () => process.exit(0))
process.on('SIGINT', () => process.exit(0))

const { tarballs, peers } = prepareReleaseTarballs(rootDir, temporaryRoot)
const consumer = installPackagedConsumer('npm', tarballs, peers, temporaryRoot)
cpSync(fixtureDir, consumer, { recursive: true })

const types = spawnSync(process.execPath, [vueTsc, '--noEmit'], { cwd: consumer, stdio: 'inherit' })
if (types.error) throw types.error
if (types.status !== 0) throw new Error('Published package types did not compile in the consumer app')

const config = { root: consumer, configFile: false, plugins: [vue()] }
await build(config)
const server = await preview({
  ...config,
  preview: { host: '127.0.0.1', port: Number(process.argv[2]), strictPort: true },
})
server.printUrls()
