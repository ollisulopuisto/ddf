import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

test('pnpm lockfile excludes npm semver 7 releases before 7.8.6', () => {
  const lock = readFileSync(new URL('../pnpm-lock.yaml', import.meta.url), 'utf8')
  const versions = [...lock.matchAll(/^ {2}semver@(7\.\d+\.\d+)([^:\s]*):/gm)]
  assert.ok(versions.length, 'expected a locked semver 7 release')
  const outdated = [...new Set(versions.filter(([, version, suffix]) => {
    const [, minor, patch] = version.split('.').map(Number)
    return minor < 8 || (minor === 8 && (patch < 6 || (patch === 6 && suffix.startsWith('-'))))
  }).map(([, version, suffix]) => version + suffix))]
  assert.deepEqual(outdated, [])
})
