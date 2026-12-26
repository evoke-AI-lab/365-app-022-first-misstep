import { source, spec, limit, namesFor } from './stories.js'
export { spec, storyIds } from './stories.js'
export const MAX = 24,
  SHOTS = 14
export const views = ['stage', 'pair', 'bar', 'sets', 'floor']
export const script = (p) => p.takes[p.side]
export const frame = (p) => script(p).shots[script(p).index]
export const last = (p) => script(p).shots.at(-1)
export const counts = (f) => f.piles.map((x) => x.length)
const copy = (v) => JSON.parse(JSON.stringify(v))
const integer = (n, min, max) => Number.isInteger(n) && n >= min && n <= max
const item = (size, cap) => Array.isArray(size) && size.length <= cap
const text = (s, n) =>
  typeof s === 'string' && s.length <= n && !/[\x00-\x08\x0B-\x1F\u202a-\u202e\u2066-\u2069]/u.test(s)
const sameKeys = (x, keys) =>
  !!x &&
  typeof x === 'object' &&
  !Array.isArray(x) &&
  Object.keys(x).sort().join(' ') === keys.split(' ').sort().join(' ')
const seq = (n, start) => Array.from({ length: n }, (_, i) => i + start)
function start(p, scene) {
  const m = spec(p),
    [a, b] = m.start
  return {
    index: 0,
    next: a + b + 1,
    equation: '',
    why: '',
    shots: [
      {
        piles: [seq(a, 1), seq(b, a + 1)],
        scene,
        view: 'stage',
        size: 2,
        hold: 2,
        caption: '',
        ink: [],
        pins: [],
        paths: [],
        places: [],
        block: 'start',
      },
    ],
  }
}
export function fresh(id = 'stars', numbers) {
  const s = source(id)
  if (!s || (numbers && !limit(s.kind, numbers))) throw Error('Invalid story settings')
  const p = {
    type: 'math-story-1',
    id,
    numbers: [...(numbers || s.numbers)],
    actors: [...s.actors],
    names: ['', ''],
    prop: s.prop,
    item: '',
    draw: [],
    question: '',
    side: 0,
    takes: [],
  }
  p.takes.push(start(p, s.scene))
  if (spec(p).twin) p.takes.push(start(p, s.scene))
  return p
}
export function reverse(p) {
  if (!spec(p).twin) return false
  p.side = 1 - p.side
  return true
}
export function resetTake(p) {
  p.takes[p.side] = start(p, frame(p).scene)
}
export function focus(p, index) {
  const t = script(p)
  if (!integer(index, 0, t.shots.length - 1)) return false
  t.index = index
  return true
}
export function insert(p, auto = 'manual') {
  const t = script(p)
  if (t.shots.length >= SHOTS) return false
  const f = copy(frame(p))
  f.block = auto
  f.caption = ''
  f.ink = []
  f.paths = []
  f.hold = 2
  t.shots.splice(++t.index, 0, f)
  return true
}
export function move(p, d) {
  const t = script(p),
    i = t.index
  if (!integer(i + d, 0, t.shots.length - 1)) return false
  const f = t.shots.splice(i, 1)[0]
  t.shots.splice(i + d, 0, f)
  t.index += d
  return true
}
export function remove(p) {
  const t = script(p)
  if (t.shots.length < 2) return false
  t.shots.splice(t.index, 1)
  t.index = Math.min(t.shots.length - 1, t.index)
  return true
}
function autoShot(p, key, force = false) {
  const t = script(p),
    f = frame(p)
  if (t.index < t.shots.length - 1) return true
  if (!force && (f.block === key || f.block === 'manual')) return true
  if (t.shots.length === 1 && p.id === 'free' && f.block === 'start' && !f.ink.length && !f.caption) {
    f.block = key
    return true
  }
  return insert(p, key)
}
// Marks on a mat are in local coordinates, independent of screen size.
export function place(p, id, u, v) {
  const f = frame(p)
  if (!f.piles.some((a) => a.includes(id)) || ![u, v].every((x) => Number.isFinite(x) && x >= 0 && x <= 1))
    return false
  f.pins = f.pins.filter(([token]) => token !== id)
  f.pins.push([id, Math.round(u * 1000), Math.round(v * 1000)])
  return true
}
// A recording key groups neighbouring gestures in the same direction, never by a timer.
export function edit(p, from, to, n = 1, id = null, newShot = false) {
  if (!integer(n, 1, MAX) || !integer(from, -1, 1) || !integer(to, -1, 1) || from === to) return false
  const old = frame(p),
    before = counts(old),
    t = script(p)
  if (from !== -1 && (before[from] < n || (id !== null && !old.piles[from].includes(id)))) return false
  if (to !== -1 && before[to] + n > MAX) return false
  if (t.next + n >= 100000) return false
  const m = spec(p),
    key = 'op' + (from + 1) + (to + 1)
  const grouping = m.size && old.view === 'sets' && to >= 0 && before[to] > 0 && before[to] % old.size === 0
  if (!autoShot(p, key, newShot || grouping || !!old.caption || old.ink.length > 0)) return false
  const f = frame(p),
    taken = []
  if (from === -1) {
    for (let i = 0; i < n; i++) taken.push(t.next++)
  } else {
    const src = f.piles[from]
    if (id !== null) taken.push(...src.splice(src.indexOf(id), 1))
    if (n > taken.length) taken.push(...src.splice(src.length - (n - taken.length)))
    f.pins = f.pins.filter(([token]) => !taken.includes(token))
    f.places = f.places.filter(([token]) => !taken.includes(token))
  }
  if (to !== -1) f.piles[to].push(...taken)
  return true
}
export function setView(p, view, size = frame(p).size) {
  if (!views.includes(view) || !integer(size, 2, 8)) return false
  if (view !== frame(p).view || (view === 'sets' && size !== frame(p).size)) {
    if (!autoShot(p, 'lens', !!frame(p).ink.length || !!frame(p).caption || frame(p).block === 'lens'))
      return false
    frame(p).view = view
    frame(p).size = size
  }
  return true
}
// Match both ends of each object. A deletion followed by an addition is not a transfer.
export function delta(f, g) {
  const at = (s, i) => (s.piles[0].includes(i) ? 0 : s.piles[1].includes(i) ? 1 : -1)
  const ids = new Set([...f.piles.flat(), ...g.piles.flat()])
  return Array.from(ids)
    .map((id) => ({ id, from: at(f, id), to: at(g, id) }))
    .filter((x) => x.from !== x.to)
}
export function movement(f, g) {
  if (!f) return { kind: 'opening', n: 0 }
  const d = delta(f, g)
  if (!d.length) return { kind: f.view !== g.view ? 'lens' : 'hold', n: 0 }
  const { from, to } = d[0]
  return {
    kind: d.some((k) => k.from !== from || k.to !== to)
      ? 'mixed'
      : from === -1
        ? 'add'
        : to === -1
          ? 'take'
          : 'give',
    from,
    to,
    n: d.length,
  }
}
export function check(p) {
  const m = spec(p),
    t = script(p),
    f = t.shots.at(-1),
    [l, r] = counts(f),
    [a, b, c] = p.numbers
  const status = (code, more = {}) => ({ code, l, r, ...more })
  if (!m.end) return status('free')
  if (t.shots.length === 1 && !m.pair && l === m.start[0] && r === m.start[1]) return status('start')
  if (counts(t.shots[0]).some((v, i) => v !== m.start[i] && (!m.twin || i === 0))) return status('opening')
  const lostAt = () => {
    for (let i = 1; i < t.shots.length; i++) {
      if (delta(t.shots[i - 1], t.shots[i]).some((k) => k.from === -1 || k.to === -1)) return i
    }
    return 0
  }
  if (m.twin) {
    if (l !== a) return status('known')
    if (r === l) return status('same')
    if (l > r !== m.more) return status('direction')
    if (Math.abs(l - r) !== b) return status('distance')
  } else if (m.pair) {
    if (l !== a || r !== b) return status('keep')
    if (!['bar', 'pair'].includes(f.view) && !f.ink.length) return status('pair')
  } else if (m.kind === 'part') {
    if (l !== b) return status('known')
    if (l + r !== a) return status('sum')
  } else if (m.size) {
    if (m.kind !== 'times' && l + r !== a) return status('total')
    if (l !== m.end[0] || r !== m.end[1]) return status(m.kind === 'times' ? 'product' : 'all')
    const interrupted = m.kind !== 'times' && lostAt()
    if (interrupted) return status('transfer', { index: interrupted })
    if (f.view !== 'sets' || f.size !== m.size) return status('sets')
  } else if (m.travel) {
    const [from, to, n] = m.travel
    if (l + r !== a + b) return status('total')
    if (l !== m.end[0] || r !== m.end[1]) {
      if (m.kind === 'equal') return status('fair')
      return status(counts(f)[to] < m.start[to] ? 'wrongway' : 'pass')
    }
    const interrupted = lostAt()
    if (interrupted) return status('transfer', { index: interrupted })
    if (delta(t.shots[0], f).filter((d) => d.from === from && d.to === to).length !== n)
      return status('transfer')
  } else {
    if (r !== 0) return status('one')
    if (
      m.intermediate !== undefined &&
      !t.shots.slice(1, -1).some((s) => s.piles[0].length === m.intermediate && s.piles[1].length === 0)
    )
      return status('middle')
    if (l !== m.end[0])
      return status(
        m.rewind ? 'rewind' : l > a !== m.end[0] > a && m.intermediate === undefined ? 'sign' : 'count',
      )
  }
  return status('correct')
}
export function segments(p) {
  let time = 0
  return script(p).shots.map((f, i, shots) => {
    const d = i ? delta(shots[i - 1], f).length : f.piles.flat().length
    const duration = d ? 710 + Math.min(d, 12) * 72 : 520
    const start = time,
      arrive = time + duration
    time = arrive + f.hold * 540
    return { from: Math.max(0, i - 1), to: i, start, arrive, end: time }
  })
}
export function locate(timeline, ms) {
  const s = timeline.find((s) => ms < s.end) || timeline.at(-1)
  return { ...s, progress: Math.min(1, Math.max(0, (ms - s.start) / (s.arrive - s.start))) }
}
export function normal(s) {
  return s
    .replace(/[０-９]/g, (d) => String.fromCharCode(d.charCodeAt(0) - 65248))
    .replace(/[\s]/g, '')
    .replaceAll('＋', '+')
    .replaceAll('＝', '=')
    .replace(/[-－]/g, '−')
    .replace(/[xX*]/g, '×')
    .replaceAll('/', '÷')
}
// Only integer arithmetic. No expression evaluator, DOM, or executable project fields.
function value(s) {
  if (!/^(?:0|[1-9]\d?)(?:[+−×÷](?:0|[1-9]\d?)){0,7}$/.test(s)) return null
  const nums = s.split(/[+−×÷]/).map(Number),
    ops = s.match(/[+−×÷]/g) || []
  let group = nums[0],
    v = 0
  for (let i = 0; i < ops.length; i++) {
    const op = ops[i],
      n = nums[i + 1]
    if (op === '×') group *= n
    else if (op === '÷') {
      if (!n || group % n) return null
      group /= n
    } else {
      v += group
      group = op === '+' ? n : -n
    }
  }
  return { nums, ops, value: v + group }
}
function parse(eq) {
  const halves = normal(eq).split('=')
  if (halves.length !== 2) return null
  const l = value(halves[0]),
    r = value(halves[1])
  if (!l || !r || (!l.ops.length && !r.ops.length)) return null
  return { values: [l.value, r.value], nums: l.nums.concat(r.nums), ops: l.ops.concat(r.ops) }
}
export function markEquation(p, eq) {
  if (typeof eq !== 'string' || eq.length > 50) return 'syntax'
  const g = parse(eq)
  if (!g) return 'syntax'
  if (g.values[0] !== g.values[1]) return 'untrue'
  const m = spec(p)
  if (!m.end) return 'valid'
  const sorted = (nums) => [...nums].sort((a, b) => a - b).join(',')
  const family = (ops) =>
    ops.every((x) => x === '+' || x === '−')
      ? 'add'
      : ops.every((x) => x === '×' || x === '÷')
        ? 'multiply'
        : 'mixed'
  for (const fact of [m.equation, ...(m.also || [])]) {
    const target = parse(fact)
    if (sorted(target.nums) === sorted(g.nums) && family(target.ops) === family(g.ops)) return 'yes'
  }
  if (
    m.size &&
    g.ops.length === m.packs - 1 &&
    g.ops.every((o) => o === '+') &&
    sorted(g.nums) === sorted([...Array(m.packs).fill(m.size), m.size * m.packs])
  )
    return 'yes'
  return 'unrelated'
}
export function clean(p) {
  try {
    if (
      !sameKeys(p, 'type id numbers actors names prop item draw question side takes') ||
      p.type !== 'math-story-1' ||
      typeof p.id !== 'string' ||
      !source(p.id)
    )
      return null
    const { kind } = source(p.id)
    const takeCount = ['more', 'less'].includes(kind) ? 2 : 1
    if (
      !limit(kind, p.numbers) ||
      !item(p.actors, 2) ||
      p.actors.length !== 2 ||
      !p.actors.every((a) => integer(a, 0, 3)) ||
      !integer(p.prop, 0, 9) ||
      !integer(p.side, 0, takeCount - 1) ||
      !item(p.takes, takeCount) ||
      p.takes.length !== takeCount
    )
      return null
    if (
      !item(p.names, 2) ||
      p.names.length !== 2 ||
      !p.names.every((a) => text(a, 12)) ||
      !text(p.item, 12) ||
      !text(p.question, 160)
    )
      return null
    let points = 0
    const ink = (strokes) =>
      item(strokes, 80) &&
      strokes.every(
        (o) =>
          (sameKeys(o, 'color weight path') ||
            (sameKeys(o, 'color weight path anchor') &&
              ['tray-0', 'tray-1', 'plot', 'actor-0', 'actor-1'].includes(o.anchor))) &&
          integer(o.color, 0, 7) &&
          integer(o.weight, 1, 3) &&
          item(o.path, 1536) &&
          o.path.length >= 2 &&
          !(o.path.length % 2) &&
          (points += o.path.length) <= 88000 &&
          o.path.every((n) => integer(n, 0, 1000)),
      )
    if (
      !ink(p.draw) ||
      (p.prop === 9 && !p.draw.length) ||
      p.actors[0] === p.actors[1] ||
      (kind !== 'free' && p.question !== '')
    )
      return null
    if ([false, true].some((english) => new Set(namesFor(p, english)).size < 2)) return null
    for (const t of p.takes) {
      if (
        !sameKeys(t, 'shots index next equation why') ||
        !integer(t.next, 1, 100000) ||
        !item(t.shots, SHOTS) ||
        !integer(t.index, 0, t.shots.length - 1) ||
        !text(t.equation, 50) ||
        !text(t.why, 160)
      )
        return null
      for (const s of t.shots) {
        if (
          !sameKeys(s, 'piles pins paths places ink caption view block scene hold size') ||
          !integer(s.scene, 0, 3) ||
          !integer(s.size, 2, 8) ||
          !integer(s.hold, 1, 6) ||
          !views.includes(s.view) ||
          !text(s.caption, 72) ||
          !text(s.block, 10) ||
          !/^(?:start|manual|motion|equal|lens|op[0-2][0-2])$/.test(s.block) ||
          !ink(s.ink)
        )
          return null
        if (
          !item(s.piles, 2) ||
          s.piles.length !== 2 ||
          !s.piles.every((x) => item(x, MAX) && x.every((i) => integer(i, 1, t.next - 1)))
        )
          return null
        if (
          !item(s.paths, 50) ||
          !s.paths.every(
            (a) =>
              item(a, 2) &&
              a.length === 2 &&
              (integer(a[0], 1, t.next - 1) || a[0] === -1 || a[0] === -2) &&
              item(a[1], 82) &&
              a[1].length >= 6 &&
              a[1].length % 2 === 0 &&
              a[1].every((n) => integer(n, -2000, 2000)),
          )
        )
          return null
        const ids = s.piles.flat()
        if (
          !item(s.places, 50) ||
          !s.places.every(
            (a) =>
              item(a, 3) &&
              a.length === 3 &&
              [...ids, -1, -2].includes(a[0]) &&
              a.slice(1).every((n) => integer(n, 0, 1000)),
          ) ||
          new Set(s.places.map((a) => a[0])).size !== s.places.length
        )
          return null
        if (
          new Set(ids).size !== ids.length ||
          !item(s.pins, MAX * 2) ||
          !s.pins.every(
            (arr) =>
              item(arr, 3) &&
              arr.length === 3 &&
              ids.includes(arr[0]) &&
              integer(arr[1], 0, 1000) &&
              integer(arr[2], 0, 1000),
          ) ||
          new Set(s.pins.map((arr) => arr[0])).size !== s.pins.length
        )
          return null
      }
    }
    return copy(p)
  } catch {
    return null
  }
}

