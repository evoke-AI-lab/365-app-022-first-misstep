import { expect, test } from 'vitest'
// @ts-expect-error The studio model is shared by the stand-alone edition.
import * as math from './model.js'
const {
  fresh,
  edit,
  move,
  check,
  clean,
  reverse,
  spec,
  storyIds,
  script,
  frame,
  segments,
  locate,
  markEquation,
  insert,
  remove,
  place,
  MAX,
} = math

test('one word, two different models, independent work survives a switch and a save', () => {
  const p = fresh()
  expect(check(p).code).toBe('start')
  edit(p, -1, 1, 8)
  edit(p, 1, -1, 3)
  expect(check(p).code).toBe('correct')
  expect(markEquation(p, '8−3=5')).toBe('yes')
  expect(markEquation(p, '5+3=8')).toBe('yes')
  expect(markEquation(p, '4+4=8')).toBe('unrelated')
  expect(markEquation(p, '8-3=6')).toBe('untrue')
  reverse(p)
  expect(frame(p).piles.map((x: number[]) => x.length)).toEqual([8, 0])
  edit(p, -1, 1, 5)
  expect(check(p).code).toBe('direction')
  edit(p, -1, 1, 6)
  expect(check(p).code).toBe('correct')
  expect(markEquation(p, '8+3=11')).toBe('yes')
  const copy = clean(JSON.parse(JSON.stringify(p)))
  expect(copy).toEqual(p)
  reverse(copy)
  expect(frame(copy).piles[1]).toHaveLength(5)
  expect(frame(p).piles[1]).toHaveLength(11)
})
test('moving an object keeps its identity and recording combines successive similar actions', () => {
  const p = fresh('give')
  const a = frame(p).piles[0][2]
  const b = frame(p).piles[0][0]
  edit(p, 0, 1, 1, a)
  edit(p, 0, 1, 1, b)
  expect(frame(p).piles[1]).toContain(a)
  expect(frame(p).piles[1]).toContain(b)
  expect(script(p).shots).toHaveLength(2)
  expect(script(p).shots[0].piles[0]).toContain(a)
  expect(clean(p)).toEqual(p)
  edit(p, 0, 1, 1)
  expect(check(p).code).toBe('correct')
  const q = fresh('give')
  edit(q, 0, -1, 3)
  edit(q, -1, 1, 3)
  expect(check(q).code).toBe('transfer')
})
test('a learner can direct, position, duplicate, reorder, remove and scrub actual frames', () => {
  const p = fresh('free')
  edit(p, -1, 0, 6)
  const token = frame(p).piles[0][0]
  place(p, token, 0.1, 0.6)
  insert(p)
  edit(p, 0, 1, 2)
  expect(frame(p).piles[1]).toHaveLength(2)
  const a = script(p).shots.length
  move(p, -1)
  expect(script(p).index).toBe(a - 2)
  move(p, 1)
  remove(p)
  expect(script(p).shots.length).toBe(a - 1)
  const times = segments(p)
  expect(locate(times, 0).to).toBe(0)
  expect(locate(times, times.at(-1).end).to).toBe(a - 2)
  expect(clean(p)).toEqual(p)
})
test('every built-in challenge has a playable, verifiable solution, including the inverse problems', () => {
  expect(storyIds.length).toBeGreaterThanOrEqual(24)
  for (const id of storyIds) {
    const p = fresh(id)
    for (const [src, dst, n] of spec(p).examples) expect(edit(p, src, dst, n)).toBeTruthy()
    if (spec(p).pair) math.setView(p, 'pair')
    if (spec(p).size) math.setView(p, 'sets', spec(p).size)
    expect(check(p).code, id).toBe('correct')
    expect(markEquation(p, spec(p).equation), id).toBe('yes')
    expect(clean(p), id).toEqual(p)
  }
})
test('invalid projects, repeated identities, huge quantities and non-maths are rejected', () => {
  const p = fresh()
  expect(edit(p, -1, 1, MAX + 1)).toBe(false)
  expect(edit(p, 0, 1, 9)).toBe(false)
  expect(clean({ ...p, author: 'private' })).toBeNull()
  expect(clean({})).toBeNull()
  expect(markEquation(p, 'document.cookie=0')).toBe('syntax')
  expect(markEquation(p, '5÷0=1')).toBe('syntax')
  frame(p).piles[1].push(frame(p).piles[0][1])
  expect(clean(p)).toBeNull()
})

