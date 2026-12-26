// icons: Clapperboard BookOpenText LibraryBig Plus Pencil Palette Undo2 Redo2 Drama Columns2 ChartNoAxesGantt Boxes Images Film ArrowLeftRight ArrowRightLeft PenTool PencilLine MessageSquareText CirclePlay Sparkles SkipBack SkipForward Maximize2 Minimize2 Ellipsis EllipsisVertical Trash2 Captions Equal BookText SquarePen ChevronRight CirclePlus WandSparkles CircleCheckBig RotateCw Focus FolderOpen Library FileVideo Camera Send Copy ImagePlus Ratio Clock3 BookMarked School ClipboardCheck Lightbulb FilePenLine FlipHorizontal2 PlayCircle Pointer Eraser MousePointerClick PanelsTopLeft Grid2X2 CircleStop Video Repeat Scissors
import {
  $,
  $$,
  btn,
  icon,
  ib,
  en,
  esc,
  tx,
  run,
  toast,
  modal,
  chosen,
  dismiss,
  resize,
  cleanup,
  listen,
  reduced,
  clamp,
  saveState,
  show,
} from '../shared/ui.js'
import {
  fresh,
  edit,
  clean,
  spec,
  script,
  frame,
  reverse,
  focus,
  counts,
  check,
  setView,
  insert,
  move,
  remove,
  resetTake,
  place,
  track,
  block,
  nextLesson,
  worked,
  SHOTS,
  MAX,
  segments,
} from './model.js'
import { namesFor, props, source, stories, storyIds, families } from './stories.js'
import {
  context,
  paint,
  ready,
  hit,
  hitActor,
  anchorInk,
  findToken,
  layout,
  inks,
  ink,
  preview,
} from './stage.js'
import { toolNames, shortName, describe, director, rich, help, cue } from './language.js'
import { sheetAction, startModal, closeDraft } from './sheets.js'
import { storyboard, cinema, exportFilm } from './movie.js'
import { palette, strokeTool } from './pen.js'
import { example } from './examples.js'

const params = new URLSearchParams(location.hash.slice(1))
let p = fresh(storyIds.includes(params.get('story')) ? params.get('story') : 'stars')
let entry = params.get('demo')
const undo = [],
  redo = []
let dirty = false,
  loaded = false,
  pen = false,
  colour = 1,
  weight = 2,
  hide = false,
  wide = false,
  cw = 1,
  ch = 1,
  g,
  plan,
  canvas,
  drag = null,
  animation = 0,
  feedback = '',
  marked = false,
  previousId = 0,
  inkTool = null