// Store the shape of the gesture relative to its chord. Endpoints can then move when
// a different screen or a larger group rearranges the two trays.
export function track(p, id, samples) {
  const f = frame(p)
  if (![...f.piles.flat(), -1, -2].includes(id) || samples.length < 3 || script(p).index === 0) return false
  const a = samples[0],
    z = samples.at(-1),
    number = Math.min(40, samples.length - 1),
    points = []
  for (let i = 0; i <= number; i++) {
    const t = i / number,
      pt = samples[Math.round(t * (samples.length - 1))]
    for (let axis = 0; axis < 2; axis++)
      points.push(Math.round((pt[axis] - a[axis] - (z[axis] - a[axis]) * t) * 1000))
  }
  f.paths = f.paths.filter(([k]) => id !== k)
  f.paths.push([id, points])
  return true
}
export function offset(f, id, t) {
  const curve = f.paths.find((a) => a[0] === id)?.[1]
  if (!curve) return null
  const k = t * (curve.length / 2 - 1),
    i = Math.min(Math.floor(k), curve.length / 2 - 2),
    d = k - i
  return [0, 1].map((j) => (curve[2 * i + j] * (1 - d) + curve[2 * i + j + 2] * d) / 1000)
}
export function block(p, id, x, y, samples = []) {
  let f = frame(p)
  if (
    f.view !== 'floor' ||
    ![...f.piles.flat(), -1, -2].includes(id) ||
    ![x, y].every((n) => Number.isFinite(n) && n >= 0 && n <= 1)
  )
    return false
  const t = script(p)
  if (t.index === t.shots.length - 1 && f.block !== 'manual' && !insert(p, 'motion')) return false
  f = frame(p)
  f.places = f.places.filter(([key]) => key !== id)
  f.places.push([id, Math.round(x * 1000), Math.round(y * 1000)])
  track(p, id, samples)
  return true
}
export const nextLesson = () => fresh('give')