test('a path drawn by a pupil travels with the correct counter through saving and replay', () => {
  const p = fresh('give'),
    id = frame(p).piles[0][0]
  edit(p, 0, 1, 1, id)
  expect(
    math.track(p, id, [
      [0, 0],
      [0.5, -0.25],
      [1, 0],
    ]),
  ).toBe(true)
  expect(clean(p)).toEqual(p)
  expect(math.offset(frame(p), id, 0.5)[1]).toBeCloseTo(-0.25, 2)
  expect(math.offset(frame(p), id, 1)).toEqual([0, 0])
  insert(p)
  expect(frame(p).paths).toHaveLength(0)
})

test('free blocking gives pupils full control without changing the original counts', () => {
  const p = fresh('give')
  expect(math.setView(p, 'floor')).toBe(true)
  const n = script(p).shots.length
  const id = frame(p).piles[0][2]
  expect(
    math.block(p, -1, 0.63, 0.35, [
      [0, 0],
      [0.2, -0.4],
      [0.4, 0],
    ]),
  ).toBe(true)
  expect(script(p).shots.length).toBe(n + 1)
  expect(math.block(p, id, 0.52, 0.65, [])).toBe(true)
  expect(math.block(p, 300, 0.25, 0.65, [])).toBe(false)
  expect(clean(p)).toEqual(p)
  expect(frame(p).places.at(-1)).toEqual([id, 520, 650])
  expect(math.counts(frame(p))).toEqual([8, 2])
  expect(script(p).shots[1].places).toHaveLength(0)
  expect(math.offset(script(p).shots[2], -1, 0.5)[1]).toBeCloseTo(-0.4, 2)
  edit(p, 0, 1, 1, id)
  expect(frame(p).places.some((a: number[]) => a[0] === id)).toBe(false)
  expect(clean(p)).toEqual(p)
})
test('sketch anchors are validated and travel with a learner project', () => {
  const p = fresh()
  frame(p).ink.push({ color: 2, weight: 1, path: [140, 280, 610, 283], anchor: 'tray-0' })
  expect(clean(p)).toEqual(p)
  frame(p).ink[0].anchor = 'untrusted'
  expect(clean(p)).toBeNull()
})

test('prediction pauses before the final numerical event, even if the film ends on an annotated diagram', () => {
  const p = fresh('give')
  edit(p, 0, 1, 3)
  math.setView(p, 'pair')
  math.setView(p, 'bar')
  expect(math.predictAt(p)).toBe(1)
  expect(math.visibleCounts(script(p).shots[0], script(p).shots[1], 0)).toEqual([8, 2])
  expect(
    math
      .visibleCounts(script(p).shots[0], script(p).shots[1], 0.5)
      .reduce((a: number, b: number) => a + b, 0),
  ).toBe(10)
  expect(math.visibleCounts(script(p).shots[0], script(p).shots[1], 1)).toEqual([5, 5])
})
test('a pupil can open the worked short, see all events and continue editing', () => {
  for (const english of [false, true]) {
    const p = math.worked(english)
    expect(clean(p)).toEqual(p)
    expect(check(p).code).toBe('correct')
    expect(markEquation(p, script(p).equation)).toBe('yes')
    expect(script(p).shots.length).toBeGreaterThanOrEqual(4)
    expect(script(p).shots.every((s: { caption: string }) => s.caption)).toBe(true)
    expect(script(p).shots.some((s: { paths: number[] }) => s.paths.length)).toBe(true)
  }
})

test('missing originals are located even when a grouping answer has the correct totals', () => {
  const p = fresh('bags')
  edit(p, 0, -1, 15)
  edit(p, -1, 1, 15)
  math.setView(p, 'sets', 5)
  expect(check(p)).toMatchObject({ code: 'transfer', index: 1 })
  const ordinary = fresh('bags')
  edit(ordinary, 0, 1, 15)
  math.setView(ordinary, 'sets', 5)
  expect(check(ordinary).code).toBe('correct')
})

test('changing the opening quantity breaks the model even with a correct final answer', () => {
  const p = fresh()
  edit(p, -1, 1, 5)
  math.focus(p, 0)
  edit(p, 0, -1, 1)
  expect(check(p).code).toBe('opening')
})
test('the editable gallery has separate copies and fully bilingual captions', async () => {
  // @ts-expect-error The gallery is authored with the browser before packaging.
  const { example } = await import('./examples.js')
  for (const id of ['badges', 'twins']) {
    const p = example(id, true)
    expect(clean(p)).toEqual(p)
    expect(script(p).shots[0].caption).toMatch(/Sunny/)
    script(p).shots[0].caption = ''
    expect(script(example(id, false)).shots[0].caption).toMatch(/小晴/)
    expect(script(example(id, true)).shots[0].caption).toMatch(/Sunny/)
  }
})
