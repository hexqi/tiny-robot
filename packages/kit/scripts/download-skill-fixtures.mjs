import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const cacheDirectory = join(__dirname, '../src/skills/test/.cache')
const maxRetries = 5
const retryBaseDelay = 200
const requestTimeout = 30_000

const fixtures = [
  {
    repo: 'openclaw/openclaw',
    commit: '58672075219d09495de6489ad0821d276ac84f13',
    sourcePath: 'skills/weather',
    files: ['SKILL.md'],
  },
  {
    repo: 'vuejs-ai/skills',
    commit: 'b9d14d022da6a0a8bdcb824557f40bca6fbc1845',
    sourcePath: 'skills/vue-best-practices',
    files: [
      'SKILL.md',
      'references/animation-class-based-technique.md',
      'references/animation-state-driven-technique.md',
      'references/component-async.md',
      'references/component-data-flow.md',
      'references/component-fallthrough-attrs.md',
      'references/component-keep-alive.md',
      'references/component-slots.md',
      'references/component-suspense.md',
      'references/component-teleport.md',
      'references/component-transition-group.md',
      'references/component-transition.md',
      'references/composables.md',
      'references/directives.md',
      'references/perf-avoid-component-abstraction-in-lists.md',
      'references/perf-v-once-v-memo-directives.md',
      'references/perf-virtualize-large-lists.md',
      'references/plugins.md',
      'references/reactivity.md',
      'references/render-functions.md',
      'references/sfc.md',
      'references/state-management.md',
      'references/updated-hook-performance.md',
    ],
  },
]

const getFixtureTargetPath = (fixture) => {
  const normalizedSourcePath = fixture.sourcePath.split('\\').join('/')
  const targetName = normalizedSourcePath.split('/').filter(Boolean).at(-1)

  if (!targetName) {
    throw new Error(`Invalid fixture source path: ${fixture.sourcePath}`)
  }

  return join(cacheDirectory, targetName)
}

const waitForRetry = (retryCount) =>
  new Promise((resolve) => {
    setTimeout(resolve, retryBaseDelay * 2 ** retryCount)
  })

const isRetryableStatus = (status) => status === 429 || status >= 500

const fetchWithRetry = async (url, init, errorPrefix) => {
  let lastError

  for (let retryCount = 0; retryCount < maxRetries; retryCount += 1) {
    const controller = new AbortController()
    const timeout = setTimeout(() => {
      controller.abort(new Error(`Request timeout after ${requestTimeout}ms`))
    }, requestTimeout)

    try {
      const response = await fetch(url, {
        ...init,
        signal: controller.signal,
      })

      if (response.ok) {
        return response
      }

      const message = `${errorPrefix} ${url}: ${response.status} ${response.statusText}`
      if (!isRetryableStatus(response.status) || retryCount === maxRetries - 1) {
        throw new Error(message)
      }

      lastError = new Error(message)
    } catch (error) {
      lastError = error
      if (retryCount === maxRetries - 1) {
        throw error
      }
    } finally {
      clearTimeout(timeout)
    }

    await waitForRetry(retryCount)
  }

  throw lastError ?? new Error(`${errorPrefix} ${url}: retry budget exhausted`)
}

const fetchBytes = async (url) => {
  const response = await fetchWithRetry(
    url,
    {
      headers: {
        'user-agent': '@opentiny/tiny-robot-kit skill fixture downloader',
      },
    },
    'Failed to download',
  )

  return new Uint8Array(await response.arrayBuffer())
}

const getMarkerPath = (targetPath) => join(targetPath, '.fixture-source.json')

const hasCurrentFixture = async (fixture) => {
  const targetPath = getFixtureTargetPath(fixture)

  try {
    const marker = JSON.parse(await readFile(getMarkerPath(targetPath), 'utf8'))
    return (
      marker.repo === fixture.repo &&
      marker.commit === fixture.commit &&
      marker.sourcePath === fixture.sourcePath
    )
  } catch {
    return false
  }
}

const downloadFixture = async (fixture, targetPath) => {
  // Use the pinned raw files directly so a cold cache does not need the anonymous GitHub Contents API quota.
  const source = `https://raw.githubusercontent.com/${fixture.repo}/${fixture.commit}/${fixture.sourcePath}`
  for (const file of fixture.files) {
    const filePath = join(targetPath, file)
    await mkdir(dirname(filePath), { recursive: true })
    await writeFile(filePath, await fetchBytes(`${source}/${file}`))
  }
}

for (const fixture of fixtures) {
  const targetPath = getFixtureTargetPath(fixture)

  if (await hasCurrentFixture(fixture)) {
    console.log(`Skill fixture already cached: ${fixture.sourcePath}@${fixture.commit}`)
    continue
  }

  console.log(`Downloading skill fixture: ${fixture.sourcePath}@${fixture.commit}`)
  await rm(targetPath, { recursive: true, force: true })
  await mkdir(targetPath, { recursive: true })
  await downloadFixture(fixture, targetPath)
  await writeFile(
    getMarkerPath(targetPath),
    `${JSON.stringify(
      {
        repo: fixture.repo,
        commit: fixture.commit,
        sourcePath: fixture.sourcePath,
      },
      null,
      2,
    )}\n`,
  )
}