const ui = {
  get p() {
    return p
  },
  get dirty() {
    return dirty
  },
  get hide() {
    return hide
  },
  toggleHidden() {
    hide = !hide
    sync()
    draw()
  },
  mutate,
  replace,
  sync,
  pick,
  report,
  openPen: () => togglePen(true),
  play: (start) => cinema(p, hide, start),
  video: () => exportFilm(p, hide),
  clear: () => mutate(() => resetTake(p), { now: true }),
  fresh: (id) => replace(fresh(id)),
  copySame,
  moveBy,
  story: () => structuredClone(p),
}
const cap = () => tx("ke3d8f6152112")
const addNames = () => namesFor(p, en())
function mast() {
  return `<div class="brand"><div class="brandMark" aria-hidden="true">${icon('Clapperboard', 28)}<i>✦</i></div><div><h1>${tx("k2936f099643a")}</h1><small>DD365 <b></b> 022</small></div></div>
 <div class="projects">${btn('library', tx("kc12fef1e2b75"), 'LibraryBig', 'hub')}${btn('create', tx("k92eaec985d64"), 'Plus', 'create')}</div>
 <div class="topTools">
 <div class="hist">${ib('undo', tx("ke1349a58784a"), 'Undo2', 'flat')}${ib('redo', tx("ka35bdf21af43"), 'Redo2', 'flat')}</div>
 ${btn('exports', tx("k2f71a90246f9"), 'Share2', 'sendOut')}${ib('_menu', tx("kff120e6ecfaf"), 'Menu', 'menuBtn')}
 </div>`
}
function render() {
  return `<section class="taskBox" aria-labelledby="problem"><div id="question"></div><div class="questionTools"></div></section>
 <section class="set" aria-label="${tx("kc1d4e61c6833")}">
 <div class="world">
  <canvas id="scene" role="img" aria-describedby="advice"></canvas>
  <div class="stageTop">
   <div class="lenses" role="group" aria-label="${cap()}">${toolNames()
     .map(([k, t, i]) => btn('view:' + k, t, i))
     .join('')}</div>
   <div class="artTools">
   ${btn('art', tx("kba3571498b15"), 'Palette', 'paintBox')}
   ${ib('expand', tx("k986401f2e55c"), 'Maximize', 'zoomBtn')}</div>
  </div>
  <div class="penBar" hidden></div>
  <div class="targetUI" id="targets"></div>
  <div class="dropBin" hidden>${icon('Trash2', 19)}${tx("k105bb7d46b15")}</div>
  <div class="spinner">${icon('Clapperboard', 42)}</div>
 </div>
 <div class="actionsBar">
   <div class="clips">
   ${btn('pen', tx("keac1a53b30fb"), 'PencilLine', 'clipBtn')}
   ${btn('note', tx("k23a7774aaf62"), 'Captions', 'clipBtn')}
   ${btn('math', tx("k2fde70e1794c"), 'Equal', 'clipBtn')}
   </div>
   <div class="coach" id="coach" role="status"><span class="coachIcon"></span><span id="advice"></span></div>
   <div class="actionsEnd">${ib('reset', tx("k841c334dcaf0"), 'RotateCcw', 'flat restart')}${btn('verify', tx("k204bfab858bd"), 'CircleCheck', 'verify')}</div>
 </div></section>
 <section class="editDesk" aria-label="${tx("k596de666804f")}">
  <div class="reelHead"><h2>${icon('Film', 17)}${tx("k40172e55540d")}<small id="total"></small></h2>
  <span class="auto"><i></i>${tx("k16650ddd2296")}</span>
  <div id="takeTools"></div></div>
  <div class="filmstrip">
   <button type="button" class="playAll" data-act="play" aria-label="${tx("k34bc766a2ba9")}"><span class="circle">${icon('Play', 26)}</span><span>${tx("k5f3bc03224f1")} <small id="duration"></small></span></button>
   <div class="takeList" tabindex="0" role="group" aria-label="${tx("kd18a81547017")}"></div>
   <button type="button" class="newFrame" data-act="insert">${icon('Plus', 21)}<span>${tx("k72607692be80")}</span></button>
   <button class="trailer" type="button" data-act="trailer"><canvas width="164" height="93" aria-hidden="true"></canvas><span><b>${tx("kc8c406a558e6")}</b><small>${tx("kfab6db90e4e8")}</small></span>${icon('CirclePlay', 23)}</button>
  </div>
 </section>
 <footer class="studioFoot"><span id="footmark"></span>${btn('_help', tx("k8f3710caaef7"), 'BookOpen', 'flat small')}${btn('_lang', en() ? '繁體中文' : 'English', 'Languages', 'flat small')}</footer>
 <div class="srStory" aria-live="polite" id="spoken"></div>`
}
function setHeader() {
  const m = spec(p),
    d = source(p.id),
    twins = m.twin
  $('#question').innerHTML =
    `<button type="button" class="challenge" data-act="library">${icon('BookOpenText', 18)}<span>${d.family === -1 ? tx("kb31360acf391") : esc(families[d.family][+en()])}</span>${icon('ChevronDown', 14)}</button>
 <h2 id="problem">${rich(p)}</h2>`
  $('.questionTools').innerHTML =
    (twins
      ? btn('reverse', tx("k79b76861f0f8"), 'ArrowLeftRight', 'flip', chosen(p.side === 1))
      : '') + ib('remix', tx("kc8a1a9bee44d"), 'SquarePen', 'flat')
}
function renderHistory() {
  $('button[data-act="undo"]').disabled = !undo.length
  $('button[data-act="redo"]').disabled = !redo.length
}
function draw(o = {}) {
  if (!loaded || !g || cw <= 1) return
  const f = frame(p)
  plan = paint(g, p, f, cw, ch, { hide, drag: drag?.active ? drag : null, ...o })
  canvas.setAttribute(
    'aria-label',
    describe(p, script(p).index, hide) + '. ' + toolNames().find((v) => v[0] === f.view)[1],
  )
}
function transition(from, options = {}) {
  cancelAnimationFrame(animation)
  const start = performance.now()
  const intro = !!options.intro
  if (reduced() || !from || !loaded || options.now) {
    draw()
    return
  }
  const ms = intro ? 780 : from.view !== frame(p).view ? 615 : options.slow ? 870 : 375
  const tick = (now) => {
    const time = clamp((now - start) / ms, 0, 1)
    draw({ from, time, intro })
    if (time < 1) animation = requestAnimationFrame(tick)
  }
  animation = requestAnimationFrame(tick)
}
function measure() {
  const r = canvas.getBoundingClientRect()
  if (!r.width || !r.height) return
  const dpr = Math.min(2.25, devicePixelRatio || 1)
  cw = r.width
  ch = r.height
  canvas.width = Math.round(cw * dpr)
  canvas.height = Math.round(ch * dpr)
  g = context(canvas, cw, ch)
  draw()
  targets()
}
function targets() {
  const f = frame(p),
    a = counts(f),
    m = spec(p),
    map = layout(cw, ch, f)
  const names = addNames(),
    frag = $('#targets')
  const pos = (x, y) => 'left:' + (x / cw) * 100 + '%;top:' + (y / ch) * 100 + '%'
  const blank = m.twin && a[0] > 0 && a[1] === 0 && f.view === 'stage' && !pen
  const propsName = props[p.prop],
    u = propsName[0]
  const buttons = map.mats
    .map((b, j) => {
      const tab = tx("k72fdc440ac99") + names[j] + tx("kd404ed7bdd8a")
      const n =
        hide || (j === 1 && a[j] === 0 && (m.twin || m.kind === 'part') && f.block === 'start') ? '?' : a[j]
      const x = map.diagram ? map.labels[j].x : map.floor && map.tall ? cw * (j ? 0.75 : 0.25) : b.x + b.w / 2
      return `<div class="trayControl c${j}" style="${pos(x, map.cy)}">
    ${ib('dec:' + j, names[j] + tx("k74d8bd22db24"), 'Minus', 'countStep', a[j] === 0 ? 'disabled' : '')}
    <button data-act="number:${j}" aria-label="${esc(tab)}" title="${esc(tab)}" class="countDisplay"><strong>${n}</strong>${!en() && !hide ? '<small>' + u + '</small>' : ''}</button>
    ${ib('inc:' + j, names[j] + tx("kfe73134a0247"), 'Plus', 'countStep', a[j] >= MAX ? 'disabled' : '')}
   </div>`
    })
    .join('')
  const b = map.mats[1]
  const same = blank
    ? `<button data-act="same" class="same" style="${pos(b.x + b.w / 2, b.y + b.h * 0.535)}">${icon('Copy', 19)}<span>${tx("kf38f8c6292cf")}</span></button>`
    : ''
  const swap = `<div class="handOff" style="${pos(cw / 2, map.cy)}">${ib('pass', tx("k26991024c198"), 'ArrowRightLeft', 'pass', a[0] + a[1] === 0 ? 'disabled' : '')}</div>`
  const sets =
    f.view === 'sets'
      ? `<button class="setSize" type="button" data-act="size" style="${pos(cw / 2, ch * (map.tall ? 0.236 : 0.232))}">${tx("k5588df068200")}${f.size}${icon('ChevronDown', 15)}</button>`
      : ''
  const reveal = hide
    ? `<button data-act="reveal" class="reveal">${icon('Eye', 16)}${tx("kc684520ffffb")}</button>`
    : ''
  const old = frag.contains(document.activeElement) ? document.activeElement.dataset.act : null
  frag.innerHTML = buttons + same + swap + sets + reveal
  if (old) frag.querySelector('[data-act="' + old + '"]')?.focus({ preventScroll: true })
  frag.hidden = pen
}
function thumbs() {
  const t = script(p),
    timeline = segments(p),
    secs = Math.ceil(timeline.at(-1).end / 1000)
  const list = $('.takeList')
  const left = list.scrollLeft
  list.innerHTML = t.shots
    .map(
      (
        f,
        i,
      ) => `<button type="button" data-act="frame:${i}" class="take ${i === t.index ? 'active' : ''}" aria-pressed="${i === t.index}" title="${esc(shortName(p, i, true))}">
 <canvas width="238" height="100" aria-hidden="true"></canvas><b>${String(i + 1).padStart(2, '0')}</b>
 <span>${esc(shortName(p, i))}${f.ink.length ? icon('PencilLine', 12) : ''}${f.caption ? icon('Captions', 13) : ''}</span></button>`,
    )
    .join('')
  if (loaded)
    $$('canvas', list).forEach((c, i) => paint(context(c), p, t.shots[i], c.width, c.height, { hide }))
  list.scrollLeft = left
  const current = $('.take.active', list)
  if (current) {
    const b = current.getBoundingClientRect(),
      r = list.getBoundingClientRect()
    if (b.right > r.right - 5) list.scrollLeft += b.right - r.right + 6
    if (b.left < r.left + 5) list.scrollLeft -= r.left - b.left + 6
  }
  $('#total').textContent = t.shots.length + ' / ' + SHOTS
  $('#duration').textContent = (secs < 10 ? '0' : '') + Math.ceil(secs) + tx("k971cf1fe7cbb")
  $('.newFrame').disabled = t.shots.length >= SHOTS
  const two = spec(p).twin
  $('#takeTools').innerHTML =
    (two ? btn('compare', tx("kea147de40361"), 'Columns2', 'flat small compareBoth') : '') +
    ib('editShot', tx("k54c3f13aeb1f"), 'Scissors', 'flat shotMenu')
  const demo = $('.trailer')
  demo.hidden = t.shots.length !== 1
  if (loaded && !demo.hidden) {
    const c = $('canvas', demo),
      example = worked(en())
    paint(context(c), example, script(example).shots[1], c.width, c.height)
  }
  const info = $('#footmark')
  info.innerHTML = t.equation
    ? `<button data-act="math" class="readEq">${icon('Equal', 15)} ${esc(t.equation)}</button>`
    : `<span>${icon('Save', 15)} ${tx("k6098ade29959")}</span>`
}
function feedbackLine() {
  const coach = $('#coach')
  const msg = pen
    ? tx("kaed55caf1b5b")
    : feedback || director(p)
  $('#advice').textContent = msg
  coach.className =
    'coach' + (feedback ? ' hasFeedback' : '') + (frame(p).caption && !feedback ? ' isCaption' : '')
  $('.coachIcon').innerHTML = icon(
    pen ? 'Pencil' : feedback ? 'CircleCheck' : frame(p).caption ? 'Captions' : 'Lightbulb',
    18,
  )
  $('#spoken').textContent = describe(p, script(p).index, hide)
}
function sync() {
  const f = frame(p)
  $('.world').classList.toggle('penning', pen)
  $('.stageTop').hidden = pen
  $('.penBar').hidden = !pen
  if (pen) setPenBar()
  $('.editDesk').classList.toggle('inkOn', pen)
  $('.taskBox').classList.toggle('twoStories', !!spec(p).twin)
  $('button[data-act="pen"]').setAttribute('aria-pressed', String(pen))
  $('button[data-act="pen"] span').textContent = pen ? tx("kbad6dbdd5186") : tx("keac1a53b30fb")
  const verify = $('button[data-act="verify"]')
  verify.querySelector('span').textContent =
    p.id === 'free' ? tx("k3e14267d6e09") : tx("k204bfab858bd")
  for (const b of $$('.lenses button'))
    b.setAttribute('aria-pressed', String(b.dataset.act === 'view:' + f.view))
  renderHistory()
  setHeader()
  targets()
  thumbs()
  feedbackLine()
}
function history(before) {
  undo.push(before)
  if (undo.length > 48) undo.shift()
  redo.length = 0
  dirty = true
}
function mutate(fn, opts = {}) {
  const before = structuredClone(p),
    from = frame(before)
  if (fn() === false) {
    p = before
    if (!opts.quiet)
      toast(
        script(p).shots.length >= SHOTS
          ? tx("k1b6a86b52096")
          : tx("kd94286c7ba4e"),
      )
    draw()
    return false
  }
  if (!clean(p)) {
    p = before
    toast(
      tx("k2a3367d371e4"),
    )
    draw()
    return false
  }
  history(before)
  feedback = ''
  marked = false
  sync()
  transition(from, opts)
  return true
}
function restore(dir) {
  const a = dir ? redo : undo,
    b = dir ? undo : redo
  if (!a.length) return
  const prev = frame(p)
  b.push(p)
  p = a.pop()
  feedback = ''
  dirty = true
  marked = false
  sync()
  transition(prev)
}
function replace(value) {
  const prev = p
  history(structuredClone(prev))
  p = value
  dirty = p.id === 'free' || p.takes.some((t) => t.shots.length > 1)
  pen = false
  feedback = ''
  hide = false
  marked = false
  if ($('#sheet').open) dismiss()
  sync()
  transition(frame(p), { intro: true })
}
function moveBy(from, to, n = 1, token = null, motion = null) {
  const ok = mutate(
    () => {
      if (!edit(p, from, to, n, token)) return false
      if (motion) track(p, token, motion)
    },
    { now: !!motion, slow: n > 1 },
  )
  if (ok && motion) {
    feedback = tx("kee386d95384b")
    feedbackLine()
  }
  return ok
}
function copySame() {
  const n = frame(p).piles[0].length - frame(p).piles[1].length
  if (!n) return
  mutate(
    () => {
      if (!edit(p, n > 0 ? -1 : 1, n > 0 ? 1 : -1, Math.abs(n))) return false
      frame(p).block = 'equal'
    },
    { slow: true },
  )
}
function pick(i) {
  const old = frame(p)
  if (!focus(p, i)) return
  feedback = ''
  pen = false
  sync()
  transition(old, { now: true })
}
function togglePen(enable) {
  pen = enable
  feedback = ''
  sync()
  draw()
}
function setPenBar() {
  const host = $('.penBar')
  host.innerHTML =
    palette(colour, weight, 'pen') +
    ib('undo', tx("ke1349a58784a"), 'Undo2', 'flat') +
    ib(
      'clearInk',
      tx("k67551e7a3ada"),
      'Eraser',
      'flat',
      frame(p).ink.length ? '' : 'disabled',
    ) +
    btn('pen', tx("kbad6dbdd5186"), 'Check', 'solid donePen')
}
function report() {
  const t = script(p)
  if (t.index !== t.shots.length - 1) pick(t.shots.length - 1)
  const result = check(p)
  if (result.code === 'correct' || result.code === 'free') {
    startModal('math', ui, 'review')
    return
  }
  startModal('feedback', ui, result)
}
function showExample(key = 'buns') {
  const demo = example(key, en())
  cinema(
    demo,
    false,
    0,
    () => {
      ui.replace(demo)
      ui.pick(0)
    },
    key,
    showExample,
  )
}
function action(a, arg, rest, b, e) {
  if (
    a !== 'pen' &&
    a !== 'pen-colour' &&
    a !== 'pen-width' &&
    a !== 'undo' &&
    a !== 'redo' &&
    a !== 'clearInk' &&
    pen &&
    b.closest('#studio')
  )
    togglePen(false)
  switch (a) {
    case 'undo':
      restore(false)
      return
    case 'redo':
      restore(true)
      return
    case 'inc':
      moveBy(-1, +arg)
      return
    case 'dec':
      moveBy(+arg, -1)
      return
    case 'same':
      copySame()
      return
    case 'view':
      if (arg === 'sets' && frame(p).view === 'sets') {
        startModal('size', ui)
        return
      }
      mutate(() => setView(p, arg))
      return
    case 'frame':
      if (+arg === script(p).index) startModal('editShot', ui)
      else pick(+arg)
      return
    case 'insert':
      if (mutate(() => insert(p), { now: true })) {
        feedback = tx("k5b7f739bb18b")
        feedbackLine()
      }
      return
    case 'reverse':
      mutate(() => reverse(p), { now: true })
      feedback = tx("keae824f3170c")
      feedbackLine()
      return
    case 'pen':
      togglePen(!pen)
      return
    case 'pen-colour':
      colour = +arg
      setPenBar()
      return
    case 'pen-width':
      weight = +arg
      setPenBar()
      return
    case 'clearInk':
      mutate(
        () => {
          frame(p).ink = []
        },
        { now: true },
      )
      return
    case 'play':
      cinema(p, hide)
      return
    case 'trailer':
      showExample()
      return
    case 'reveal':
      hide = !hide
      sync()
      draw()
      return
    case 'expand':
      expand(!wide)
      return
    case 'verify':
      report()
      return
    case 'newStory':
      replace(fresh(arg))
      return
    default:
      if (!sheetAction(a, arg, ui, b, e)) startModal(a, ui, arg)
  }
}
function expand(value) {
  wide = value
  document.body.classList.toggle('bigStage', wide)
  const el = $('[data-act="expand"]')
  el.innerHTML = icon(wide ? 'Minimize' : 'Maximize')
  el.setAttribute('aria-label', wide ? tx("k1543c612f544") : tx("k986401f2e55c"))
  requestAnimationFrame(() => {
    measure()
    if (wide) window.scrollTo(0, 0)
  })
}
function locationOf(e) {
  const rect = canvas.getBoundingClientRect()
  return [
    clamp((e.clientX - rect.left) / rect.width, 0, 1) * cw,
    clamp((e.clientY - rect.top) / rect.height, 0, 1) * ch,
  ]
}
function pointer() {
  const up = (e) => {
    if (!drag || drag.pointer !== e.pointerId) return
    const a = drag
    drag = null
    $('.dropBin').hidden = true
    $('.world').classList.remove('dragging')
    if (e.type !== 'pointerup') {
      draw()
      return
    }
    const [x, y] = locationOf(e)
    const dest = plan.mats.findIndex((b) => hit(b, x, y))
    if (a.id && a.active) {
      if (plan.floor) {
        const recipient = hitActor(plan, x, y)
        if (a.id > 0 && y < ch * 0.155) {
          moveBy(a.side, -1, 1, a.id)
          return
        }
        if (a.id > 0 && recipient !== -1 && recipient !== a.side) {
          moveBy(a.side, recipient, 1, a.id, a.motion)
          return
        }
        mutate(() => block(p, a.id, x / cw, y / ch, a.motion), { now: true })
        return
      }
      if (y < ch * 0.236 && dest < 0) {
        moveBy(a.side, -1, 1, a.id)
        return
      }
      if (dest >= 0 && dest !== a.side) {
        moveBy(a.side, dest, 1, a.id, a.motion)
        return
      }
      if (dest === a.side && frame(p).view === 'stage') {
        const area = plan.mats[dest].area
        mutate(
          () => {
            if (script(p).index === script(p).shots.length - 1 && frame(p).block !== 'manual' && !insert(p))
              return false
            place(p, a.id, clamp((x - area.x) / area.w, 0, 1), clamp((y - area.y) / area.h, 0, 1))
            track(p, a.id, a.motion)
          },
          { now: true },
        )
        return
      }
      draw()
      return
    }
    if (a.active) {
      draw()
      return
    }
    if (plan.floor && a.id < 0) {
      startModal('art', ui, 'actor' + (-a.id - 1))
      return
    }
    if (plan.floor && a.id > 0) {
      startModal('object', ui, a)
      return
    }
    if (plan.floor && dest >= 0) {
      mutate(() => {
        if (!edit(p, -1, dest)) return false
        frame(p).places.push([
          frame(p).piles[dest].at(-1),
          Math.round((x * 1000) / cw),
          Math.round((y * 1000) / ch),
        ])
      })
      return
    }
    if (dest >= 0 && dest === a.side) {
      if (a.id) {
        startModal('object', ui, a)
        return
      }
      if (!plan.diagram) moveBy(-1, dest)
      else startModal('number', ui, dest)
      return
    }
    const who = hitActor(plan, x, y)
    if (who >= 0) startModal('art', ui, 'actor' + who)
  }
  listen(canvas, 'pointerdown', (e) => {
    if (pen || e.button !== 0 || !plan || drag) return
    e.preventDefault()
    cancelAnimationFrame(animation)
    draw()
    const [x, y] = locationOf(e),
      hitItem = findToken(plan, x, y),
      side = hitItem?.side ?? plan.mats.findIndex((b) => hit(b, x, y))
    const who = plan.floor ? hitActor(plan, x, y) : -1
    drag = {
      side,
      id: hitItem?.id ?? (who >= 0 ? -1 - who : null),
      x,
      y,
      start: [x, y],
      active: false,
      pointer: e.pointerId,
      motion: [[x / cw, y / ch]],
    }
    canvas.setPointerCapture(e.pointerId)
  })
  listen(canvas, 'pointermove', (e) => {
    if (pen || !plan) return
    const [x, y] = locationOf(e)
    if (!drag) {
      canvas.style.cursor = findToken(plan, x, y)
        ? 'grab'
        : plan.mats.some((b) => hit(b, x, y))
          ? 'copy'
          : plan.actors.some((pt) => Math.abs(pt.x - x) < pt.h * 0.42 && y > pt.y - pt.h && y < pt.y + 12)
            ? 'pointer'
            : 'default'
      return
    }
    if (drag.pointer !== e.pointerId) return
    if (!drag.active && Math.hypot(x - drag.start[0], y - drag.start[1]) < 5) return
    drag.active = true
    if (!drag.id) return
    $('.world').classList.add('dragging')
    $('.dropBin').hidden = drag.id < 0
    $('.dropBin').classList.toggle('hot', y < ch * (plan.floor ? 0.155 : 0.236))
    drag.x = x
    drag.y = y
    drag.over = plan.floor ? hitActor(plan, x, y) : plan.mats.findIndex((b) => hit(b, x, y))
    if (drag.motion.length < 420) drag.motion.push([x / cw, y / ch])
    draw()
  })
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(canvas, name, up)
  cleanup(
    strokeTool(
      canvas,
      () => (pen ? { colour, weight } : null),
      (line) => {
        cancelAnimationFrame(animation)
        draw()
        if (line) ink(g, [line], cw, ch)
      },
      (line) => {
        mutate(
          () => {
            frame(p).ink.push(anchorInk(line, plan))
          },
          { now: true },
        )
      },
    ),
  )
}
function mount() {
  $('.studioHead').innerHTML = mast()
  canvas = $('#scene')
  g = null
  drag = null
  pen = false
  const token = ++previousId
  let sizing = 0
  measure()
  resize($('.world'), () => {
    cancelAnimationFrame(sizing)
    sizing = requestAnimationFrame(() => {
      if (token === previousId) measure()
    })
  })
  cleanup(() => cancelAnimationFrame(sizing))
  sync()
  ready
    .then(() => {
      if (previousId !== token) return
      loaded = true
      $('.spinner').hidden = true
      measure()
      thumbs()
      const startView = entry
      entry = null
      if (startView === 'twins') {
        replace(example('twins', en()))
        startModal('compare', ui)
      } else {
        transition(frame(p), { intro: !dirty, now: dirty })
        if (startView === 'badges' || startView === 'buns') showExample(startView)
      }
    })
    .catch(() => {
      if ($('.spinner'))
        $('.spinner').textContent = tx("k5bab47e595d3")
    })
  pointer()
  listen(document, 'keydown', (e) => {
    if ($('#sheet').open || e.defaultPrevented || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return
    const mod = e.ctrlKey || e.metaKey
    if (mod && e.key.toLowerCase() === 'z') {
      e.preventDefault()
      restore(e.shiftKey)
    }
    if (mod && e.key.toLowerCase() === 's') {
      e.preventDefault()
      saveState()
    }
    if (e.key === 'Escape') {
      if (pen) togglePen(false)
      else if (wide) expand(false)
    }
    if (e.target.closest('button')) return
    if (e.code === 'Space') {
      e.preventDefault()
      cinema(p, hide)
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      pick(script(p).index + (e.key === 'ArrowLeft' ? -1 : 1))
    }
  })
  listen($('#sheet'), 'close', closeDraft)
  cleanup(() => {
    cancelAnimationFrame(animation)
  })
}
run({
  start: 'set',
  icon: 'Clapperboard',
  tabs: () => [],
  render,
  mount,
  action,
  help,
  save: () => p,
  validate: clean,
  nextLesson,
  outputLabel: () => tx("kf99fb44f707b"),
  output: () => storyboard(p, hide),
  reset: () => {
    history(p)
    p = fresh(p.id, p.numbers)
    dirty = false
    hide = false
    feedback = ''
  },
  load: (value) => {
    history(p)
    p = value
    dirty = true
    hide = false
    feedback = ''
    return 'set'
  },
})
