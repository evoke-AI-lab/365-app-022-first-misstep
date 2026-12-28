import { clamp, tx, chosen, icon, esc } from '../shared/ui.js'
import { inks } from './stage.js'

export function palette(colour, weight, key) {
  const labels = [
    tx("k1991fe30d38b"),
    tx("k0cb91d7ec48d"),
    tx("k24ed137b08aa"),
    tx("k7521f70c0fe1"),
    tx("k3157fdd201e7"),
    tx("kd4cdfaf25ec9"),
    tx("k4087df8f4561"),
    tx("k88f9e79aa545"),
  ]
  return `<div class="inkColours" role="group" aria-label="${tx("k30897178368d")}">${inks.map((s, i) => `<button data-act="${key}-colour:${i}" class="swatch" style="--swatch:${s}" ${chosen(colour === i)} title="${esc(labels[i])}" aria-label="${esc(labels[i])}"><i>${colour === i ? icon('Check', 15) : ''}</i></button>`).join('')}</div>
  <div class="widths" role="group" aria-label="${tx("k1972df57c168")}">${[1, 2, 3].map((n) => `<button data-act="${key}-width:${n}" ${chosen(weight === n)} aria-label="${tx("k0bb926ecaf04") + n}"><i style="width:${n * 4 + 1}px"></i></button>`).join('')}</div>`
}
// Paths use a 1000 by 1000 coordinate system. Only one pointer draws at once.
export function strokeTool(c, settings, preview, commit) {
  const controller = new AbortController()
  let active = null,
    id
  const on = (name, f) => c.addEventListener(name, f, { signal: controller.signal })
  const plot = (e) => {
    const r = c.getBoundingClientRect()
    const x = Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * 1000)
    const y = Math.round(clamp((e.clientY - r.top) / r.height, 0, 1) * 1000)
    const path = active.path
    if (!path.length || (path.length < 1536 && Math.hypot(path.at(-2) - x, path.at(-1) - y) > 1.5))
      path.push(x, y)
  }
  on('pointerdown', (e) => {
    const set = settings()
    if (!set || active || e.button !== 0) return
    e.preventDefault()
    id = e.pointerId
    c.setPointerCapture(id)
    active = { color: set.colour, weight: set.weight, path: [] }
    plot(e)
    preview(active)
  })
  on('pointermove', (e) => {
    if (!active || e.pointerId !== id) return
    const samples = e.getCoalescedEvents?.()
    if (samples?.length) for (const pt of samples) plot(pt)
    else plot(e)
    preview(active)
  })
  on('pointerup', (e) => {
    if (!active || e.pointerId !== id) return
    plot(e)
    const stroke = active
    active = null
    commit(stroke)
  })
  for (const name of ['pointercancel', 'lostpointercapture'])
    on(name, (e) => {
      if (active && e.pointerId === id) {
        active = null
        preview(null)
      }
    })
  return () => controller.abort()
}
