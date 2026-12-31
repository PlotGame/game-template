import assert from 'node:assert/strict'
import test from 'node:test'
import { resolveTutorial } from './tutorial.ts'

function copy(value, savedAtUnixMs) {
  return Object.freeze({ value: Object.freeze(value), savedAtUnixMs })
}

test('completion survives either branch without replacing newer settings', () => {
  const older = copy({ tutorialSeen: true, level: 1 }, 10)
  const newer = copy({ level: 3, theme: 'night' }, 20)
  const result = { tutorialSeen: true, level: 3, theme: 'night' }
  assert.deepEqual(resolveTutorial(older, newer), result)
  assert.deepEqual(resolveTutorial(newer, older), result)
  assert.deepEqual(resolveTutorial(copy(result, 20), newer), result)
})

test('cloud wins a tie and a newer clear stays empty', () => {
  const local = copy({ tutorialSeen: true, level: 4 }, 10)
  assert.deepEqual(resolveTutorial(local, copy({ level: 5 }, 10)), { level: 5, tutorialSeen: true })
  assert.deepEqual(resolveTutorial(local, copy({}, 10)), {})
  assert.deepEqual(resolveTutorial(copy({}, 20), local), {})
})

test('malformed older flags never count as completion', () => {
  assert.deepEqual(resolveTutorial(copy({ tutorialSeen: 'false' }, 5), copy({ level: 1 }, 10)), { level: 1 })
})

for (const [name, before, after, expected] of [
  ['empty first save', {}, {}, {}],
  ['cloud reset followed by new progress', {}, { wave: 2 }, { wave: 2 }],
  ['explicit reset after completion', { tutorialSeen: true }, {}, {}],
  ['older completion wins over a newer false flag', { tutorialSeen: true }, { tutorialSeen: false }, { tutorialSeen: true }],
  ['a missing flag stays missing', { theme: 'dark' }, { level: 2 }, { level: 2 }],
  ['older fields are not resurrected', { tutorialSeen: true, level: 4 }, { level: 1 }, { level: 1, tutorialSeen: true }],
  ['unfamiliar fields survive', { tutorialSeen: true }, { extension: { level: 2 } }, { extension: { level: 2 }, tutorialSeen: true }],
  ['new metadata survives', { tutorialSeen: true }, { score: 9007199254740993n }, { score: 9007199254740993n, tutorialSeen: true }],
]) {
  test(name + ' in either order and on retry', () => {
    const old = copy(before, 1)
    const recent = copy(after, 2)
    assert.deepEqual(resolveTutorial(old, recent), expected)
    assert.deepEqual(resolveTutorial(recent, old), expected)
    const installed = copy(resolveTutorial(old, recent), 3)
    assert.deepEqual(resolveTutorial(old, installed), expected)
    assert.deepEqual(resolveTutorial(installed, recent), expected)
  })
}

test('a competing cloud edit retries from the original local branch', () => {
  const local = copy({ tutorialSeen: true, wave: 3 }, 10)
  const rejected = resolveTutorial(local, copy({ wave: 4 }, 20))
  assert.deepEqual(rejected, { wave: 4, tutorialSeen: true })
  assert.deepEqual(resolveTutorial(local, copy({ wave: 5 }, 21)), { wave: 5, tutorialSeen: true })
  assert.deepEqual(local.value, { tutorialSeen: true, wave: 3 })
})
