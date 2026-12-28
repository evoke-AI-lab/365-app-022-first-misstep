// icons: FileVideo FolderHeart PenLine Sparkles CirclePlus WandSparkles SquarePen BookCopy ArrowDownToLine BadgeCheck FileImage LockOpen PartyPopper MessageCircleQuestion PictureInPicture2 Timer ChevronLeft ChevronRight EyeOff ImageDown Paintbrush Layers3 Undo2 Save BookOpenCheck Pen
import {
  $,
  $$,
  tx,
  esc,
  en,
  btn,
  ib,
  chosen,
  icon,
  modal,
  dismiss,
  toast,
  clamp,
  reduced,
} from '../shared/ui.js'
import { source, namesFor, stories, limit, props, sets, cast, families, prompt } from './stories.js'
import {
  clean,
  focus,
  counts,
  frame,
  last,
  fresh,
  script,
  spec,
  edit,
  check,
  setView,
  insert,
  move,
  remove,
  SHOTS,
  MAX,
  normal,
  markEquation,
} from './model.js'
import { preview, paint, context, ink, ready } from './stage.js'
import { shortName, rich, cue, equationCopy } from './language.js'
import { palette, strokeTool } from './pen.js'
import { cinema, still } from './movie.js'

let draft, finishTool
const tr = (pair) => pair[+en()]
const act = (action, text, s = 'Check') => btn(action, text, s, 'solid')
const actions = (html) => '<div class="actions footActions">' + html + '</div>'
const ok = (action, text = tx("kbad6dbdd5186")) => actions(act(action, text))
const saveBtn = () => btn('_save', tx("k97dd8d6de73f"), 'FileDown', 'small')
const level = (name, x) => `<label class="field"><span>${esc(name)}</span>${x}</label>`
const field = (id, value, cap = 12, placeholder = '') =>
  `<input type="text" id="${id}" value="${esc(value)}" maxlength="${cap}" placeholder="${esc(placeholder)}" autocomplete="off" autocapitalize="off">`
const area = (id, value, cap, example, rows = 3) =>
  `<textarea id="${id}" maxlength="${cap}" rows="${rows}" placeholder="${esc(example)}" autocomplete="off">${esc(value)}</textarea>`
