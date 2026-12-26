// icons: SkipBack SkipForward Rewind StepForward StepBack Pause Play RotateCcw FileVideo SquareArrowOutUpRight CirclePause
import {
  CanvasSource,
  Output,
  BufferTarget,
  Mp4OutputFormat,
  WebMOutputFormat,
  canEncodeVideo,
} from 'mediabunny'
import { $, ib, btn, tx, en, esc, icon, modal, clamp, download, reduced, dismiss } from '../shared/ui.js'
import { script, segments, locate, predictAt, counts } from './model.js'
import { prompt, namesFor } from './stories.js'
import { rich, shortName, describe } from './language.js'
import { canvas, context, paint, label, rounded, font, ready } from './stage.js'

const dark = '#15273e',
  white = '#fffdf6'
function wrapped(g, str, width, sz, b = 700) {
  g.font = font(sz, b)
  let row = '',
    lines = []
  const units = String(str)
    .split(/(\s+|[a-z0-9]+(?:[.,]\d+)?)/i)
    .flatMap((v) => (/^[\sa-z0-9.,]+$/i.test(v) ? [v] : Array.from(v)))
  for (const u of units) {
    if (!u) continue
    if (row && g.measureText(row + u).width > width) {
      lines.push(row.trim())
      row = ''
    }
    row += u
  }
  if (row.trim()) lines.push(row.trim())
  return lines
}
function textBox(g, s, x, y, w, h, sz, max, color = dark, weight = 720) {
  let lines = wrapped(g, s, w, sz, weight)
  while ((lines.length > max || lines.length * sz * 1.27 > h) && sz >= 9) {
    sz -= 1
    lines = wrapped(g, s, w, sz, weight)
  }
  const step = sz * 1.24
  lines.forEach((l, i) =>
    label(g, l, x, y + h / 2 + (i - (lines.length - 1) / 2) * step, sz, color, 'left', w, weight),
  )
}
export function still(g, p, w, h, moment, hide = false, lowMotion = false) {
  const t = script(p),
    f = t.shots[moment.to],
    last = t.shots[moment.from]
  const stroke = clamp((moment.progress - 0.14) / 0.86, 0, 1)
  const post = paint(g, p, f, w, h, {
    from: last,
    time: moment.progress,
    intro: moment.to === 0,
    hide,
    reduced: lowMotion,
    writing: lowMotion ? 1 : stroke,
  })
  return post
}
export function cinema(p, masked = false, initial = 0, onRemix = null, exampleKey = '', swap = null) {
  const t = script(p),
    times = segments(p),
    end = times.at(-1).end
  let ms = initial ? times[initial].start : 0,
    raf = 0,
    clock = 0,
    playing = false,
    hide = masked,
    stopAtFinal = false,
    repeat = false
  const note = tx("k8255a226f7c8")
  const smallTime = (x) => (x / 1000).toFixed(1)
  modal(
    note,
    `<div class="cinemaHead"><h3>${rich(p)}</h3></div>
 <div class="screen"><canvas id="movie" width="1680" height="720" role="img"></canvas><div class="filmCaption"></div></div>
 <aside class="prediction" hidden aria-live="polite"></aside>
 <div class="transport">${ib('scrubBack', tx("ke12e79ff4277"), 'StepBack', 'flat')}${ib('scrubPlay', tx("k9019de5d4611"), 'Pause', 'mainPlay')}${ib('scrubNext', tx("k7432985194a0"), 'StepForward', 'flat')}
 <input type="range" min="0" max="${end}" value="0" step="1" aria-label="${tx("k42d692c11177")}" id="seek"><output class="filmTime"></output></div>
 <div class="runline"><div class="cinemaSteps">${times.map((d, i) => `<button data-seek="${i}" type="button">${i + 1}</button>`).join('')}</div>
 <div>${t.shots.length > 1 ? btn('predict', tx("k1cbb92abc547"), 'CirclePause', 'small', 'aria-pressed="false"') : ''}${ib('blind', tx("k8ac9ae59aa6a"), 'EyeOff', 'flat')}${ib('loopFilm', tx("k934a5e5e2a1b"), 'Repeat', 'flat')}</div></div>
 <div class="ending" hidden></div>
 ${
   onRemix
     ? `<div class="remixBar"><div class="chooseFilm" role="group" aria-label="${tx("k9c46146bec11")}">${[
         ['buns', tx("k260f16755cc3")],
         ['badges', tx("k146de8270528")],
       ]
         .map(
           ([key, name]) =>
             `<button type="button" class="small" data-film="${key}" aria-pressed="${key === exampleKey}">${name}</button>`,
         )
         .join('')}</div>${btn('useDemo', tx("ke17108c0bf93"), 'Clapperboard', 'solid')}</div>`
     : ''
 }`,
    true,
  )
  const d = $('#sheet')
  d.classList.add('cinema')
  const c = $('#movie'),
    control = $('[data-act="scrubPlay"]'),
    g = context(c),
    seek = $('#seek')
  const finish = () => {
    cancelAnimationFrame(raf)
    playing = false
  }
  const cut = predictAt(p),
    pausePoint = times[cut],
    names = namesFor(p, en())
  const actual = counts(t.shots[cut]),
    before = counts(t.shots[Math.max(0, cut - 1)])
  const sides = [0, 1].filter((j) => actual[j] !== before[j])
  const panel = $('.prediction')
  let forecast = null,
    asking = false,
    shown = false
  const question = sides.length
    ? tx("ka779409172bf")
    : tx("kb1e4ef17e66c")
  function resetForecast() {
    asking = false
    forecast = null
    shown = false
    panel.hidden = true
    panel.replaceChildren()
  }
  function requestForecast() {
    resetForecast()
    asking = true
    if (!sides.length) return
    panel.innerHTML =
      '<form id="predictionForm" autocomplete="off">' +
      sides
        .map(
          (j) =>
            '<label class="guess' +
            j +
            '">' +
            esc(names[j]) +
            '<input id="guess' +
            j +
            '" type="text" inputmode="numeric" maxlength="2" required placeholder="?" aria-label="' +
            esc(names[j] + tx("kc719f407c37f")) +
            '"></label>',
        )
        .join('') +
      '<button type="submit" class="solid">' +
      icon('Play', 17) +
      tx("kbc316a21ca8d") +
      '</button></form><p class="predictionError" hidden></p>'
    panel.hidden = false
    $('#predictionForm').onsubmit = (e) => {
      e.preventDefault()
      const vals = sides.map((j) =>
        $('#guess' + j)
          .value.trim()
          .normalize('NFKC'),
      )
      if (vals.some((s) => !/^\d{1,2}$/.test(s) || Number(s) > 24)) {
        const msg = $('.predictionError')
        msg.textContent = tx("k3e16a7eb6209")
        msg.hidden = false
        return
      }
      asking = false
      forecast = vals.map(Number)
      panel.hidden = true
      control.focus({ preventScroll: true })
      play()
    }
  }
  function showResult() {
    const ready = forecast && !hide && ms >= pausePoint.arrive
    if (!ready) {
      if (shown) {
        panel.hidden = true
        shown = false
      }
      return
    }
    if (shown) return
    const same = sides.every((j, i) => forecast[i] === actual[j])
    const title = same
      ? tx("k1f779b517b7e")
      : tx("kb29cdeddef4e")
    panel.innerHTML =
      '<div class="guessReview"><b>' +
      title +
      '</b><span>' +
      sides
        .map(
          (j, i) =>
            esc(names[j]) +
            tx("k1c16ff499868") +
            forecast[i] +
            tx("k1d2e858ec056") +
            actual[j],
        )
        .join('　') +
      '</span><button type="button" class="small" id="revisit">' +
      icon('RotateCcw', 15) +
      tx("k30442a1038ec") +
      '</button></div>'
    $('#revisit').onclick = () => {
      pause()
      ms = Math.max(0, pausePoint.start - 670)
      draw()
      play()
    }
    panel.hidden = false
    shown = true
  }
  function draw() {
    const b = locate(times, ms),
      f = t.shots[b.to]
    still(g, p, c.width, c.height, b, hide, reduced())
    c.setAttribute('aria-label', describe(p, b.to, hide))
    const caption = asking ? question : f.caption || (!hide ? shortName(p, b.to, true) : '')
    showResult()
    $('.filmCaption').hidden = !caption
    $('.filmCaption').textContent = caption
    seek.value = String(ms)
    $('.filmTime').textContent = smallTime(ms) + ' / ' + smallTime(end) + 's'
    for (const n of d.querySelectorAll('[data-seek]'))
      n.setAttribute('aria-current', String(+n.dataset.seek === b.to))
    const ending = $('.ending')
    ending.hidden = hide || ms < end || !(t.equation || t.why)
    if (!ending.hidden) ending.textContent = [t.equation, t.why].filter(Boolean).join('　')
    $('[data-act="blind"]').setAttribute('aria-pressed', String(hide))
  }
  function mark() {
    const msg = playing ? tx("k9019de5d4611") : ms >= end ? tx("kd8afd68c879b") : tx("k5f3bc03224f1")
    control.innerHTML = icon(playing ? 'Pause' : ms >= end ? 'RotateCcw' : 'Play', 21)
    control.setAttribute('aria-label', msg)
    control.title = msg
  }
  function pause() {
    finish()
    mark()
  }
  function tick(now) {
    if (!playing || !c.isConnected) return
    const next = Math.min(end, ms + Math.max(0, now - clock))
    clock = now
    const limit = pausePoint.start
    if (stopAtFinal && ms < limit && next >= limit) {
      ms = limit - 1
      stopAtFinal = false
      $('[data-act="predict"]').setAttribute('aria-pressed', 'false')
      pause()
      requestForecast()
      draw()
      return
    }
    ms = next
    draw()
    if (ms === end) {
      if (!repeat) {
        pause()
        return
      }
      ms = 0
    }
    raf = requestAnimationFrame(tick)
  }
  function play() {
    if (playing) {
      pause()
      return
    }
    if (asking) resetForecast()
    if (ms >= end) {
      ms = 0
      resetForecast()
    }
    playing = true
    mark()
    clock = performance.now()
    raf = requestAnimationFrame(tick)
  }
  const jump = (index) => {
    pause()
    resetForecast()
    ms = times[clamp(index, 0, times.length - 1)].end - 1
    draw()
    mark()
  }
  if (onRemix)
    $('[data-act="useDemo"]').onclick = () => {
      pause()
      onRemix()
    }
  control.onclick = play
  seek.oninput = () => {
    pause()
    resetForecast()
    ms = +seek.value
    draw()
    mark()
  }
  $('[data-act="scrubBack"]').onclick = () => jump(locate(times, ms).to - 1)
  $('[data-act="scrubNext"]').onclick = () => jump(locate(times, ms).to + 1)
  $('[data-act="blind"]').onclick = () => {
    hide = !hide
    draw()
  }
  $('[data-act="loopFilm"]').onclick = (e) => {
    repeat = !repeat
    e.currentTarget.setAttribute('aria-pressed', String(repeat))
  }
  if (t.shots.length > 1)
    $('[data-act="predict"]').onclick = (e) => {
      stopAtFinal = !stopAtFinal
      if (stopAtFinal) {
        resetForecast()
        if (ms >= pausePoint.start) ms = 0
        draw()
        if (!playing) play()
      }
      e.currentTarget.setAttribute('aria-pressed', String(stopAtFinal))
    }
  for (const n of d.querySelectorAll('[data-seek]')) n.onclick = () => jump(+n.dataset.seek)
  const keys = (e) => {
    if (e.code === 'Space' && !e.target.closest('button,input')) {
      e.preventDefault()
      play()
    }
  }
  function resize() {
    if (!c.isConnected) return
    const portrait = window.innerWidth <= 610 && window.innerHeight >= 540
    const w = portrait ? 1024 : 1680,
      h = portrait ? (window.innerHeight >= 740 ? 910 : 740) : 720
    if (c.width !== w || c.height !== h) {
      c.width = w
      c.height = h
      context(c)
    }
    draw()
  }
  d.addEventListener('keydown', keys)
  window.addEventListener('resize', resize)
  function dispose() {
    finish()
    d.removeEventListener('keydown', keys)
    d.removeEventListener('close', dispose)
    window.removeEventListener('resize', resize)
  }
  d.addEventListener('close', dispose, { once: true })
  if (swap)
    for (const b of d.querySelectorAll('[data-film]')) {
      b.onclick = () => {
        if (b.dataset.film === exampleKey) return
        const next = b.dataset.film
        dispose()
        swap(next)
        d.querySelector('[data-film="' + next + '"]')?.focus({ preventScroll: true })
      }
    }
  resize()
  play()
}
export async function storyboard(p, hide = false) {
  await ready
  const t = script(p),
    rows = Math.ceil(t.shots.length / 2)
  const width = 1600,
    each = 424,
    footer = hide ? 65 : 216,
    height = 235 + each * rows + footer
  const c = canvas(width, height),
    g = context(c)
  g.fillStyle = '#fbf6ec'
  g.fillRect(0, 0, width, height)
  rounded(g, 46, 32, 69, 53, 14, dark)
  label(g, '022', 80, 58, 26, white)
  label(g, tx("k2936f099643a"), 137, 58, 34, dark, 'left')
  label(g, 'DD365    /    ' + tx("k0faca7e5224e"), 1550, 58, 22, '#576876', 'right')
  textBox(g, prompt(p, en()), 48, 96, 1504, 112, 36, 3)
  t.shots.forEach((f, i) => {
    const x = 46 + 766 * (i % 2),
      y = 225 + each * Math.floor(i / 2)
    rounded(g, x, y, 740, 405, 25, 'white', '#d9d6c9', 2)
    g.save()
    g.translate(x + 10, y + 10)
    g.beginPath()
    g.roundRect(0, 0, 720, 307, 18)
    g.clip()
    paint(g, p, f, 720, 307, { hide })
    g.restore()
    rounded(g, x + 14, y + 330, 51, 51, 14, '#1e3548')
    label(g, '' + (i + 1), x + 39, y + 355, 24, '#ffffff')
    textBox(
      g,
      f.caption || (!hide ? shortName(p, i, true) + '   ·   ' + describe(p, i) : tx("k72944e65e425")),
      x + 83,
      y + 321,
      637,
      76,
      24,
      2,
    )
  })
  const base = 227 + each * rows
  if (!hide) {
    rounded(g, 46, base, 1508, 147, 24, '#e1f2ee')
    label(g, tx("kfec57b9378a6"), 76, base + 40, 21, '#03665f', 'left')
    label(g, t.equation || '____________________', 76, base + 97, 40, dark, 'left', 558)
    label(g, tx("kc28cd3c21a66"), 711, base + 40, 21, '#03665f', 'left')
    textBox(g, t.why || '___________________________________', 711, base + 56, 806, 76, 26, 3)
  }
  label(
    g,
    tx("k146bdca83cd1"),
    48,
    height - 30,
    19,
    '#4a5968',
    'left',
  )
  return c
}
function renderFilmFrame(g, p, at, total, hide) {
  const t = script(p)
  g.fillStyle = white
  g.fillRect(0, 0, 1280, 720)
  textBox(g, prompt(p, en()), 32, 3, 1216, 95, 33, 3)
  g.save()
  g.translate(0, 102)
  still(g, p, 1280, 526, at, hide)
  g.restore()
  g.fillStyle = dark
  g.fillRect(0, 628, 1280, 92)
  const f = t.shots[at.to],
    final = total && at.to === t.shots.length - 1
  const words =
    final && !hide && (t.equation || t.why)
      ? [t.equation, t.why].filter(Boolean).join('  ·  ')
      : f.caption || (!hide ? shortName(p, at.to, true) : tx("ka897921be06a"))
  rounded(g, 26, 652, 54, 45, 13, '#fdda70')
  label(g, at.to + 1, 53, 674, 25, dark)
  textBox(g, words, 98, 632, 954, 84, 30, 3, 'white')
  label(g, 'DD365   /   022', 1250, 675, 20, '#d9e5ed', 'right')
}
const breathe = () => new Promise((done) => setTimeout(done, 0))
async function encode(p, hide, signal, update) {
  const c = canvas(1280, 720),
    g = context(c),
    times = segments(p),
    length = times.at(-1).end
  const extended = !hide && !!(script(p).equation || script(p).why),
    end = length + (extended ? 2350 : 250)
  const fps = 24,
    count = Math.ceil((end * fps) / 1000)
  const render = (t) => renderFilmFrame(g, p, locate(times, t), t >= length, hide)
  const alive = () => {
    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError')
  }
  if (window.VideoEncoder && window.VideoFrame)
    for (const codec of ['avc', 'vp9', 'vp8']) {
      let out
      try {
        alive()
        if (!(await canEncodeVideo(codec, { width: 1280, height: 720, bitrate: 4050000, frameRate: fps })))
          continue
        const mp4 = codec === 'avc',
          target = new BufferTarget()
        out = new Output({
          format: mp4 ? new Mp4OutputFormat({ fastStart: 'in-memory' }) : new WebMOutputFormat(),
          target,
        })
        const source = new CanvasSource(c, { codec, bitrate: 4050000, keyFrameInterval: 2 })
        out.addVideoTrack(source, { frameRate: fps })
        await out.start()
        for (let i = 0; i < count; i++) {
          alive()
          render((1000 * i) / fps)
          await source.add(i / fps, 1 / fps, { keyFrame: i % (fps * 2) === 0 })
          if (i % 4 === 0) {
            update((i + 1) / count)
            await breathe()
          }
        }
        source.close()
        await out.finalize()
        alive()
        const ext = mp4 ? 'mp4' : 'webm'
        if (!target.buffer || target.buffer.byteLength < 4096) throw Error('Encoder returned an empty stream')
        return { blob: new Blob([target.buffer], { type: 'video/' + ext }), ext }
      } catch (error) {
        if (out)
          try {
            await out.cancel()
          } catch {}
        if (signal.aborted) throw error
      }
    }
  const mime = ['video/mp4;codecs=avc1.42E01F', 'video/mp4', 'video/webm;codecs=vp8', 'video/webm'].find(
    (type) => window.MediaRecorder?.isTypeSupported(type),
  )
  if (!mime || !c.captureStream) throw Error('Unsupported')
  render(0)
  const stream = c.captureStream(fps)
  try {
    const recorder = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 4400000 }),
      chunks = []
    let error
    const done = new Promise((resolve) => {
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data)
      }
      recorder.onstop = resolve
      recorder.onerror = (e) => {
        error = e.error || new Error()
        resolve()
      }
    })
    recorder.start(1000)
    try {
      const start = performance.now()
      for (let elapsed = 0; elapsed < end; elapsed = performance.now() - start) {
        alive()
        if (document.hidden || error) throw new Error('Recording interrupted')
        render(elapsed)
        update(elapsed / end)
        await new Promise((r) => setTimeout(r, 28))
      }
    } finally {
      if (recorder.state === 'recording') recorder.stop()
      await done
    }
    alive()
    if (!chunks.length || error) throw Error('Empty recording')
    const ext = mime.startsWith('video/mp4') ? 'mp4' : 'webm'
    return { blob: new Blob(chunks, { type: 'video/' + ext }), ext }
  } finally {
    stream.getTracks().forEach((t) => t.stop())
  }
}
export async function exportFilm(p, hide = false) {
  modal(
    tx("k8ff15990644b"),
    `<div class="renderJob"><div class="bigFilm">${icon('Clapperboard', 36)}</div><h3>${tx("k3a4d01e4c891")}</h3><progress id="progress" max="1" value="0"></progress>
 <output id="percent">0%</output><p class="note">${tx("k84a421ff753b")}</p>${btn('_close', tx("k1800e4dbf3b7"))}</div>`,
  )
  const dialog = $('#sheet')
  const job = new AbortController()
  dialog.addEventListener('close', () => job.abort(), { once: true })
  try {
    await ready
    const { blob, ext } = await encode(p, hide, job.signal, (v) => {
      if (job.signal.aborted) return
      $('#progress').value = v
      $('#percent').value = Math.round(100 * v) + '%'
    })
    if (job.signal.aborted) return
    const url = URL.createObjectURL(blob)
    const file = new File([blob], 'DD365-022-Math-Story.' + ext, { type: blob.type })
    let sharing = false
    try {
      sharing = !!navigator.canShare?.({ files: [file] })
    } catch {}
    modal(
      tx("kd94562dad0e3"),
      `<video id="cut" src="${url}" playsinline controls muted preload="metadata"></video>
   <div class="jobNote">${ext.toUpperCase()}  ·  1280 × 720  ·  ${(blob.size / 1048576).toFixed(1)} MB</div>
   <div class="actions">${sharing ? btn('shareFilm', tx("k52e42641d4e4"), 'Share2') : ''}${btn('downloadFilm', tx("kef6180082976"), 'Download', 'solid')}</div>`,
      true,
    )
    $('[data-act="downloadFilm"]').onclick = () => download(blob, file.name)
    if (sharing)
      $('[data-act="shareFilm"]').onclick = () => navigator.share({ files: [file] }).catch(() => {})
    dialog.addEventListener('close', () => URL.revokeObjectURL(url), { once: true })
  } catch (e) {
    if (job.signal.aborted) return
    modal(
      tx("kbbe3b06df481"),
      `<p>${tx("k8fa087f1a017")}</p><div class="actions">${btn('_save', tx("k89fa1b6c7de2"), 'Save')}${btn('_export', tx("k18438a591753"), 'Image', 'solid')}</div>`,
    )
  }
}
