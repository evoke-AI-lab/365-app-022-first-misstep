// Scene, counter, cast, known numbers. Every question is deterministic in both languages.
export const cast = [
  ['小晴', 'Sunny'],
  ['阿樂', 'Lok'],
  ['小悠', 'Yau'],
  ['安安', 'On'],
]
export const props = [
  ['張', '星星貼紙', 'star sticker', 'star stickers'],
  ['個', '蘋果', 'apple', 'apples'],
  ['個', '冬甩', 'doughnut', 'doughnuts'],
  ['隻', '紙船', 'paper boat', 'paper boats'],
  ['個', '菠蘿包', 'pineapple bun', 'pineapple buns'],
  ['粒', '糖果', 'sweet', 'sweets'],
  ['個', '籃球', 'basketball', 'basketballs'],
  ['顆', '士多啤梨', 'strawberry', 'strawberries'],
  ['輛', '玩具車', 'toy car', 'toy cars'],
  ['件', '自製道具', 'prop', 'props'],
]
export const sets = [
  ['維港碼頭', 'The pier'],
  ['街角麵包店', 'Bakery'],
  ['校園運動日', 'Sports day'],
  ['山頂賞月', 'Moonlight'],
]
export const families = [
  ['比較', 'Compare'],
  ['移送', 'Transfer'],
  ['增減', 'Change'],
  ['部分與整體', 'Parts & whole'],
  ['分組', 'Groups'],
  ['兩步題', 'Two steps'],
]
const bank = [
  // key, mathematical structure, short title, scene, prop, actors, known facts, family
  ['stars', 'more', '星星貼紙', 'Star stickers', 0, 0, 0, 1, 8, 3, 0, 0],
  ['small', 'less', '水果小攤', 'Fruit stall', 1, 1, 3, 2, 7, 4, 0, 0],
  ['island', 'gap', '紙船比賽', 'Boat race', 0, 3, 1, 2, 5, 9, 0, 0],
  ['market', 'more', '夜市小店', 'Night market', 3, 8, 2, 3, 13, 6, 0, 0],
  ['give', 'give', '分享茶點', 'Sharing buns', 1, 4, 0, 1, 8, 2, 3, 1],
  ['loan', 'back', '體育課借球', 'Borrow a ball', 2, 6, 3, 2, 3, 10, 4, 1],
  ['fair', 'equal', '一樣多的糖果', 'A fair share', 3, 5, 2, 1, 12, 4, 0, 1],
  ['fleet', 'equal', '兩支船隊', 'Two fleets', 0, 3, 0, 3, 5, 13, 0, 1],
  ['arrive', 'add', '出爐了', 'Fresh batch', 1, 2, 1, 2, 6, 5, 0, 2],
  ['leave', 'take', '獎勵貼紙', 'Rewards', 2, 0, 3, 0, 14, 6, 0, 2],
  ['before', 'before', '神秘的果籃', 'Mystery basket', 0, 1, 2, 3, 9, 4, 0, 2],
  ['after', 'spent', '送出之前', 'Before the gift', 3, 5, 0, 1, 7, 5, 0, 2],
  ['all', 'join', '合放一籃', 'One basket', 1, 7, 3, 0, 7, 8, 0, 3],
  ['hidden', 'part', '看不見的一袋', 'Hidden bag', 2, 8, 1, 2, 15, 9, 0, 3],
  ['ferry', 'part', '碼頭展覽', 'Pier exhibition', 0, 3, 2, 0, 18, 7, 0, 3],
  ['together', 'join', '球場集合', 'Team up', 2, 6, 0, 1, 4, 9, 0, 3],
  ['trays', 'times', '一盤又一盤', 'Tray after tray', 1, 2, 0, 3, 4, 3, 0, 4],
  ['bags', 'share', '禮物袋', 'Gift bags', 3, 5, 1, 0, 15, 3, 0, 4],
  ['sets', 'pack', '收拾球具', 'Pack up', 2, 6, 2, 1, 12, 4, 0, 4],
  ['boxes', 'times', '迷你車盒', 'Mini garages', 0, 8, 3, 2, 3, 5, 0, 4],
  ['sale', 'plusminus', '下午茶', 'Tea time', 1, 4, 0, 1, 5, 6, 4, 5],
  ['restock', 'minusplus', '補充物資', 'Top up', 2, 0, 1, 3, 12, 5, 2, 5],
  ['party', 'plusminus', '月夜聚會', 'Moon party', 3, 7, 2, 0, 8, 7, 9, 5],
  ['boats', 'minusplus', '紙船工作坊', 'Boat workshop', 0, 3, 3, 1, 10, 6, 8, 5],
]
export const stories = bank.map(([id, kind, zh, en, scene, prop, l, r, a, b, c, family]) => ({
  id,
  kind,
  name: [zh, en],
  scene,
  prop,
  actors: [l, r],
  numbers: [a, b, c],
  family,
}))
export const storyIds = stories.map((s) => s.id)
const blank = { id: 'free', kind: 'free', scene: 0, prop: 0, actors: [0, 1], numbers: [0, 0, 0], family: -1 }
export const source = (id) => (id === 'free' ? blank : stories.find((s) => s.id === id))
export const namesFor = (p, eng = false) => p.actors.map((n, i) => p.names[i] || cast[n][+eng])
export function unit(p, eng = false, n = 2) {
  const v = props[p.prop]
  if (p.prop === 9 && p.item) return eng ? p.item : '件' + p.item
  return eng ? v[n === 1 ? 2 : 3] : v[0] + v[1]
}
export function limit(kind, v) {
  if (!Array.isArray(v) || v.length !== 3 || !v.every((i) => Number.isInteger(i) && i >= 0 && i <= 24))
    return false
  const [a, b, c] = v
  if (kind === 'free') return a + b + c === 0
  if (!a || !b) return false
  if (!['give', 'back', 'minusplus', 'plusminus'].includes(kind) && c !== 0) return false
  switch (kind) {
    case 'more':
    case 'less':
      return a > b && a + b <= 24
    case 'gap':
      return a !== b
    case 'give':
      return c > 0 && c <= a && c + b <= 24
    case 'back':
      return c > 0 && c <= b && c + a <= 24
    case 'equal':
      return (a + b) % 2 === 0 && a !== b
    case 'join':
    case 'add':
    case 'spent':
      return a + b <= 24
    case 'before':
    case 'part':
    case 'take':
      return a > b
    case 'times':
      return a * b <= 24 && a > 1 && b > 1 && b <= 6 && a <= 8
    case 'share':
    case 'pack':
      return a % b === 0 && b >= 2 && b <= 8 && a / b >= 2 && a / b <= 8
    case 'minusplus':
      return a > b && c > 0 && a - b + c <= 24
    case 'plusminus':
      return a + b <= 24 && c > 0 && a + b >= c
    default:
      return false
  }
}
export function spec(p) {
  const [a, b, c] = p.numbers,
    kind = source(p.id).kind
  const out = (start, end, examples, equation, answer, extra = {}) => ({
    start,
    end,
    kind,
    examples,
    equation,
    answer,
    ...extra,
  })
  const plus = (l, r) => l + '+' + r + '=' + (l + r)
  const minus = (l, r) => l + '−' + r + '=' + (l - r)
  switch (kind) {
    case 'more':
    case 'less': {
      const more = (kind === 'more') !== (p.side === 1),
        n = a + (more ? -b : b)
      return out(
        [a, 0],
        [a, n],
        [[-1, 1, a], more ? [1, -1, b] : [-1, 1, b]],
        more ? minus(a, b) : plus(a, b),
        n,
        { twin: true, more },
      )
    }
    case 'gap':
      return out([a, b], [a, b], [], minus(Math.max(a, b), Math.min(a, b)), Math.abs(a - b), { pair: true })
    case 'give':
      return out([a, b], [a - c, b + c], [[0, 1, c]], plus(b, c), b + c, {
        travel: [0, 1, c],
        also: [minus(a, c)],
      })
    case 'back':
      return out([a, b], [a + c, b - c], [[1, 0, c]], plus(a, c), a + c, {
        travel: [1, 0, c],
        also: [minus(b, c)],
      })
    case 'equal': {
      const n = (a + b) / 2,
        t = Math.abs(a - b) / 2,
        travel = a > b ? [0, 1, t] : [1, 0, t]
      return out([a, b], [n, n], [travel], minus(Math.max(a, b), t), t, {
        travel,
        also: [plus(Math.min(a, b), t), 2 * t + '÷2=' + t],
      })
    }
    case 'add':
      return out([a, 0], [a + b, 0], [[-1, 0, b]], plus(a, b), a + b)
    case 'take':
      return out([a, 0], [a - b, 0], [[0, -1, b]], minus(a, b), a - b)
    case 'before':
      return out([a, 0], [a - b, 0], [[0, -1, b]], minus(a, b), a - b, { rewind: true })
    case 'spent':
      return out([a, 0], [a + b, 0], [[-1, 0, b]], plus(a, b), a + b, { rewind: true })
    case 'join':
      return out([a, b], [a + b, 0], [[1, 0, b]], plus(a, b), a + b, { travel: [1, 0, b] })
    case 'part':
      return out([b, 0], [b, a - b], [[-1, 1, a - b]], minus(a, b), a - b)
    case 'times':
      return out(
        [0, 0],
        [a * b, 0],
        Array.from({ length: b }, () => [-1, 0, a]),
        a + '×' + b + '=' + a * b,
        a * b,
        { size: a, packs: b },
      )
    case 'share':
    case 'pack': {
      const step = kind === 'share' ? a / b : b
      return out(
        [a, 0],
        [0, a],
        Array.from({ length: a / step }, () => [0, 1, step]),
        a + '÷' + b + '=' + a / b,
        a / b,
        { size: step, packs: a / step },
      )
    }
    case 'plusminus':
      return out(
        [a, 0],
        [a + b - c, 0],
        [
          [-1, 0, b],
          [0, -1, c],
        ],
        a + '+' + b + '−' + c + '=' + (a + b - c),
        a + b - c,
        { intermediate: a + b },
      )
    case 'minusplus':
      return out(
        [a, 0],
        [a - b + c, 0],
        [
          [0, -1, b],
          [-1, 0, c],
        ],
        a + '−' + b + '+' + c + '=' + (a - b + c),
        a - b + c,
        { intermediate: a - b },
      )
    default:
      return out([0, 0], null, [], '', null)
  }
}
export function prompt(p, english = false) {
  const [A, B] = namesFor(p, english),
    [a, b, c] = p.numbers,
    m = spec(p)
  const zip = (z, e) => (english ? e : z),
    obj = props[p.prop],
    u = obj[0],
    single = (n) => n + ' ' + unit(p, true, n)
  const name = p.prop === 9 && p.item ? p.item : obj[1]
  const N = (n) => n + ' ' + u + name,
    few = (n) => n + ' ' + u
  const init = zip(A + '有 ' + N(a) + '。', A + ' has ' + single(a) + '. ')
  const two = zip(
    A + '有 ' + N(a) + '，' + B + '有 ' + few(b) + '。',
    A + ' has ' + single(a) + ' and ' + B + ' has ' + b + '. ',
  )
  const now = zip(A + '現在有多少' + u + '？', 'How many does ' + A + ' have now?')
  const [x, y] = p.side ? [B, A] : [A, B]
  switch (m.kind) {
    case 'more':
    case 'less': {
      const greater = m.kind === 'more'
      return (
        init +
        zip(
          x + '比' + y + (greater ? '多 ' : '少 ') + few(b) + '。' + B + '有多少' + u + '？',
          x + ' has ' + b + (greater ? ' more' : ' fewer') + ' than ' + y + '. How many does ' + B + ' have?',
        )
      )
    }
    case 'gap':
      return two + zip('誰較多？多多少' + u + '？', 'Who has more, and by how many?')
    case 'give':
    case 'back': {
      const [from, to] = m.kind === 'give' ? [A, B] : [B, A]
      return (
        two +
        zip(
          from + '把 ' + few(c) + '交給' + to + '。' + to + '現在有多少' + u + '？',
          from + ' gives ' + c + ' to ' + to + '. How many does ' + to + ' have now?',
        )
      )
    }
    case 'equal':
      return (
        two +
        zip(
          '要兩人有同樣多的' + name + '，誰應給對方多少' + u + '？',
          'Who should give how many to the other so they both have the same number?',
        )
      )
    case 'add':
      return init + zip('後來又得到 ' + few(b) + '。', 'Then ' + A + ' gets ' + b + ' more. ') + now
    case 'take':
      return init + zip('後來送出 ' + few(b) + '。', 'Then ' + A + ' gives away ' + b + '. ') + now
    case 'before':
    case 'spent': {
      const gained = m.kind === 'before'
      return zip(
        A + (gained ? '收到 ' : '送出 ') + N(b) + '後，現在有 ' + few(a) + '。' + A + '原來有多少' + u + '？',
        A +
          (gained ? ' received ' : ' gave away ') +
          single(b) +
          ' and now has ' +
          a +
          '. How many did ' +
          A +
          ' have at first?',
      )
    }
    case 'join':
      return (
        two +
        zip(
          '兩人把' + name + '全放在' + A + '的盤子裏。共有多少' + u + '？',
          'They put them all on the tray of ' + A + '. How many are there altogether?',
        )
      )
    case 'part':
      return zip(
        A + '和' + B + '共有 ' + N(a) + '。' + A + '有 ' + few(b) + '，' + B + '有多少' + u + '？',
        A +
          ' and ' +
          B +
          ' have ' +
          single(a) +
          ' in all. ' +
          A +
          ' has ' +
          b +
          '. How many does ' +
          B +
          ' have?',
      )
    case 'times':
      return zip(
        A + '每份放 ' + N(a) + '，共放 ' + b + ' 份。合共有多少' + u + '？',
        A + ' makes ' + b + ' sets with ' + single(a) + ' in each. How many are there altogether?',
      )
    case 'share':
      return (
        init +
        zip(
          '請把它們全交給' + B + '平均分成 ' + b + ' 份。每份有多少' + u + '？',
          'Pass them all to ' + B + ' to share equally into ' + b + ' sets. How many in each?',
        )
      )
    case 'pack':
      return (
        init +
        zip(
          '請把它們全交給' + B + '，每 ' + few(b) + '放成一組。可放成多少組？',
          'Pass them all to ' + B + ' and make sets of ' + b + '. How many sets are there?',
        )
      )
    case 'plusminus':
      return (
        init +
        zip(
          '先收到 ' + few(b) + '，再送出 ' + few(c) + '。',
          A + ' gets ' + b + ' more and then gives away ' + c + '. ',
        ) +
        now
      )
    case 'minusplus':
      return (
        init +
        zip(
          '先送出 ' + few(b) + '，再收到 ' + few(c) + '。',
          A + ' gives away ' + b + ' and then gets ' + c + ' more. ',
        ) +
        now
      )
    default:
      return p.question || zip('請編寫自己的數學故事。', 'Write your own maths story.')
  }
}