const explanation = (x) => `<p class="modalHint">${esc(x)}</p>`
const message = () => '<p class="inlineError" role="status" hidden></p>'
function problem(msg) {
  const el = $('.inlineError')
  if (el) {
    el.hidden = false
    el.textContent = msg
    el.scrollIntoView({ block: 'nearest' })
  }
}
export function closeDraft() {
  if ($('#sheet').open) return
  finishTool?.()
  finishTool = null
  draft = null
}
function decorate(p) {
  ready.then(() => {
    for (const v of $$('canvas[data-item]', $('#sheet'))) preview(v, v.dataset.item, +v.dataset.no, p)
  })
}
function openLibrary(ui, i = -1) {
  const p = ui.p
  const tabs = [tx("k9194dffe6ada"), ...families.map(tr)]
  const data = stories.filter((s) => i < 0 || s.family === i)
  modal(
    tx("k3cd49be8bb1a"),
    `<div class="libraryRow"><div class="tags" role="group" aria-label="${tx("k6888ec3f800e")}">${tabs.map((n, j) => btn('filter:' + (j - 1), n, '', 'small', chosen(j - 1 === i))).join('')}</div>
 ${btn('create', tx("kaa0f3289c349"), 'Plus', 'small makeOwn')}</div>
 <div class="books">${data
   .map((s) => {
     const q = fresh(s.id)
     return `<button class="book" data-act="book:${s.id}" ${chosen(p.id === s.id)}><div class="jacket"><canvas class="libraryScene" data-example="${s.id}" width="420" height="187" aria-hidden="true"></canvas><span>${esc(tr(families[s.family]))}</span></div><div class="bookText"><h3>${esc(tr(s.name))}</h3><p>${esc(prompt(q, en()))}</p></div></button>`
   })
   .join('')}</div>`,
    true,
  )
  $('#sheet').classList.add('catalogue')
  ready.then(() => {
    for (const c of $$('.libraryScene')) {
      const q = fresh(c.dataset.example)
      paint(context(c), q, frame(q), 420, 187)
    }
  })
}
function choose(ui, id) {
  if (!ui.dirty) {
    ui.fresh(id)
    return
  }
  const q = fresh(id)
  modal(
    tx("kab1a4616d777"),
    `<h3 class="sampleQ">${rich(q)}</h3>${explanation(tx("kf78f62efb70a"))}${actions(saveBtn() + act('confirmStory:' + id, tx("k156979551934"), 'BookOpen'))}`,
  )
}
function scenario(ui, create = false) {
  const p = ui.p,
    s = source(p.id),
    free = create || p.id === 'free'
  const proto = create ? fresh('free') : ui.story()
  if (create) {
    Object.assign(proto, { prop: p.prop, actors: [...p.actors], draw: structuredClone(p.draw), item: p.item })
    frame(proto).scene = frame(p).scene
  }
  draft = { proto, create }
  if (free) {
    const q = proto.question || ''
    modal(
      create ? tx("k78f348fd2918") : tx("k9484918f574c"),
      `
   ${level(tx("k221e4ff13e21"), area('freeQuestion', q, 160, tx("k1116f53b02d7")))}
   <div class="quickRoles">${proto.actors.map((id, j) => `<div><canvas width="108" height="128" data-item="actor" data-no="${id}"></canvas>${level(tx("k950c490c2692") + (j + 1), field('actorName' + j, proto.names[j], 12, tr(cast[id])))}</div>`).join('')}</div>
   ${create ? `<h3 class="smallTitle">${tx("k4665933b51b5")}</h3><div class="splitInputs">${[0, 1].map((j) => level(tx("k020478a0be6b") + (j + 1), `<input id="start${j}" type="number" inputmode="numeric" min="0" max="24" value="0">`)).join('')}</div>` : ''}
   ${explanation(tx("k2d87cbea3b4f"))}${message()}
   ${actions((create && ui.dirty ? saveBtn() : '') + act('applyScenario', create ? tx("k48b48ec1c05b") : tx("kbad6dbdd5186"), 'Clapperboard'))}`,
    )
    decorate(proto)
    return
  }
  const [A, B] = namesFor(p, en()),
    m = spec(p),
    kind = m.kind
  const facts = {
    more: [A + tx("kd404ed7bdd8a"), tx("kdd1d279fecfb")],
    less: [A + tx("kd404ed7bdd8a"), tx("kdd1d279fecfb")],
    part: [tx("k14f5c1464054"), A + tx("kd404ed7bdd8a")],
    add: [tx("kfae5ea1ec416"), tx("kf820d4c433b5")],
    take: [tx("kfae5ea1ec416"), tx("ka62d3af8a01b")],
    before: [tx("k0d41a5c8203f"), tx("kf820d4c433b5")],
    spent: [tx("k0d41a5c8203f"), tx("ka62d3af8a01b")],
    times: [tx("kd587eece5112"), tx("k6656448207a1")],
    share: [tx("k14f5c1464054"), tx("k6656448207a1")],
    pack: [tx("k14f5c1464054"), tx("kc2424ae9893a")],
    minusplus: [tx("kfae5ea1ec416"), tx("ka62d3af8a01b"), tx("kf820d4c433b5")],
    plusminus: [tx("kfae5ea1ec416"), tx("kf820d4c433b5"), tx("ka62d3af8a01b")],
  }[kind] || [A, B, ...(m.travel && ['give', 'back'].includes(kind) ? [tx("k09d4c62b73e6")] : [])]
  modal(
    tx("k12c9c03c24c7"),
    `<h3 id="reword" class="sampleQ">${rich(p)}</h3><div class="splitInputs">${facts.map((text, j) => level(text, `<input class="known" id="n${j}" type="number" inputmode="numeric" step="1" min="1" max="24" value="${p.numbers[j]}">`)).join('')}</div>
 ${explanation(tx("kb3ccda13adec"))}${message()}
 ${actions(btn('art', tx("kba3571498b15"), 'Palette') + act('applyScenario', tx("k298ba3ef3a00")))}`,
  )
  for (const n of $$('.known'))
    n.oninput = () => {
      const facts = readNumbers()
      $('#reword').innerHTML = limit(kind, facts) ? rich({ ...p, numbers: facts }) : esc(invalid(kind))
    }
}
const readNumbers = () => [0, 1, 2].map((i) => +($('#n' + i)?.value || 0))
function invalid(kind) {
  if (kind === 'more' || kind === 'less')
    return tx("kfcbde1716a80")
  if (kind === 'equal')
    return tx("kd34ecf93100d")
  if (['share', 'pack'].includes(kind))
    return tx("k4ae0cf9532ce")
  if (kind === 'times')
    return tx("kc413f40dbab3")
  return tx("k43ee52c9ce16")
}
function applyScenario(ui) {
  const { proto: q, create } = draft
  if (q.id === 'free') {
    const v = $('#freeQuestion').value.trim()
    if (!v) return problem(tx("k0d4018f8e91b"))
    q.question = v
    q.names = [0, 1].map((j) => $('#actorName' + j).value.trim())
    if ([false, true].some((lang) => new Set(namesFor(q, lang)).size < 2))
      return problem(tx("k0ca7297bf47c"))
    if (create) {
      const numbers = [+$('#start0').value, +$('#start1').value]
      if (numbers.some((n) => !Number.isInteger(n) || n < 0 || n > 24))
        return problem(tx("k586eb9ead933"))
      const t = script(q)
      t.next = 1
      frame(q).piles = numbers.map((n) => Array.from({ length: n }, () => t.next++))
    }
    if (!clean(q)) return problem(tx("kc4688d803d0a"))
    if (create) {
      ui.replace(q)
      return
    }
    dismiss()
    ui.mutate(() => Object.assign(ui.p, q), { now: true })
    return
  }
  const numbers = readNumbers(),
    kind = source(q.id).kind
  if (!limit(kind, numbers)) return problem(invalid(kind))
  const proposed = fresh(q.id, numbers)
  proposed.side = q.side
  for (const k of ['actors', 'names', 'prop', 'draw', 'item']) proposed[k] = q[k]
  proposed.takes.forEach((t) => {
    t.shots[0].scene = frame(q).scene
  })
  ui.replace(proposed)
}
const artCard = (type, n, t, active, action = type + ':' + n) =>
  `<button type="button" data-act="${action}" ${chosen(active)} class="optionImg o-${type}"><canvas data-item="${type}" data-no="${n}" width="${type === 'scene' ? 302 : 146}" height="${type === 'scene' ? 134 : 148}" aria-hidden="true"></canvas><span>${esc(t)}</span></button>`
