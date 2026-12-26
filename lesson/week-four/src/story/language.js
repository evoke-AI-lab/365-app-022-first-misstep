import { en, tx, esc } from '../shared/ui.js'
import { counts, script, spec, frame, movement, markEquation } from './model.js'
import { namesFor, prompt, props } from './stories.js'

export const toolNames = () => [
  ['stage', tx("k4dd41133dbbd"), 'Drama'],
  ['pair', tx("k0121ec6875d5"), 'Columns2'],
  ['bar', tx("kc3f7d55426ce"), 'ChartNoAxesGantt'],
  ['sets', tx("k6a3377939a65"), 'Boxes'],
  ['floor', tx("k51f955d190a8"), 'Move'],
]
export function rich(p) {
  const text = prompt(p, en()),
    names = namesFor(p, en())
  if (p.id === 'free') return esc(text)
  let out = ''
  for (let i = 0; i < text.length;) {
    const token = names.findIndex((n) => text.startsWith(n, i))
    if (token >= 0) {
      out += '<b class="role' + token + '">' + esc(names[token]) + '</b>'
      i += names[token].length
    } else if (/\d/.test(text[i])) {
      const n = text.slice(i).match(/^\d+/)[0]
      out += '<strong>' + n + '</strong>'
      i += n.length
    } else out += esc(text[i++])
  }
  return out
}
export function shortName(p, index, long = false) {
  const t = script(p),
    f = t.shots[index],
    last = t.shots[index - 1]
  const m = movement(last, f),
    names = namesFor(p, en())
  const view = toolNames().find((v) => v[0] === f.view)[1]
  if (!index) return spec(p).rewind ? tx("k0d41a5c8203f") : tx("k39f665995d3f")
  if (f.block === 'motion') return tx("k51f955d190a8")
  if (f.block === 'equal') return tx("kc5ef7d33b5a2")
  const n = m.n
  if (m.kind === 'give')
    return long
      ? names[m.from] +
          tx("kf944bd5d0fd1") +
          (en() ? n + ' to ' + names[m.to] : names[m.to] + ' ' + n + props[p.prop][0])
      : tx("k23194accf545") + n
  if (m.kind === 'add') return (long ? names[m.to] + ' ' : '') + tx("k8b8a196e9fbf") + n
  if (m.kind === 'take') return (long ? names[m.from] + ' ' : '') + tx("kf1d7fc0b32c7") + n
  if (m.kind === 'lens') return f.view === 'sets' ? tx("k5588df068200") + f.size : view
  if (f.ink.length) return tx("k0f5f20208161")
  if (f.caption) return tx("k8ed046ccafd9")
  if (m.kind === 'mixed') return tx("k7dc92f09c149")
  return tx("k5317f563a7f4")
}
export function describe(p, index = script(p).index, masked = false) {
  const f = script(p).shots[index],
    names = namesFor(p, en()),
    n = counts(f)
  if (masked) return tx("kdb49212f1127")
  return names[0] + ' ' + n[0] + '　·　' + names[1] + ' ' + n[1]
}
export function director(p) {
  const m = spec(p),
    [a, b] = counts(frame(p)),
    [A, B] = namesFor(p, en()),
    f = frame(p)
  if (f.caption) return f.caption
  if (script(p).index < script(p).shots.length - 1)
    return tx("k75f7153cb60b")
  if (f.view === 'floor')
    return tx("k70d853fa9949")
  if (m.twin) {
    if (f.view === 'bar' || f.view === 'pair')
      return tx("kef060d7788b3")
    if (!b)
      return tx("k47b618f0b2cf")
    if (a === b)
      return tx("k1a114039b1f2")
    return tx("k82fd84005bea")
  }
  if (m.kind === 'free')
    return tx("k4a0a3b4a7736")
  if (m.pair)
    return tx("k1b9f84a48bd8")
  if (m.size)
    return tx("ke780dfeab488")
  if (m.travel)
    return tx("k87ca9394d78a")
  if (m.kind === 'part')
    return tx("k567b6c9a8da1")
  if (m.rewind)
    return tx("k7a11b414351a")
  if (m.intermediate !== undefined)
    return tx("kf7555fc3bdcf")
  return tx("k28fe9dbc89ba")
}
export function cue(p, code) {
  const [A, B] = namesFor(p, en()),
    m = spec(p)
  const [a, b] = p.numbers
  const choose = {
    start: director(p),
    opening: tx("k0b0d74cefd03"),
    known:
      tx("ke43125d9c0b3") +
      A +
      tx("ka765fc611f1f"),
    same: tx("k616bd84f0f23"),
    direction: tx("keb57549ca7c6"),
    distance: tx("k23abb2e151fe"),
    keep: tx("kcfc30ad7bdb9"),
    pair: tx("kd0f61f288a82"),
    sum: tx("k06c290963396"),
    total: tx("k16fdc56c1a0d"),
    product: tx("k484f86db8c45"),
    all: tx("kc954b69347e0") + B + tx("ka7c46903e065"),
    sets: tx("kf5e861f48cbf"),
    fair: tx("k3e2291a00fed"),
    wrongway: tx("k5997b9c0679e"),
    pass: tx("kf94a94cb88f8"),
    transfer: tx("k7fb56378662a"),
    one:
      tx("kf53311670fbe") +
      A +
      tx("k4bc9db766cf8"),
    middle: tx("kac62d8ffe6d3"),
    rewind: tx("k3d9b1a98bf6c"),
    sign: tx("kafa1c3d737a0"),
    count: tx("kf2542724e2ab"),
    correct: m.pair
      ? tx("k381573042cea")
      : tx("k728305893c48"),
    free: tx("k6c6dd8c2a79f"),
  }
  return choose[code] || choose.start
}
export function equationCopy(p, eq) {
  return {
    syntax: tx("kd54205e3582d"),
    untrue: tx("k3945519eca17"),
    unrelated: tx("k73b53e969d4c"),
    valid: tx("ka4ef5960a0b7"),
    yes: tx("k826bfea1a1ac"),
  }[markEquation(p, eq)]
}
export function help() {
  return {
    intro: tx("k8730fda48e72"),
    steps: [
      [
        tx("k51d6912322ed"),
        tx("k0c53018a0555"),
      ],
      [
        tx("kde5e56783611"),
        tx("k4dfcfad2e513"),
      ],
      [
        tx("kcb7eaf09382f"),
        tx("k6924a9da60de"),
      ],
      [
        tx("k16d7dfb83d83"),
        tx("k7ed5d6ffc2a6"),
      ],
      [
        tx("k860a240085bc"),
        tx("k3c1700e83335"),
      ],
    ],
    limit: tx("kbc9e4532a565"),
    sources: [
      [
        tx("k6ed9abce7b04"),
        'https://www.ate.gov.hk/tchinese/doc/ME24_2021/ME24_HKTA%20Wun%20Tsuen%20School.pdf#page=2',
      ],
      [
        tx("k0b0c940a4922"),
        'https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/ma/res/pri/1n1_4.pdf#page=1',
      ],
    ],
    credit: tx("k82828b9db223"),
  }
}
