// The same scene graph drives the editor, the filmstrip, the cinema and exported frames.
import harbour from './art/harbour.webp'
import bakery from './art/bakery.webp'
import school from './art/school.webp'
import moon from './art/moon.webp'
import actors from './art/cast.webp'
import treasures from './art/props.webp'
import { clamp, tx, en } from '../shared/ui.js'
import { namesFor } from './stories.js'
import { counts, offset, visibleCounts } from './model.js'

const image = (url) => {
  const im = new Image()
  im.src = url
  return im
}
export const scenes = [harbour, bakery, school, moon].map(image)
const dolls = image(actors),
  objects = image(treasures)
const cropCast = [
  [77, 35, 464, 572],
  [788, 5, 320, 602],
  [141, 644, 409, 583],
  [710, 650, 438, 581],
]
const cropProp = [
  [25, 40, 374, 363],
  [449, 13, 339, 393],
  [852, 30, 384, 376],
  [9, 509, 406, 228],
  [425, 456, 398, 334],
  [837, 523, 411, 208],
  [29, 850, 361, 370],
  [449, 838, 391, 390],
  [833, 904, 414, 287],
]
export const ready = Promise.all([...scenes, dolls, objects].map((im) => im.decode()))
export const inks = ['#192c44', '#f05040', '#056fe5', '#008c73', '#ffad09', '#8b4de6', '#ffffff', '#ff80ae']
const navy = '#16283e',
  coral = '#e65730',
  mint = '#027d76'
export const hue = [coral, mint]
const dark = ['#b53b1b', '#00695f']
const shade = ['#ffad7e', '#5fd4bf']
export function canvas(w, h = w) {
  const n = document.createElement('canvas')
  n.width = Math.max(1, Math.round(w))
  n.height = Math.max(1, Math.round(h))
  return n
}
export function context(c, width = c.width, height = c.height) {
  const g = c.getContext('2d')
  g.setTransform(c.width / width, 0, 0, c.height / height, 0, 0)
  g.imageSmoothingEnabled = true
  g.imageSmoothingQuality = 'high'
  return g
}
export function rounded(g, x, y, w, h, r, fill, line = '', width = 1) {
  if (w <= 0 || h <= 0) return
  g.beginPath()
  g.roundRect(x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2)))
  if (fill) {
    g.fillStyle = fill
    g.fill()
  }
  if (line) {
    g.lineWidth = width
    g.strokeStyle = line
    g.stroke()
  }
}
export const font = (s, b = 750) =>
  b +
  ' ' +
  s +
  'px "Avenir Next", -apple-system, BlinkMacSystemFont, "PingFang HK", "PingFang TC", "Noto Sans TC", system-ui, sans-serif'