function art(ui, key = 'scene', keep = false) {
  if (!keep) draft = { proto: ui.story(), tab: key, all: true }
  const q = draft.proto
  draft.tab = key
  const f = frame(q)
  const nav = [
    ['scene', tx("k1d1e6796e4b1")],
    ['prop', tx("k682f740d80bd")],
    ['actor0', tx("k21aa4dc6a9cb")],
    ['actor1', tx("k1da42c9af86b")],
  ]
  let contents = ''
  if (key === 'scene')
    contents = `<div class="setsGrid">${sets.map((s, i) => artCard('scene', i, tr(s), i === f.scene)).join('')}</div>
  <label class="checkRow"><input type="checkbox" id="allScenes" ${draft.all ? 'checked' : ''}>${tx("k14c2f61ad460")}</label>`
  if (key === 'prop')
    contents = `<div class="propGrid">${props
      .slice(0, q.draw.length ? 10 : 9)
      .map((u, i) =>
        artCard('prop', i, i === 9 ? q.item || tx("k8e20446a1d3b") : u[en() ? 2 : 1], i === q.prop),
      )
      .join('')}
 <button class="drawOwn" type="button" data-act="stamp">${icon('Paintbrush', 25)}${tx("k5caca9505341")}</button></div>`
  if (key.startsWith('actor')) {
    const side = +key.slice(-1),
      i = q.actors[side]
    contents = `<div class="actorGrid">${cast.map((s, j) => artCard('actor', j, tr(s), i === j)).join('')}</div>${level(tx("k808f1fca0484"), field('myActor', q.names[side], 12, tr(cast[i])))}
  ${explanation(tx("ke83155a740fd"))}`
  }
  modal(
    tx("k4326314b21b4"),
    `<div class="artboard"><div class="artPreview"><canvas id="artStage" width="890" height="370"></canvas><p class="sampleQ">${rich(q)}</p></div>
 <div class="artChoices"><div class="tags artNav">${nav.map(([k, n]) => btn('artTab:' + k, n, '', 'small', chosen(k === key))).join('')}</div>${contents}</div></div>
 ${message()}${actions(btn('_close', tx("k1800e4dbf3b7")) + act('applyArt', tx("k0dc98ff94024")))}`,
    true,
  )
  $('#sheet').classList.add('design')
  if ($('#myActor'))
    $('#myActor').oninput = (e) => {
      q.names[+key.slice(-1)] = e.target.value.trim()
      refreshArt()
    }
  if ($('#allScenes'))
    $('#allScenes').onchange = (e) => {
      draft.all = e.target.checked
    }
  decorate(q)
  refreshArt()
}
function refreshArt() {
  const q = draft.proto,
    c = $('#artStage')
  if (!c) return
  paint(context(c), q, frame(q), c.width, c.height)
  $('.artPreview .sampleQ').innerHTML = rich(q)
}
function stamp() {
  const q = draft.proto
  draft.drawing = structuredClone(q.draw)
  draft.colour = 1
  draft.weight = 2
  modal(
    tx("k68756e73d85c"),
    `<div class="stampWrap"><canvas width="560" height="560" id="drawProp" aria-label="${tx("k27ae3d56f983")}"></canvas><div class="stampTools"><div id="stampColours"></div>
 <div class="actions">${ib('stampUndo', tx("ke1349a58784a"), 'Undo2', 'flat')}${btn('stampClear', tx("k8a5ed90277a7"), 'Eraser', 'small')}</div></div></div>
 ${level(tx("k91ca4788778e"), field('myProp', q.item, 12, tx("k517a197c71d4")))}
 ${message()}${actions(btn('artTab:prop', tx("k424bbe58876e"), 'ArrowLeft') + act('saveStamp', tx("k533a904dcc6d"), 'Sparkles'))}`,
  )
  const c = $('#drawProp')
  draft.repaint = (line) => {
    const g = context(c)
    g.clearRect(0, 0, c.width, c.height)
    ink(g, draft.drawing, c.width, c.height, 1, true)
    if (line) ink(g, [line], c.width, c.height, 1, true)
  }
  finishTool?.()
  finishTool = strokeTool(
    c,
    () => draft,
    draft.repaint,
    (line) => {
      if (draft.drawing.length >= 80)
        problem(tx("k7b1c2283fa91"))
      else draft.drawing.push(line)
      draft.repaint()
    },
  )
  draft.repaint()
  stampTools()
}
function stampTools() {
  $('#stampColours').innerHTML = palette(draft.colour, draft.weight, 'stamp')
}
function artAction(a, arg, ui) {
  const q = draft.proto
  switch (a) {
    case 'artTab':
      finishTool?.()
      finishTool = null
      art(ui, arg, true)
      return
    case 'scene':
      frame(q).scene = +arg
      break
    case 'prop':
      q.prop = +arg
      break
    case 'actor': {
      const side = +draft.tab.slice(-1)
      if (q.actors[1 - side] === +arg) q.actors[1 - side] = q.actors[side]
      q.actors[side] = +arg
      q.names[side] = ''
      break
    }
    case 'stamp':
      stamp()
      return
    case 'stamp-colour':
      draft.colour = +arg
      stampTools()
      return
    case 'stamp-width':
      draft.weight = +arg
      stampTools()
      return
    case 'stampUndo':
      draft.drawing.pop()
      draft.repaint()
      return
    case 'stampClear':
      draft.drawing = []
      draft.repaint()
      return
    case 'saveStamp':
      if (!draft.drawing.length) return problem(tx("k0ca25b62664d"))
      q.draw = draft.drawing
      q.item = $('#myProp').value.trim() || tx("kdcaaa0b6d791")
      q.prop = 9
      finishTool?.()
      finishTool = null
      art(ui, 'prop', true)
      return
    case 'applyArt': {
      if ([false, true].some((lang) => new Set(namesFor(q, lang)).size < 2))
        return problem(tx("k60476c089e7d"))
      if (draft.all && draft.sceneChosen)
        q.takes.forEach((t) => t.shots.forEach((s) => (s.scene = frame(q).scene)))
      dismiss()
      ui.mutate(() => Object.assign(ui.p, q))
      return
    }
  }
  if (a === 'scene') draft.sceneChosen = true
  const pos = $('#sheet').scrollTop
  art(ui, draft.tab, true)
  $('#sheet').scrollTop = pos
}