// Keep the two counts conservative while an object changes hands. Newly added
// and removed objects count only once they cross the middle of their path.
export function visibleCounts(before, after, time) {
  if (time >= 1) return counts(after)
  const values = counts(before)
  const changes = delta(before, after),
    n = changes.length
  changes.forEach(({ from, to }, i) => {
    const delay = n > 1 ? (Math.min(0.48, (n - 1) * 0.084) * i) / (n - 1) : 0
    if (time < delay + (1 - delay) * 0.5) return
    if (from !== -1) values[from]--
    if (to !== -1) values[to]++
  })
  return values
}
export function predictAt(p) {
  const shots = script(p).shots
  for (let i = shots.length - 1; i > 0; i--) if (delta(shots[i - 1], shots[i]).length) return i
  return shots.length - 1
}
// The example is a real editable take, never a pre-rendered explanation of the opening task.
export function worked(english = false) {
  const p = fresh('give', [6, 2, 2])
  const caption = (zh, en, hold = 3) => {
    const f = frame(p)
    f.caption = english ? en : zh
    f.hold = hold
  }
  caption('小晴有 6 個菠蘿包，阿樂有 2 個。', 'Sunny has 6 pineapple buns. Lok has 2.')
  const pass = (id, h) => {
    edit(p, 0, 1, 1, id)
    track(p, id, [
      [0, 0],
      [0.1, -h * 0.63],
      [0.22, -h],
      [0.31, -h * 0.7],
      [0.4, 0],
    ])
  }
  pass(3, 0.33)
  caption('小晴先把一個交給阿樂。', 'Sunny passes one bun to Lok.', 2)
  pass(6, 0.42)
  caption('再交一個。兩人現在各有多少個？', 'One more. How many does each have now?', 3)
  setView(p, 'pair')
  caption('我把菠蘿包逐一配對，兩行剛好一樣長。', 'I matched each bun. The two rows are the same length.', 4)
  setView(p, 'bar')
  caption('阿樂的 2 個，加上收到的 2 個，共有 4 個。', 'Lok started with 2 and received 2. Now Lok has 4.', 4)
  script(p).equation = '2+2=4'
  script(p).why = english
    ? 'Two buns changed hands. There are still 8 buns in all.'
    : '兩個菠蘿包換了主人，合起來仍然有 8 個。'
  return p
}