export function label(g, txt, x, y, s, color = navy, align = 'center', w = 3000, b = 750) {
  g.font = font(s, b)
  g.textAlign = align
  g.textBaseline = 'middle'
  g.fillStyle = color
  g.fillText(txt, x, y + s * 0.044, w)
}
export function shadow(g, x, y, w, h, level = 0.31) {
  g.save()
  g.translate(x, y)
  g.scale(w / 2, h / 2)
  const grad = g.createRadialGradient(0, 0, 0, 0, 0, 1)
  grad.addColorStop(0, 'rgba(51,25,12,' + level + ')')
  grad.addColorStop(0.56, 'rgba(69,33,7,' + level * 0.54 + ')')
  grad.addColorStop(1, 'rgba(56,24,4,0)')
  g.fillStyle = grad
  g.fillRect(-1, -1, 2, 2)
  g.restore()
}
export function background(g, n, w, h) {
  const im = scenes[n]
  if (!im.naturalWidth) return
  const scale = Math.max(w / im.naturalWidth, h / im.naturalHeight)
  const dw = im.naturalWidth * scale,
    dh = im.naturalHeight * scale
  g.drawImage(im, (w - dw) / 2, (h - dh) * 0.51, dw, dh)
}
function actor(g, i, x, y, h, ground = true) {
  if (!dolls.naturalWidth) return
  const a = cropCast[i],
    w = (a[2] / a[3]) * h
  if (ground) {
    shadow(g, x + h * 0.055, y - h * 0.004, w * 1.26, h * 0.108, 0.5)
    shadow(g, x, y - h * 0.004, w * 0.8, h * 0.067, 0.46)
  }
  g.drawImage(dolls, ...a, x - w * 0.5, y - h, w, h)
}
export function ink(g, lines, w, h, amount = 1, prop = false) {
  if (!lines.length) return
  g.save()
  g.lineCap = 'round'
  g.lineJoin = 'round'
  const all = lines.reduce((n, l) => n + l.path.length, 0)
  let end = amount * all
  for (const { path, weight, color } of lines) {
    const n = Math.min(path.length, Math.floor(end / 2) * 2)
    if (n < 2) break
    g.strokeStyle = inks[color]
    g.lineWidth = Math.max(
      0.6,
      Math.min(w, h) * (prop ? [0, 0.022, 0.06, 0.115] : [0, 0.007, 0.014, 0.029])[weight],
    )
    g.beginPath()
    g.moveTo((path[0] * w) / 1000, (path[1] * h) / 1000)
    if (n === 2) g.lineTo((path[0] * w) / 1000 + 0.05, (path[1] * h) / 1000 + 0.05)
    for (let i = 2; i < n; i += 2) g.lineTo((path[i] * w) / 1000, (path[i + 1] * h) / 1000)
    g.stroke()
    end -= path.length
  }
  g.restore()
}
let cachedTile, cachedLines
function handmade(lines) {
  if (cachedLines !== lines) {
    const c = canvas(228),
      g = context(c)
    rounded(g, 3, 3, 222, 222, 56, '#fffdf4', '#b99969', 6)
    g.save()
    g.translate(11, 11)
    ink(g, lines, 206, 206, 1, true)
    g.restore()
    cachedLines = lines
    cachedTile = c
  }
  return cachedTile
}
export function token(g, p, x, y, z, hover = 0) {
  if (z <= 0.01 || !objects.naturalWidth) return
  if (p.prop === 9) {
    shadow(g, x + z * 0.035, y + z * 0.46, z * 1.1, z * 0.28, 0.36)
    g.drawImage(handmade(p.draw), x - z / 2, y - z / 2, z, z)
    return
  }
  const a = cropProp[p.prop],
    s = z / Math.max(a[2], a[3]),
    w = a[2] * s,
    h = a[3] * s
  shadow(g, x + w * 0.035, y + h * 0.43 + hover * z * 0.06, w * 1.18, h * 0.4, 0.34 - hover * 0.08)
  g.drawImage(objects, ...a, x - w / 2, y - h / 2, w, h)
}
export function preview(c, kind, i, project) {
  const g = context(c),
    w = c.width,
    h = c.height
  g.clearRect(0, 0, w, h)
  if (kind === 'scene') background(g, i, w, h)
  if (kind === 'actor') actor(g, i, w * 0.5, h * 0.958, h * 0.9)
  if (kind === 'prop') token(g, { ...project, prop: i }, w * 0.5, h * 0.481, Math.min(h, w) * 0.88)
}
export function hit(box, x, y) {
  return !!box && x >= box.x && x <= box.x + box.w && y >= box.y && y <= box.y + box.h
}
export const box = (x, y, w, h) => ({ x, y, w, h })
const point = (x, y, z, side) => ({ x, y, z, side })
const mix = (a, b, p) => a + (b - a) * p
const bound = (x) => clamp(x, 0, 1)
export const ease = (x) => x * x * (3 - 2 * x)
function packed(w, h, count) {
  let best = { z: 0 }
  for (let col = 1; col <= Math.max(1, count); col++) {
    const rows = Math.ceil(Math.max(1, count) / col)
    const z = Math.min(w / col, h / rows)
    if (z > best.z) best = { z, col, rows }
  }
  return best
}
export function layout(w, h, f) {
  const tall = w / h < 1.56,
    compact = w < 580,
    diagram = ['bar', 'pair'].includes(f.view),
    group = f.view === 'sets'
  const s = Math.min(w / (tall ? 390 : 1090), h / (tall ? 346 : 426))
  const a = counts(f),
    n = Math.max(...a, 1),
    floor = f.view === 'floor'
  const actors = [],
    mats = [],
    points = new Map(),
    groups = [],
    labels = []
  const cy = h * (tall ? 0.902 : 0.894)
  let graph = null
  if (floor) {
    const size = packed(w * 0.274, h * 0.425, n)
    const step = Math.min(size.z, w * 0.096, h * 0.184)
    const floorSpot = (id, x, y) => {
      const pos = f.places.find((v) => v[0] === id)
      return pos ? [(pos[1] * w) / 1000, (pos[2] * h) / 1000] : [x, y]
    }
    for (let j = 0; j < 2; j++) {
      const mid = w * (j ? 0.69 : 0.31),
        actorH = Math.min(h * (tall ? 0.276 : 0.405), w * 0.235)
      const [dx, dy] = floorSpot(-1 - j, w * (j ? 0.907 : 0.093), h * (tall ? 0.405 : 0.535))
      const ax = clamp(dx, actorH * 0.432, w - actorH * 0.432),
        ay = clamp(dy, h * 0.175 + actorH * 0.5, h * 0.739 - actorH * 0.5)
      actors.push({ x: ax, y: ay + actorH / 2, h: actorH })
      labels.push({ x: mid, y: cy })
      mats.push(box(mid - w * 0.167, h * 0.255, w * 0.334, h * 0.504))
      const rows = Math.ceil(a[j] / size.col)
      f.piles[j].forEach((id, i) => {
        const row = Math.floor(i / size.col),
          col = i % size.col,
          amount = Math.min(size.col, a[j] - row * size.col)
        const [xx, yy] = floorSpot(
          id,
          mid + step * (col - (amount - 1) / 2),
          h * 0.525 + step * (row - (rows - 1) / 2),
        )
        const z = step * 0.83
        points.set(
          id,
          point(clamp(xx, z * 0.6, w - z * 0.6), clamp(yy, h * 0.16 + z * 0.55, h * 0.82 - z * 0.55), z, j),
        )
      })
    }
  } else if (!diagram) {
    const mw = w * (tall ? 0.436 : group ? 0.32 : 0.268),
      mh = h * (tall ? 0.305 : group ? 0.44 : 0.422)
    const top = h * (tall ? 0.511 : group ? 0.37 : 0.39)
    for (let j = 0; j < 2; j++) {
      const x = w * (0.5 + (j ? 1 : -1) * (tall ? 0.244 : group ? 0.181 : 0.157)),
        cx = w * (0.5 + (j ? 1 : -1) * (tall ? 0.246 : group ? 0.419 : 0.403))
      const feet = h * (tall ? 0.511 : 0.871)
      const dollH = Math.min(
        h * (tall ? 0.354 : group ? 0.507 : 0.605),
        w * (tall ? 0.34 : group ? 0.188 : 0.238),
      )
      actors.push({ x: cx, y: feet, h: dollH })
      const b = box(x - mw / 2, top, mw, mh)
      mats.push(b)
      labels.push({ x, y: top })
      const area = box(b.x + mw * 0.05, b.y + mh * 0.132, mw * 0.9, mh * 0.78)
      b.area = area
      if (group) {
        const count = Math.max(1, Math.ceil(a[j] / f.size)),
          base = packed(area.w, area.h * 1.45, count)
        const gw = area.w / base.col,
          gh = area.h / base.rows
        for (let z = 0; z < count; z++) {
          const x = area.x + (z % base.col) * gw,
            y = area.y + Math.floor(z / base.col) * gh
          groups.push({ ...box(x + 1, y + 1, gw - 2, gh - 2), j, full: (z + 1) * f.size <= a[j] })
          const pack = packed(gw * 0.88, gh * 0.86, f.size)
          f.piles[j].slice(z * f.size, (z + 1) * f.size).forEach((id, i) => {
            const xp = x + gw / 2 + ((i % pack.col) - (pack.col - 1) / 2) * pack.z
            const yp = y + gh / 2 + (Math.floor(i / pack.col) - (pack.rows - 1) / 2) * pack.z
            points.set(id, point(xp, yp, pack.z * 0.9, j))
          })
        }
      } else {
        // A row break must not move a pupil's circles when a portrait story is exported.
        const col = n <= 6 ? 3 : n <= 8 ? 4 : n <= 10 ? 5 : n <= 12 ? 4 : n <= 15 ? 5 : 6
        const rows = Math.ceil(Math.max(n, 4) / col)
        const grid = { col, rows, z: Math.min(area.w / col, area.h / rows) }
        const z = Math.min(grid.z, area.w / 3.2)
        const ys = Math.min(z, area.h / grid.rows)
        f.piles[j].forEach((id, i) => {
          const pin = f.pins.find((x) => x[0] === id)
          const row = Math.floor(i / grid.col),
            col = i % grid.col
          const actual = Math.ceil(a[j] / grid.col),
            amount = Math.min(grid.col, a[j] - row * grid.col)
          let xp = x + (col - (amount - 1) / 2) * z,
            yp = area.y + area.h / 2 + (row - (actual - 1) / 2) * ys
          if (pin) {
            xp = clamp(area.x + (pin[1] * area.w) / 1000, b.x + z * 0.48, b.x + mw - z * 0.48)
            yp = clamp(area.y + (pin[2] * area.h) / 1000, area.y + z * 0.38, b.y + mh - z * 0.49)
          }
          points.set(id, point(xp, yp, z * 0.86, j))
        })
      }
    }
  } else {
    const left = w * (tall ? 0.192 : 0.216),
      length = w * (tall ? 0.745 : 0.59),
      top = h * (tall ? 0.25 : 0.274)
    const rows = [top + h * 0.149, top + h * 0.371]
    const dx = length / Math.max(4, n),
      z = Math.min(dx * 0.8, h * 0.122)
    const bar = h * 0.103
    const board = box(
      w * (tall ? 0.022 : 0.065),
      h * (tall ? 0.209 : 0.18),
      w * (tall ? 0.956 : 0.87),
      h * (tall ? 0.578 : 0.618),
    )
    for (let j = 0; j < 2; j++) {
      const x = w * (tall ? 0.105 : 0.141)
      actors.push({ x, y: rows[j] + bar * 0.38, h: Math.min(bar * 1.44, w * 0.116) })
      mats.push(box(left, rows[j] - h * 0.1, length, h * 0.2))
      labels.push({ x: w * (j ? 0.735 : 0.265), y: cy })
      f.piles[j].forEach((id, i) =>
        points.set(id, point(left + (i + 0.5) * dx, rows[j], f.view === 'pair' ? z : 0, j)),
      )
    }
    graph = { left, length, rows, bar, dx, board }
  }
  return { w, h, tall, compact, s, diagram, group, floor, actors, mats, points, labels, groups, graph, cy }
}
function wood(g, p, f, plan, hide, active) {
  const { actors, mats, tall, labels, groups, w, h, s, group } = plan
  const names = namesFor(p, en())
  actors.forEach(({ x, y, h }, j) => actor(g, p.actors[j], x, y, h))
  for (let j = 0; j < 2; j++) {
    const { x, y, w: mw, h: mh } = mats[j]
    const r = Math.min(mw * 0.122, mh * 0.191)
    shadow(g, x + mw * 0.5, y + mh * 1.015, mw * 1.3, mh * 0.26, 0.48)
    rounded(g, x, y + h * 0.016, mw, mh, r, j ? '#117a6b' : '#bb5735')
    rounded(g, x, y + h * 0.008, mw, mh, r, shade[j])
    const paper = g.createLinearGradient(x, y, x, y + mh)
    paper.addColorStop(0, j ? '#e5fff8' : '#fff9e9')
    paper.addColorStop(1, j ? '#c5f4ed' : '#ffebce')
    rounded(
      g,
      x,
      y,
      mw,
      mh,
      r,
      paper,
      active === j ? '#fff' : '#ffffffd0',
      Math.max(1, h * (active === j ? 0.014 : 0.005)),
    )
    const gap = h * 0.015
    g.setLineDash([h * 0.014, h * 0.01])
    rounded(
      g,
      x + gap,
      y + gap,
      mw - 2 * gap,
      mh - 2 * gap,
      r * 0.78,
      null,
      j ? '#65ae9c' : '#e8a57c',
      h * 0.0028,
    )
    g.setLineDash([])
    const title = labels[j],
      n = plan.visible?.[j] ?? f.piles[j].length
    const text =
      names[j] +
      (hide
        ? ''
        : '   ' +
          (n === 0 &&
          j === 1 &&
          ['stars', 'market', 'small', 'hidden', 'ferry'].includes(p.id) &&
          f.block === 'start'
            ? '?'
            : n))
    const size = Math.min((tall ? 14.5 : 19.5) * s, h * 0.054)
    g.font = font(size)
    const ww = Math.min(mw * 0.84, Math.max(size * 5.1, g.measureText(text).width + size * 2)),
      hh = size * 1.92
    rounded(g, title.x - ww / 2, title.y - hh / 2 + size * 0.13, ww, hh, hh / 2, dark[j])
    rounded(g, title.x - ww / 2, title.y - hh / 2, ww, hh, hh / 2, hue[j], '#fff8e9', s * 2.4)
    label(g, text, title.x, title.y, size, 'white', 'center', ww - size * 1.25)
  }
  for (const b of groups) {
    const { x, y, w, h, j, full } = b
    g.setLineDash(full ? [] : [h * 0.08, h * 0.05])
    rounded(g, x, y, w, h, Math.min(w, h) * 0.22, '#ffffff9c', hue[j], Math.min(w, h) * 0.034)
    g.setLineDash([])
  }
}
function diagram(g, p, f, layout, hide) {
  const {
    s,
    tall,
    w,
    h,
    actors,
    graph: { left, length, rows, bar, board, dx },
  } = layout
  const names = namesFor(p, en()),
    [a, b] = counts(f),
    small = Math.min(a, b),
    large = Math.max(a, b)
  const r = h * 0.052
  rounded(g, board.x, board.y + h * 0.015, board.w, board.h, r, '#9e7c56')
  rounded(g, board.x, board.y, board.w, board.h, r, '#fffcf2', '#fff', h * 0.006)
  g.save()
  g.beginPath()
  g.roundRect(board.x, board.y, board.w, board.h, r)
  g.clip()
  g.fillStyle = '#29386712'
  for (let x = board.x + bar * 0.34; x < board.x + board.w; x += bar * 0.46)
    for (let y = board.y + bar * 0.19; y < board.h + board.y; y += bar * 0.46)
      g.fillRect(x, y, s * 1.6, s * 1.6)
  const pair = f.view === 'pair'
  if (large > small) {
    const x = left + small * dx,
      y = rows[0] - bar * 0.78
    rounded(
      g,
      x,
      y,
      (large - small) * dx,
      rows[1] - rows[0] + bar * 1.56,
      bar * 0.17,
      '#ffdb6966',
      '#eaa62b',
      s * 1.45,
    )
  }
  if (pair) {
    for (let i = 0; i < small; i++) {
      const x = left + dx * (i + 0.5)
      g.beginPath()
      g.moveTo(x, rows[0])
      g.lineTo(x, rows[1])
      g.lineWidth = s * 2.5
      g.strokeStyle = '#44978f95'
      g.setLineDash([h * 0.019, h * 0.009])
      g.stroke()
      g.setLineDash([])
    }
  }
  for (let j = 0; j < 2; j++) {
    const actorPt = actors[j],
      y = rows[j],
      n = f.piles[j].length
    const sz = (tall ? 12.6 : 17) * s
    actor(g, p.actors[j], actorPt.x, actorPt.y, actorPt.h, false)
    label(
      g,
      names[j] + (hide ? '' : ' ' + n),
      actorPt.x,
      actorPt.y + sz * 0.67,
      sz,
      dark[j],
      'center',
      w * (tall ? 0.14 : 0.124),
    )
    if (!pair) {
      rounded(g, left, y - bar / 2, n * dx, bar, bar * 0.14, hue[j])
      for (let k = 1; k < n; k++)
        rounded(g, left + k * dx - s * 0.68, y - bar / 2, s * 1.36, bar, 0, '#ffffffa7')
      rounded(
        g,
        left + bar * 0.065,
        y - bar * 0.433,
        n * dx - bar * 0.13,
        bar * 0.13,
        bar * 0.054,
        '#ffffff5e',
      )
    }
    if (!n) label(g, hide ? '?' : '0', left + dx * 0.5, y, sz, '#778392')
  }
  const diff = large - small
  const text = hide ? '?' : diff ? tx("kb3db2497afb8") + diff : tx("kc5ef7d33b5a2")
  const sz = s * (tall ? 13 : 20)
  label(g, text, w * 0.5, board.y + board.h - h * 0.066, sz, '#885014')
  g.restore()
}
function propLayer(g, p, from, to, before, after, t, drag, reduced, intro) {
  const { w, h } = after
  const ids = new Set([...before.points.keys(), ...after.points.keys()])
  const shifted = []
  for (const id of ids) {
    const a = before.points.get(id),
      b = after.points.get(id)
    if (!a || !b || a.side !== b.side || from.view !== to.view || to.paths.some((k) => k[0] === id))
      shifted.push(id)
  }
  let k = 0
  for (const id of ids) {
    if (drag?.id === id) continue
    const a = before.points.get(id),
      b = after.points.get(id)
    const moving = shifted.includes(id)
    const delay =
      moving && shifted.length > 1
        ? Math.min(0.48, (shifted.length - 1) * 0.084) * (k++ / (shifted.length - 1))
        : 0
    const progress = reduced ? 1 : bound((t - delay) / (1 - delay))
    const v = ease(progress),
      fly = 4 * v * (1 - v)
    const start = intro ? { ...b, z: b.z * 0.76 } : a || { ...b, y: Math.max(h * 0.14, b.y - h * 0.31), z: 0 }
    const end = b || { ...a, y: h * 0.125, z: 0 }
    let x = mix(start.x, end.x, v),
      y = mix(start.y, end.y, v)
    const curve = moving && !intro ? offset(to, id, v) : null
    if (curve) {
      x += curve[0] * w
      y += curve[1] * h
    } else if (moving) y -= fly * (intro ? b.z * 0.112 : h * (a && b && a.side !== b.side ? 0.285 : 0.076))
    let z = mix(start.z, end.z, v) * (1 + (moving ? 0.13 : 0) * fly)
    x = clamp(x, z * 0.5, w - z * 0.5)
    y = clamp(y, z * 0.5, h - z * 0.5)
    if (z > 0.04) {
      if (after.floor && b) {
        g.beginPath()
        g.arc(x, y, z * 0.555, 0, Math.PI * 2)
        g.fillStyle = '#fffdf1f7'
        g.fill()
        g.lineWidth = Math.max(z * 0.046, 0.42)
        g.strokeStyle = hue[b.side]
        g.stroke()
      }
      if (v > 0 && v < 1 && moving) {
        g.save()
        g.translate(x, y)
        g.rotate(Math.sin(v * Math.PI * 2) * 0.16)
        token(g, p, 0, 0, z, fly)
        g.restore()
      } else token(g, p, x, y, z)
    }
  }
  if (drag) {
    const { id, x, y } = drag,
      b = after.points.get(id)
    if (b) {
      shadow(g, x, y + h * 0.085, b.z * 1.23, b.z * 0.4, 0.27)
      token(g, p, x, y, b.z * 1.18)
    }
  }
}
export function paint(g, p, to, w, h, opt = {}) {
  const { from = to, time = 1, intro = false, hide = false, drag = null, reduced = false, writing = 1 } = opt
  const t = reduced ? 1 : bound(time)
  const post = layout(w, h, to),
    pre = intro ? { ...post, points: new Map() } : from === to ? post : layout(w, h, from)
  g.save()
  g.beginPath()
  g.rect(0, 0, w, h)
  g.clip()
  if (t < 1 && from.scene !== to.scene) {
    background(g, from.scene, w, h)
    g.globalAlpha = ease(t)
  }
  background(g, to.scene, w, h)
  g.globalAlpha = 1
  if (t < 1 && !reduced && !intro) post.visible = visibleCounts(from, to, t)
  const base = (f, l) => {
    if (l.diagram) diagram(g, p, f, l, hide)
    else if (l.floor) freeStage(g, p, f, l, hide, drag, pre, t)
    else wood(g, p, f, l, hide, drag?.over)
  }
  if (from.view !== to.view && t < 1) {
    g.globalAlpha = 1 - ease(t)
    base(from, pre)
    g.globalAlpha = ease(t)
  }
  base(to, post)
  g.globalAlpha = 1
  propLayer(g, p, from, to, pre, post, t, drag, reduced, intro)
  if (t < 0.4 && from !== to && from.ink.length) {
    g.globalAlpha = 1 - t / 0.4
    sceneInk(g, from.ink, pre, 1)
    g.globalAlpha = 1
  }
  sceneInk(g, to.ink, post, writing)
  g.restore()
  return post
}
export function findToken(plan, x, y) {
  let score = Infinity,
    result = null
  for (const [id, q] of plan.points) {
    const distance = Math.hypot(q.x - x, q.y - y)
    if (q.z > 0 && distance < Math.max(q.z * 0.62, 14) && distance < score) {
      result = { id, ...q }
      score = distance
    }
  }
  return result
}