function quantity(ui, side, op = 'number', id = null) {
  const p = ui.p,
    names = namesFor(p, en()),
    n = counts(frame(p))
  if (op === 'pass' && side === undefined) side = n[0] && n[1] < MAX ? 0 : 1
  const transfer = op === 'pass',
    group = op === 'size'
  const limit = group ? 8 : transfer ? Math.min(n[side], MAX - n[1 - side]) : MAX
  const initial = group ? frame(p).size : transfer ? Math.min(limit, 1) : n[side],
    low = group ? 2 : transfer ? Math.min(limit, 1) : 0
  draft = { side, op, id }
  const title = group
    ? tx("ka691a20f3d02")
    : transfer
      ? tx("k0dc530d99ee4")
      : tx("ka8150ad2c89a")
  const target = transfer
    ? `<div class="passDir"><b class="role${side}">${esc(names[side])}</b>${ib('swapPass:' + side, tx("k4daaa5b16e63"), 'ArrowRight', 'swapDir')}<b class="role${1 - side}">${esc(names[1 - side])}</b></div>`
    : group
      ? ''
      : `<h3 class="pickName role${side}">${esc(names[side])}</h3>`
  const values = group
    ? ''
    : transfer
      ? explanation(tx("k4f9bc3c10a1d"))
      : explanation(tx("ke4551635c379"))
  modal(
    title,
    `${target}
 <div class="sliderStage"><canvas id="sample" width="748" height="322"></canvas></div>
 <div class="dial">${ib('less', tx("kf06d5d772a6d"), 'Minus')}<input id="amount" type="number" inputmode="numeric" aria-label="${title}" value="${initial}" min="${low}" max="${limit}">${ib('more', tx("k4de37d366c87"), 'Plus')}</div>
 <input aria-label="${tx("k92ae1e64ecab")}" id="slider" type="range" min="${low}" max="${limit}" step="1" value="${initial}">
 ${values}${message()}${ok('applyNumber', transfer ? tx("k09d4c62b73e6") : tx("k0dc98ff94024"))}`,
  )
  const num = $('#amount'),
    slider = $('#slider'),
    c = $('#sample')
  function update() {
    const v = +num.value
    const valid =
      num.value.trim() !== '' && Number.isInteger(v) && v >= low && v <= limit && (!transfer || v > 0)
    $('[data-act="applyNumber"]').disabled = !valid
    $('[data-act="less"]').disabled = v <= low
    $('[data-act="more"]').disabled = v >= limit
    if (!valid) {
      problem(
        limit === 0
          ? tx("kc9732d61370f")
          : tx("k8843c96c5bb6"),
      )
      return
    }
    $('.inlineError').hidden = true
    slider.value = String(v)
    const temp = ui.story()
    frame(temp).block = 'manual'
    frame(temp).caption = ''
    frame(temp).ink = []
    if (transfer) edit(temp, side, 1 - side, v, id)
    else if (group) {
      frame(temp).view = 'sets'
      frame(temp).size = v
    } else if (v !== n[side])
      edit(temp, v > n[side] ? -1 : side, v > n[side] ? side : -1, Math.abs(v - n[side]))
    paint(context(c), temp, frame(temp), c.width, c.height)
  }
  num.oninput = update
  slider.oninput = () => {
    num.value = slider.value
    update()
  }
  $('[data-act="more"]').onclick = () => {
    num.value = String(clamp(+num.value + 1, low, limit))
    update()
  }
  $('[data-act="less"]').onclick = () => {
    num.value = String(clamp(+num.value - 1, low, limit))
    update()
  }
  update()
}
function shotEdit(ui, simple = false) {
  const t = script(ui.p),
    f = frame(ui.p),
    i = t.index
  modal(
    simple ? tx("k8698be8dd243") : tx("kf8f7279d6a0d"),
    `
  <canvas class="shotSample" width="776" height="334"></canvas>
  <div class="shotTitle"><b>${i + 1} / ${t.shots.length}</b>${esc(shortName(ui.p, i, true))}</div>
  ${level(tx("k23a7774aaf62"), area('words', f.caption, 72, tx("k5f148ae81236"), 2))}
  <label class="timebar">${icon('Timer', 19)}${tx("k7e1b8fe3c756")}<input id="hold" aria-label="${tx("kb390b234a38e")}" type="range" min="1" max="6" step="1" value="${f.hold}"><output id="seconds"></output></label>
  ${simple ? '' : `<div class="shotOps">${btn('shift:-1', tx("kb2ee252f96d8"), 'ChevronLeft', 'small', i === 0 ? 'disabled' : '')}${btn('shift:1', tx("ka395662f2022"), 'ChevronRight', 'small', i === t.shots.length - 1 ? 'disabled' : '')}${btn('clone', tx("k20f1b0212e0f"), 'Copy', 'small', t.shots.length >= SHOTS ? 'disabled' : '')}${btn('remove', tx("k8efacac87e47"), 'Trash2', 'small danger', t.shots.length === 1 ? 'disabled' : '')}</div>`}
  ${ok('applyShot')}`,
  )
  const c = $('.shotSample')
  paint(context(c), ui.p, f, c.width, c.height)
  $('#hold').oninput = () => {
    $('#seconds').value = (+$('#hold').value * 0.54).toFixed(1) + ' s'
  }
  $('#hold').oninput()
  if (simple) $('#words').focus({ preventScroll: true })
}
function combine(p, eq) {
  const values = new Set([...p.numbers.filter(Boolean), ...counts(last(p))])
  const nums = Array.from(values).sort((a, b) => a - b)
  return `<div class="calcKeys">${nums.map((n) => btn('key:' + n, '' + n, '', 'num small')).join('')}${['+', '−', '×', '÷', '='].map((n) => btn('key:' + n, n, '', 'op small')).join('')}${ib('key:erase', tx("k5d1b70d599f3"), 'Undo2', 'small')}</div>`
}
function math(ui, review) {
  const p = ui.p,
    t = script(p),
    f = last(p),
    res = check(p),
    done = res.code === 'correct'
  modal(
    review
      ? done
        ? tx("kbd03759a1d28")
        : tx("k29171c1e2142")
      : tx("kfec57b9378a6"),
    `
 <div class="mathWork"><div><p class="sampleQ">${rich(p)}</p><canvas id="evidence" width="790" height="340"></canvas>
 <div class="judgement ${done ? 'green' : ''}">${icon(done ? 'BadgeCheck' : 'Lightbulb', 21)}<span>${esc(cue(p, res.code))}</span></div></div>
 <div class="sumSide">
 ${level(tx("k0bf52961122a"), field('equation', t.equation, 50, tx("k5787f8572699")))}
 ${combine(p, t.equation)}
 <div id="eqResult" role="status" hidden></div>
 ${level(tx("k1f258ca21fde"), area('why', t.why, 160, tx("k36b0f66ca8cf"), 3))}
 </div></div>
 ${actions(btn('tryEq', tx("k337a2cca4891"), 'CircleCheck') + act('saveEq', tx("k5c1a88294c51"), 'Film'))}`,
    true,
  )
  $('#sheet').classList.add('mathPane')
  const c = $('#evidence')
  const shown = spec(p).twin || spec(p).pair ? { ...f, view: 'pair', ink: f.view === 'pair' ? f.ink : [] } : f
  paint(context(c), p, shown, c.width, c.height)
  const input = $('#equation')
  input.oninput = () => {
    $('#eqResult').hidden = true
  }
  input.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      reviewEquation(p)
    }
  }
  if (t.equation) reviewEquation(p)
}
function reviewEquation(p) {
  const eq = $('#equation').value,
    v = markEquation(p, eq),
    r = $('#eqResult')
  r.hidden = false
  r.className = v === 'yes' || v === 'valid' ? 'valid' : ''
  r.textContent = equationCopy(p, eq)
}
function twinned(ui) {
  const p = ui.p
  modal(
    tx("k2f25c0fd7339"),
    `
 <div class="compareRoom">${p.takes
   .map((t, i) => {
     const s = { ...p, side: i }
     return `<article><div class="qBadge">${String.fromCharCode(65 + i)}</div>
 <p class="sampleQ">${rich(s)}</p><canvas width="660" height="318" id="twin${i}"></canvas>
 <div class="written"></div>
 ${t.why && !ui.hide ? '<p class="opinion">' + esc(t.why) + '</p>' : ''}
 <div class="actions">${btn('watchTwin:' + i, tx("k5f3bc03224f1"), 'Play', 'small') + btn('goTwin:' + i, i === p.side ? tx("k88c90e900044") : tx("kdfa6d42f9754"), 'PencilLine', 'small solid')}</div></article>`
   })
   .join('')}</div>
 ${p.takes.every((t) => t.shots.length > 1) ? `<div class="togetherBar">${btn('syncPlay', tx("kcc322c952e85"), 'Play', 'solid')}<input id="syncRange" type="range" min="0" max="1000" value="1000" aria-label="${tx("k190949548df9")}"><output id="syncLabel"></output></div>` : ''}
 ${explanation(p.takes.every((t) => t.shots.length > 1) ? tx("kb2b3855d813b") : tx("k0e636e4e434e"))}`,
    true,
  )
  $('#sheet').classList.add('twinned')
  const slider = $('#syncRange'),
    control = $('[data-act="syncPlay"]')
  const films = p.takes.map((t, i) => {
    const s = { ...p, side: i },
      c = $('#twin' + i),
      g = context(c)
    const label = c.parentNode.querySelector('.written'),
      why = c.parentNode.querySelector('.opinion')
    return { s, c, g, t, label, why }
  })
  let ms = 1,
    playing = false,
    raf = 0,
    previous = 0
  const steps = Math.max(...films.map((a) => a.t.shots.length))
  const stop = () => {
    playing = false
    cancelAnimationFrame(raf)
    if (control) control.innerHTML = icon('Play') + tx("kcc322c952e85")
  }
  function render(value) {
    ms = clamp(value, 0, 1)
    const raw = ms * steps,
      idx = Math.min(steps - 1, Math.floor(raw))
    for (const { s, c, g, t, label, why } of films) {
      const end = t.shots.length - 1,
        to = Math.min(end, idx)
      const done = ms >= 1
      if (done) {
        const f =
          t.shots.length > 1
            ? { ...last(s), view: 'pair', ink: last(s).view === 'pair' ? last(s).ink : [] }
            : last(s)
        paint(g, s, f, c.width, c.height, { hide: ui.hide })
      } else
        still(
          g,
          s,
          c.width,
          c.height,
          { from: Math.max(to - 1, 0), to, progress: to < idx ? 1 : clamp((raw - idx) * 1.58, 0, 1) },
          ui.hide,
          reduced(),
        )
      label.textContent = ui.hide
        ? '?'
        : done
          ? t.equation ||
            (!end ? tx("k5c985344f451") : tx("k100c1a8a02ad"))
          : shortName(s, to)
      if (why) why.hidden = !done
    }
    if (slider) {
      slider.value = String(Math.round(ms * 1000))
      $('#syncLabel').textContent = idx + 1 + ' / ' + steps
    }
  }
  render(1)
  if (slider) {
    const tick = (now) => {
      if (!playing || !control.isConnected) return
      render(ms + Math.max(0, now - previous) / (steps * 1780))
      previous = now
      if (ms >= 1) stop()
      else raf = requestAnimationFrame(tick)
    }
    control.onclick = () => {
      if (playing) {
        stop()
        return
      }
      if (ms >= 1) render(0)
      previous = performance.now()
      playing = true
      control.innerHTML = icon('Pause') + tx("k9019de5d4611")
      raf = requestAnimationFrame(tick)
    }
    slider.oninput = () => {
      stop()
      render(Number(slider.value) / 1000)
    }
    $('#sheet').addEventListener('close', stop, { once: true })
  }
}
function feedback(ui, res) {
  const p = ui.p,
    rel = spec(p).twin || spec(p).pair
  const index = res.code === 'opening' ? 0 : res.index
  if (index != null) {
    const frames = script(p).shots
    const list = index === 0 ? [0] : [index - 1, index]
    const tag = (j) => tx("k8bb42f58d426") + (j + 1) + tx("kefafaca0d4f0")
    modal(
      tx("k0734d2773dcb"),
      `<p class="sampleQ">${rich(p)}</p>
   <div class="stepTrace">${list.map((j) => `<figure><canvas data-part="${j}" width="720" height="328" role="img" aria-label="${esc(tag(j))}"></canvas><figcaption>${esc(tag(j))}${!ui.hide ? '　' + tx("k646f543f7c6f") + frames[j].piles.flat().length : ''}</figcaption></figure>`).join('')}</div>
   <div class="judgement">${icon('Lightbulb', 23)}<b>${esc(cue(p, res.code))}</b></div>
   ${actions(btn('replayHint:' + Math.max(0, index - 1), tx("k0b68b77f4577"), 'Play') + act('focusHint:' + index, tx("k5590ac37bbdf") + tag(index), 'Pencil'))}`,
      true,
    )
    for (const c of $$('.stepTrace canvas'))
      paint(context(c), p, frames[+c.dataset.part], c.width, c.height, { hide: ui.hide })
    return
  }
  const f = last(p)
  const previewFrame = rel && res.code !== 'start' ? { ...f, view: 'pair', ink: [] } : f
  modal(
    tx("kbd27e13f1e80"),
    `<p class="sampleQ">${rich(p)}</p>
 <canvas class="shotSample" id="feedbackShot" width="780" height="355"></canvas>
 <div class="judgement">${icon('Lightbulb', 23)}<b>${esc(cue(p, res.code))}</b></div>
 ${actions(btn('replayHint', tx("kcdc8113e0f67"), 'Play') + (res.code === 'sets' ? act('fixView:sets', tx("k6a3377939a65")) : rel && res.code !== 'start' ? act('fixView:pair', tx("k9da03d397ecc")) : act('_close', tx("k75940cb4e21f"), 'Pencil')))}`,
  )
  const c = $('#feedbackShot')
  paint(context(c), p, previewFrame, c.width, c.height)
}
function exportsPage(ui) {
  const p = ui.p
  const opt = (id, s, a, b) =>
    `<button data-act="${id}" type="button" class="delivery"><i>${icon(s, 24)}</i><span><b>${a}</b><small>${b}</small></span>${icon('ChevronRight', 18)}</button>`
  modal(
    tx("k6e270c1aec09"),
    `<div class="deliveryGrid">
 ${opt('video', 'FileVideo', tx("k9b6c8df1e715"), tx("kd86ac4a86a7d"))}
 ${opt('_export', 'FileImage', tx("k18438a591753"), tx("k42c195f15eb9"))}
 ${opt('_save', 'FileDown', tx("k274bf77037c8"), tx("k9560da649cbc"))}
 </div>${explanation(tx("k6d6de252b60d"))}
 <div class="toggleLine">${btn('toggleHidden', ui.hide ? tx("kde09371660c4") : tx("kbf8a1bddc7c1"), ui.hide ? 'Eye' : 'EyeOff', 'small', chosen(ui.hide))}</div>${ui.hide ? explanation(tx("ke721914552f4")) : ''}`,
  )
}
export function startModal(a, ui, arg) {
  switch (a) {
    case 'library':
      openLibrary(ui)
      break
    case 'create':
    case 'remix':
      scenario(ui, a === 'create')
      break
    case 'art':
      art(ui, arg || 'scene')
      break
    case 'pass':
      quantity(ui, undefined, 'pass')
      break
    case 'number':
      quantity(ui, +arg)
      break
    case 'size':
      quantity(ui, 0, 'size')
      break
    case 'note':
    case 'editShot':
      shotEdit(ui, a === 'note')
      break
    case 'math':
      math(ui, arg === 'review')
      break
    case 'compare':
      twinned(ui)
      break
    case 'feedback':
      feedback(ui, arg)
      break
    case 'exports':
      exportsPage(ui)
      break
    case 'object': {
      draft = { ...arg }
      const n = namesFor(ui.p, en()),
        to = 1 - arg.side
      modal(
        tx("kd6a8f48c9450"),
        `<div class="objectChoice"><canvas data-item="prop" data-no="${ui.p.prop}" width="160" height="162"></canvas>
    ${act('sendOne', tx("k74b90ea8ee0d") + n[to], to === 1 ? 'ArrowRight' : 'ArrowLeft')}
    ${btn('takeOne', tx("k105bb7d46b15"), 'Trash2')}
    ${explanation(tx("kc378058a0f06"))}</div>`,
      )
      decorate(ui.p)
      break
    }
    case 'reset':
      modal(
        tx("kede56fb95d26"),
        `${explanation(tx("k09039445f764"))}${actions(btn('_close', tx("k1800e4dbf3b7")) + act('resetOne', tx("k03337429f657"), 'RotateCcw'))}`,
      )
      break
  }
}
export function sheetAction(a, arg, ui, b, e) {
  const p = ui.p
  switch (a) {
    case 'filter':
      openLibrary(ui, +arg)
      return true
    case 'book':
      choose(ui, arg)
      return true
    case 'confirmStory':
      ui.fresh(arg)
      return true
    case 'applyScenario':
      applyScenario(ui)
      return true
    case 'artTab':
    case 'scene':
    case 'prop':
    case 'actor':
    case 'applyArt':
    case 'stamp':
    case 'stamp-colour':
    case 'stamp-width':
    case 'stampUndo':
    case 'stampClear':
    case 'saveStamp':
      artAction(a, arg, ui)
      return true
    case 'swapPass':
      quantity(ui, 1 - Number(arg), 'pass')
      return true
    case 'applyNumber': {
      const { side, op, id } = draft,
        v = +$('#amount').value,
        n = counts(frame(p))[side]
      dismiss()
      if (op === 'pass') ui.moveBy(side, 1 - side, v, id)
      else if (op === 'size') ui.mutate(() => setView(p, 'sets', v))
      else if (v !== n) ui.moveBy(v > n ? -1 : side, v > n ? side : -1, Math.abs(v - n))
      return true
    }
    case 'sendOne':
    case 'takeOne': {
      const { side, id } = draft
      dismiss()
      ui.moveBy(side, a === 'sendOne' ? 1 - side : -1, 1, id)
      return true
    }
    case 'shift':
    case 'applyShot':
    case 'clone':
    case 'remove': {
      const words = $('#words').value.trim(),
        hold = +$('#hold').value
      dismiss()
      ui.mutate(
        () => {
          frame(p).caption = words
          frame(p).hold = hold
          if (a === 'shift') return move(p, +arg)
          if (a === 'clone') {
            const f = structuredClone(frame(p))
            if (!insert(p)) return false
            Object.assign(frame(p), f, { block: 'manual', paths: [] })
            return true
          }
          if (a === 'remove') return remove(p)
        },
        { now: true },
      )
      return true
    }
    case 'key': {
      const i = $('#equation'),
        end = i.selectionEnd,
        from = i.selectionStart
      if (arg === 'erase') i.setRangeText('', Math.max(0, from - (from === end ? 1 : 0)), end, 'end')
      else if (i.value.length + arg.length - (end - from) <= 50) i.setRangeText(arg, from, end, 'end')
      $('#eqResult').hidden = true
      return true
    }
    case 'tryEq':
      reviewEquation(p)
      return true
    case 'saveEq': {
      const eq = normal($('#equation').value),
        why = $('#why').value.trim()
      dismiss()
      ui.mutate(
        () => {
          script(p).equation = eq
          script(p).why = why
        },
        { now: true },
      )
      return true
    }
    case 'goTwin':
      dismiss()
      if (p.side !== +arg)
        ui.mutate(
          () => {
            p.side = +arg
          },
          { now: true },
        )
      return true
    case 'watchTwin':
      cinema({ ...p, side: +arg }, ui.hide)
      return true
    case 'replayHint':
      ui.play(+arg || 0)
      return true
    case 'focusHint':
      dismiss()
      ui.pick(+arg)
      return true
    case 'fixView':
      dismiss()
      ui.mutate(() => setView(p, arg))
      return true
    case 'resetOne':
      dismiss()
      ui.clear()
      return true
    case 'video':
      ui.video()
      return true
    case 'toggleHidden':
      ui.toggleHidden()
      exportsPage(ui)
      return true
    default:
      return false
  }
}