function freeStage(g, p, f, plan, hide, drag, pre, moment) {
  const { w, h, actors, tall, s } = plan
  const names = namesFor(p, en())
  const t = ease(moment)
  for (const j of [0, 1]) {
    const q = actors[j],
      b = pre.actors[j],
      id = -1 - j
    const curve = offset(f, id, t)
    const size = q.h
    let x = q.x,
      y = q.y
    if (pre.floor && t < 1) {
      x = mix(b.x, q.x, t) + (curve ? curve[0] * w : 0)
      y = mix(b.y, q.y, t) + (curve ? curve[1] * h : Math.abs(Math.sin(t * Math.PI * 3)) * h * -0.026)
    }
    if (drag?.id === id) {
      x = drag.x
      y = drag.y + size / 2
    }
    x = clamp(x, size * 0.406, w - size * 0.406)
    y = clamp(y, size * 0.981, h * 0.896)
    const target = drag?.id > 0 && drag.side !== j && drag.over === j
    if (target) {
      g.beginPath()
      g.arc(x, y - size * 0.48, size * 0.61, 0, Math.PI * 2)
      g.fillStyle = '#fff9'
      g.fill()
      g.strokeStyle = hue[j]
      g.lineWidth = 3 * s
      g.stroke()
    }
    actor(g, p.actors[j], x, y, size)
    const txt = names[j] + (hide ? '' : ' ' + (plan.visible?.[j] ?? f.piles[j].length))
    const unit = tall ? 13 * s : 17 * s
    g.font = font(unit)
    const width = Math.min(Math.max(g.measureText(txt).width + unit * 1.26, unit * 4.35), w * 0.215)
    const cx = clamp(x, width / 2 + 2, w - width / 2 - 2)
    rounded(g, cx - width / 2, y - unit * 0.15, width, unit * 1.65, unit, hue[j], '#fff9ea', unit * 0.104)
    label(g, txt, cx, y + unit * 0.65, unit, 'white', 'center', width - unit * 0.72)
  }
}
export function hitActor(l, x, y) {
  return l.actors.findIndex((a) => Math.abs(a.x - x) < a.h * 0.44 && y > a.y - a.h && y < a.y + a.h * 0.14)
}
// Anchor a circle to its counting mat or diagram, not the device's aspect ratio.
function spaces(l) {
  const { w, h, graph } = l
  const regions = {}
  if (graph)
    regions.plot = box(
      graph.left - 0.045 * w,
      graph.rows[0] - 0.15 * h,
      graph.length + 0.085 * w,
      graph.rows[1] - graph.rows[0] + 0.3 * h,
    )
  else if (!l.floor)
    l.mats.forEach((b, i) => {
      regions['tray-' + i] = box(b.x - 0.023 * w, b.y - 0.06 * h, b.w + 0.046 * w, b.h + 0.098 * h)
    })
  l.actors.forEach((a, i) => {
    regions['actor-' + i] = box(a.x - a.h * 0.54, a.y - a.h * 1.1, a.h * 1.08, a.h * 1.22)
  })
  return regions
}
export function anchorInk(line, l) {
  const regions = spaces(l)
  for (const key of Object.keys(regions)) {
    const b = regions[key],
      v = line.path.map((val, i) => (i % 2 ? (val * l.h - 1000 * b.y) / b.h : (val * l.w - 1000 * b.x) / b.w))
    if (v.every((i) => i >= 0 && i <= 1000)) return { ...line, anchor: key, path: v.map(Math.round) }
  }
  return line
}
function sceneInk(g, lines, l, progress) {
  if (!lines.length) return
  const regions = spaces(l)
  const projected = lines.map((line) => {
    const b = regions[line.anchor]
    if (!line.anchor || !b) return line
    return {
      ...line,
      path: line.path.map((v, i) => (i % 2 ? (v * b.h + b.y * 1000) / l.h : (v * b.w + b.x * 1000) / l.w)),
    }
  })
  ink(g, projected, l.w, l.h, progress)
}
