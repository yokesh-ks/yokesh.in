// Writes ../index.html for one section of the reference, at 24 fps.
// Run: node work/build.mjs chorus   (58.083 s to 70.167 s)
//      node work/build.mjs hook     (72.75 s to 79.75 s, "Veezhaa Veera")
//      node work/build.mjs hook portrait   (1080x1920 for Instagram Reels)
//      node work/build.mjs line     (14.75 s Reel, 72.75 s to 87.5 s, the whole sung line, always portrait)
import { writeFileSync } from 'node:fs'

const FPS = 24
// Output is square. Layout below stays in the reference's 1920x1080 coordinates; x is scaled by K.
const SIZE = 1080
const K = SIZE / 1920
// Full-body shots need their own placement in a square: [left, top, scale].
const SQUARE_POSE = {
  ottu: [215, 287, 0.65], adangi: [190, 287, 0.65], kai: [-22, -14, 0.9], kaathu: [-22, -14, 0.9],
  padaiye: [140, 169, 0.75], therandu: [160, 169, 0.75], kaathirukko: [330, 169, 0.75],
}
const SECTION = process.argv[2] ?? 'chorus'
const TOTAL = { chorus: 290, hook: 168, line: 354 }[SECTION]
if (!TOTAL) throw new Error(`Unknown section: ${SECTION}`)
const PORTRAIT = SECTION === 'line' || process.argv[3] === 'portrait'
if (PORTRAIT && !['hook', 'line'].includes(SECTION)) throw new Error('Portrait is laid out for the hook only')
const HEIGHT = PORTRAIT ? 1920 : 1080
const t = (frame) => Math.floor((frame / FPS) * 1e6) / 1e6
const CAP = 0.8 // cap height of Big Shoulders Stencil, in em

const RED = '#b80512'
const WHITE = '#f4eeee'
const GREY = '#4a3c3f'
const BLACK = '#140c0e'

// box = [x, y, width, height] of the capitals, measured on the reference at 1920x1080.
const big = (text, box, extra = {}) => ({ text, box, fill: RED, ...extra })
const small = (text, box, extra = {}) => ({ text, box, fill: RED, spaced: true, ...extra })

const me = (cx, top, extra = {}) => ({ type: 'me', cx, top, ...extra })
const pose = (n, left, top, scale) => ({ type: 'pose', n, left, top, scale })

const chorus = [
  { id: 'othaikku', from: 0, zoom: [1.16, 1], settle: 14, figure: { type: 'gunmen' }, words: [
    big('OTHAIKKU', [25, 80, 1755, 460]),
    small('OTHA', [590, 692, 630, 166], { front: true, at: 8, step: 2 }),
  ] },
  { id: 'erangi', from: 20, zoom: [1, 1.09], figure: me(850, -100), words: [
    big('ERANGI', [246, 126, 1320, 462]),
    small('NIKKANUM', [480, 750, 936, 114], { front: true, at: 26, step: 1 }),
  ] },
  { id: 'thottavan', from: 44, zoom: [0.96, 1.06], figure: me(1060, -110, { flip: true }), words: [
    big('THOTTAVAN', [15, 240, 1890, 420], { out: 63 }),
    small('KANNU', [516, 855, 849, 129], { front: true, at: 50, step: 1, out: 63 }),
  ] },
  { id: 'arandu', from: 68, zoom: [1, 1.1], figure: me(1150, -110, { flip: true }), words: [
    big('ARANDU', [84, 180, 1800, 576]),
    small('NIKKANUM', [414, 855, 1236, 135], { front: true, at: 72, step: 1 }),
  ] },
  { id: 'ottu', from: 88, zoom: [1.06, 1], lens: 'left', figure: pose('07', 210, 184, 0.75), words: [
    big('OTTU', [600, 225, 810, 360], { fill: GREY }),
    small('MOTHAMA', [660, 728, 645, 74], { fill: WHITE, front: true, at: 98, step: 1 }),
  ] },
  { id: 'adangi', from: 116, zoom: [1, 1.07], figure: pose('07', 180, 184, 0.75), words: [
    big('ADANGI', [20, 100, 1345, 510], { fill: GREY }),
    small('NIKKANUME', [285, 700, 1230, 135], { fill: WHITE, front: true, at: 118, step: 1, tilt: 5 }),
  ] },
  { id: 'aemae', from: 136, zoom: [1.05, 1], figure: me(930, -60, { ghost: true }), words: [
    big('AEMAEAEMAEAEMAE', [-300, 426, 2900, 228], { scroll: [0, -420] }),
    big('AEMAEAEMAEAEMAE', [-500, 945, 2900, 240], { scroll: [-300, 120] }),
  ] },
  { id: 'kai', from: 180, zoom: [1.08, 1], lens: 'right', figure: pose('06', 0, -8, 1.3), words: [
    big('KAI', [360, 135, 585, 600], { fill: GREY, at: 186 }),
    small('ASACHAA', [180, 815, 1080, 140], { fill: WHITE, front: true, at: 190, step: 1 }),
  ] },
  { id: 'kaathu', from: 204, zoom: [1, 1.08], figure: pose('06', 0, -8, 1.3), words: [
    big('KAATHU', [105, 135, 1815, 540], { fill: GREY, darkFrom: 3 }),
    small('NIKKUM', [534, 778, 1020, 165], { fill: WHITE, front: true, at: 210, step: 2 }),
  ] },
  { id: 'padaiye', from: 224, zoom: [1, 1.05], figure: pose('07', 300, 40, 0.92), words: [
    big('PADAIYE', [174, 225, 1572, 510], { at: 234, step: 2 }),
    small('OR', [722, 796, 282, 120], { front: true, at: 230, step: 1 }),
  ] },
  { id: 'therandu', from: 252, zoom: [1.06, 1], figure: pose('07', 330, 40, 0.92), words: [
    big('THERANDU', [70, 195, 1850, 435]),
    small('NIKKUM', [320, 690, 1320, 222], { front: true, at: 260, step: 1 }),
  ] },
  { id: 'kaathirukko', from: 272, zoom: [1, 1.04], figure: pose('07', 690, 40, 0.92), words: [
    big('KAATHIRUKKOM', [-160, 195, 2240, 435], { opacity: 0.66, at: 274, step: 1 }),
    small('KAATHIRUKKOM', [345, 806, 1350, 120], { front: true, at: 272, step: 1.4 }),
  ] },
]

// Frame numbers count from 72.75 s. The singer stands full length, then turns into a shadow behind the lyrics.
// standing(h, headY): photo height in output pixels, and where the top of the head lands.
const standing = (h, headY, extra = {}) => ({ type: 'standing', h, headY, ...extra })
const shadow = () => standing(1150, 250, { shadow: true, tall: [1720, 610] })
// The Reel uses the generated studio photos (cut out and trimmed into assets/me), listed back to front.
// Sizes are those of the trimmed cut-outs.
const CROPS = { stand: [643, 1788], walk: [553, 1650], side: [461, 1686], across: [1149, 1639], behind: [636, 1758],
  close: [1152, 1759], main: [862, 1087], raised: [722, 1991], point: [1152, 1727], arms: [1131, 1270], knee: [852, 1454] }
const layer = (name, h, top, cx = 540, look = '') => ({ name, ratio: CROPS[name][0] / CROPS[name][1], h, top, cx, look })
const faded = (cx = 270) => layer('main', 1300, 160, cx, 'faded')
const REEL = {
  veezhaa: [layer('stand', 1300, 520)],
  vaa: [layer('walk', 1250, 640)],
  theeyai: [faded(), layer('side', 1600, 330, 600)],
  eriyum: [layer('across', 1500, 420)],
  omkara: [faded(), layer('behind', 1550, 350, 620)],
  ella: [layer('main', 1600, 340)],
  meeraiyum: [faded(820), layer('raised', 1800, 130)],
  seeraiyum: [layer('point', 1650, 300)],
  sigarathil: [layer('arms', 1190, 610)],
  parakkattum: [faded(800), layer('knee', 1400, 540)],
  asuraa: [layer('stand', 2900, -250, 540, 'faded'), layer('stand', 1050, 820)],
}
const hook = [
  { id: 'veezhaa', from: 0, zoom: [1, 1.06], figure: standing(1140, 300, { tall: [1600, 660] }), words: [
    big('VEEZHAA', [120, 150, 1680, 500], { at: 6, step: 1, tall: [60, 300, 960, 620] }),
    small('VEERAA', [510, 810, 960, 140], { front: true, at: 36, step: 1, tall: [190, 1420, 700, 150] }),
  ] },
  { id: 'vaa', from: 60, zoom: [1.08, 1], figure: standing(980, 400, { tall: [1380, 760] }), words: [
    big('VAA', [540, 60, 840, 570], { tall: [220, 290, 640, 700] }),
    small('VEERAA', [510, 830, 900, 110], { front: true, at: 72, step: 1, tall: [210, 1430, 660, 130] }),
  ] },
  { id: 'theeyai', from: 90, zoom: [1, 1.08], figure: shadow(), words: [
    big('THEEYAI', [270, 420, 1110, 252], { front: true, at: 96, step: 1, tall: [90, 1200, 900, 360] }),
  ] },
  { id: 'eriyum', from: 126, zoom: [1, 1.08], figure: shadow(), words: [
    big('ERIYUM', [168, 270, 1600, 520], { front: true, at: 126, step: 1, tall: [70, 1160, 940, 420] }),
  ] },
  { id: 'omkara', from: 144, zoom: [1.06, 1], figure: shadow(), inset: true, words: [
    big('OMKARA', [240, 312, 1440, 438], { front: true, tall: [70, 1180, 940, 400] }),
  ] },
]
// The rest of the sung line, up to where the voice stops before the instrumental.
const line = [
  ...hook,
  { id: 'ella', from: 168, zoom: [1, 1.1], figure: {}, words: [
    small('ELLA', [600, 500, 720, 120], { front: true, at: 178, step: 1, tall: [230, 1380, 620, 130] }),
  ] },
  { id: 'meeraiyum', from: 197, zoom: [1.08, 1], figure: {}, words: [
    big('MEERAIYUM', [100, 250, 1700, 500], { front: true, at: 197, step: 1, tall: [50, 1200, 980, 400] }),
  ] },
  { id: 'seeraiyum', from: 216, zoom: [1, 1.08], figure: {}, words: [
    big('SEERAIYUM', [100, 250, 1700, 500], { front: true, at: 216, step: 1, tall: [50, 1200, 980, 400] }),
  ] },
  { id: 'sigarathil', from: 235, zoom: [1.08, 1], figure: {}, words: [
    big('SIGARATHIL', [100, 250, 1700, 400], { at: 237, step: 1, tall: [40, 290, 1000, 340] }),
    small('KODI', [600, 700, 720, 130], { front: true, at: 250, step: 1, tall: [250, 1420, 580, 140] }),
  ] },
  { id: 'parakkattum', from: 262, zoom: [1, 1.06], figure: {}, words: [
    big('PARAKKATTUM', [100, 250, 1700, 400], { front: true, at: 262, step: 0.8, tall: [40, 1320, 1000, 300] }),
  ] },
  { id: 'asuraa', from: 274, zoom: [1.12, 1], figure: {}, words: [
    big('ASURAA', [100, 250, 1700, 500], { at: 276, step: 2, out: 342, tall: [40, 420, 1000, 620] }),
  ] },
]
const shots = { chorus, hook, line }[SECTION]

const tweens = []

function word(shot, w, i) {
  const id = `${shot.id}-w${i}`
  const [bx, y, bw, height] = w.box
  // The scrolling refrain stays wider than the frame.
  // Spaced words get extra room, centred, and never a size that makes the letters collide.
  const wide = w.spaced ? Math.min(SIZE - 80, bw * K * 1.3) : bw * (w.scroll ? 0.7 : K)
  let x = w.scroll ? bx * 0.7 : w.spaced ? Math.max(40, Math.min(SIZE - 40 - wide, (bx + bw / 2) * K - wide / 2)) : bx * K
  let width = wide
  let top = y
  let tall = height
  if (PORTRAIT) [x, top, width, tall] = w.tall
  const size = w.spaced ? Math.min(tall / CAP, width / (w.text.length * 0.72)) : tall / CAP
  const letters = [...w.text]
    .map((ch, n) => `<tspan id="${id}-${n}"${w.darkFrom !== undefined && n >= w.darkFrom ? ` fill="${BLACK}"` : ''}>${ch}</tspan>`)
    .join('')
  const at = w.at ?? shot.from
  const step = w.step ?? 0
  ;[...w.text].forEach((_, n) => {
    const on = Math.round(at + n * step)
    if (on > shot.from) tweens.push(`tl.set('#${id}-${n}', { opacity: 0 }, 0)`, `tl.set('#${id}-${n}', { opacity: 1 }, ${t(on)})`)
  })
  if (w.out) tweens.push(`tl.set('#${id}', { opacity: 0 }, ${t(w.out)})`)
  if (w.scroll) tweens.push(`tl.fromTo('#${id}', { x: ${w.scroll[0]} }, { x: ${w.scroll[1]}, duration: ${t(shot.len)}, ease: 'none' }, ${t(shot.from)})`)
  const rotate = w.tilt ? ` transform="rotate(${w.tilt} ${x + width / 2} ${y + height / 2})"` : ''
  return `<svg id="${id}" class="word" viewBox="0 0 1080 ${HEIGHT}" style="opacity:${w.opacity ?? 1}"><text x="${x}" y="${top + tall}" font-size="${size}" fill="${w.fill}" textLength="${width}" lengthAdjust="${w.spaced ? 'spacing' : 'spacingAndGlyphs'}" letter-spacing="${w.spaced ? size * 0.3 : 0}"${rotate}>${letters}</text></svg>`
}

// Portrait cut-out: 862x1292 source, face centre at about x=360.
const ME_H = 940

function figure(shot) {
  const f = shot.figure
  if (PORTRAIT && REEL[shot.id])
    return REEL[shot.id].map((p) => `<img class="photo ${p.look}" src="assets/me/${p.name}-crop.png" style="left:${p.cx - (p.h * p.ratio) / 2}px;top:${p.top}px;height:${p.h}px" alt="">`).join('\n      ')
  if (f.type === 'gunmen')
    return `<div class="gunmen">${[0, -960, 1080].map((x) => `<img style="left:${x}px" src="assets/gunmen.png" alt="">`).join('')}</div>`
  if (f.type === 'pose') {
    const [left, top, scale] = SQUARE_POSE[shot.id]
    return `<img class="pose" src="assets/template/Pose-${f.n}.png" style="left:${left}px;top:${top}px;width:${1440 * scale}px" alt="">`
  }
  if (f.type === 'standing') {
    // Positions measured on the cut-out: head top at 0.211 of its height, body centre at 0.531 of its width.
    const [h, headY] = PORTRAIT ? f.tall : [f.h, f.headY]
    const w = (3024 / 4032) * h
    return `<img class="standing${f.shadow ? ' shadow' : ''}" src="assets/me/full-01-cutout.png" style="left:${540 - 0.531 * w}px;top:${headY - 0.211 * h}px;height:${h}px" alt="">`
  }
  const h = f.h ?? ME_H
  const w = (862 / 1292) * h
  const face = f.flip ? w - (360 / 862) * w : (360 / 862) * w
  const look = f.ghost ? ' ghost' : f.shadow ? ' shadow' : ''
  return `<img class="me${look}" src="assets/me/portrait-01-cutout.png" style="left:${f.cx * K - face}px;top:${f.sqTop ?? 170}px;height:${h}px;${f.flip ? 'transform:scaleX(-1)' : ''}" alt="">`
}

const html = shots.map((shot, i) => {
  const to = shots[i + 1]?.from ?? TOTAL
  shot.len = to - shot.from
  const back = shot.words.filter((w) => !w.front)
  const front = shot.words.filter((w) => w.front)
  const all = [...back, ...front]
  const svg = all.map((w, n) => word(shot, w, n))
  const zoomFrames = shot.settle ?? shot.len
  tweens.push(`tl.fromTo('#${shot.id}-cam', { scale: ${shot.zoom[0]} }, { scale: ${shot.zoom[1]}, duration: ${t(zoomFrames)}, ease: '${shot.settle ? 'power3.out' : 'none'}' }, ${t(shot.from)})`)
  if (shot.from > 0) tweens.push(`tl.fromTo('#${shot.id}-flash', { opacity: 0.85 }, { opacity: 0, duration: ${t(4)}, ease: 'power1.out', immediateRender: false }, ${t(shot.from)})`)
  if (shot.lens) {
    const [a, b] = shot.lens === 'left' ? [0, -900] : [180, 900]
    tweens.push(`tl.fromTo('#${shot.id}-lens', { x: ${a} }, { x: ${b}, duration: ${t(shot.len)}, ease: 'power2.in' }, ${t(shot.from)})`)
  }
  return `
  <div id="${shot.id}" class="clip shot" data-start="${t(shot.from)}" data-duration="${t(shot.len)}" data-track-index="0" data-layout-allow-overflow>
    <div id="${shot.id}-cam" class="full">
      <img class="full" src="assets/${PORTRAIT ? 'bg-tall' : 'bg'}.png" alt="">
      ${svg.slice(0, back.length).join('\n      ')}
      ${figure(shot)}
      ${svg.slice(back.length).join('\n      ')}
      ${shot.inset && !PORTRAIT ? `<div class="eyes${PORTRAIT ? ' stare' : ''}"><img src="assets/me/${PORTRAIT ? 'stare-crop' : 'portrait-01-cutout'}.png" alt=""></div>` : ''}
    </div>
    ${shot.lens ? `<div id="${shot.id}-lens" class="lens ${shot.lens}"></div>` : ''}
    <div id="${shot.id}-flash" class="full flash"></div>
  </div>`
}).join('')

tweens.push(`tl.fromTo('#rain', { y: -1080 }, { y: 0, duration: 0.5, repeat: ${Math.ceil(TOTAL / FPS / 0.5) - 1}, ease: 'none' }, 0)`)

writeFileSync(new URL('../index.html', import.meta.url), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
<style>
  @font-face { font-family: 'Stencil'; src: url('assets/fonts/BigShouldersStencil.ttf'); font-weight: 100 900; }
  html, body { margin: 0; background: #000; }
  #root { position: relative; width: 1080px; height: ${HEIGHT}px; overflow: hidden; }
  .shot, .full, .word { position: absolute; inset: 0; width: 1080px; height: ${HEIGHT}px; }
  img.full { object-fit: cover; }
  .gunmen { position: absolute; left: -460px; top: 0; width: 1920px; height: 1080px; transform: scale(0.9); transform-origin: 52% 100%; }
  .gunmen img { position: absolute; top: 0; width: 1920px; height: 1080px; }
  .word { overflow: visible; -webkit-mask-image: url('assets/distress.png'); }
  .word text { font-family: 'Stencil'; font-weight: 900; font-variation-settings: 'opsz' 72; }
  .me, .pose, .standing, .photo { position: absolute; max-width: none; }
  .photo { filter: grayscale(1) contrast(1.3) brightness(0.82) drop-shadow(-7px 0 0 rgba(150, 10, 20, 0.8)); }
  .standing { transform: rotate(-6deg); transform-origin: 50% 70%;
    filter: grayscale(1) contrast(1.35) brightness(0.78) drop-shadow(-6px 0 0 rgba(150, 10, 20, 0.8)); }
  .standing.shadow { opacity: 0.55; filter: grayscale(1) brightness(0.2) blur(3px); }
  .me { filter: grayscale(1) contrast(1.4) brightness(0.82) drop-shadow(-7px 0 0 rgba(150, 10, 20, 0.8));
    -webkit-mask-image: radial-gradient(ellipse 50% 74% at 50% 42%, #000 84%, transparent 100%); }
  .ghost { opacity: 0.8; filter: grayscale(1) contrast(1.2) blur(3px); }
  .pose { filter: drop-shadow(-6px 0 0 rgba(150, 10, 20, 0.8)); }
  .shadow { opacity: 0.42; filter: brightness(0.25) blur(3px); }
  .eyes { position: absolute; right: 30px; top: ${PORTRAIT ? 300 : 40}px; width: 330px; height: 170px; overflow: hidden; background: #6b4a50; }
  .eyes img { position: absolute; left: -218px; top: -407px; height: 1100px; max-width: none; filter: grayscale(1) contrast(1.4) brightness(0.85); }
  .eyes.stare img { left: -313px; top: -312px; }
  .photo.silhouette { filter: brightness(0.16) blur(2px); opacity: 0.82; }
  .photo.faded { filter: grayscale(1) contrast(1.2) blur(2px); opacity: 0.34; }
  .flash { background: #f2dfe1; opacity: 0; }
  .lens { position: absolute; top: -200px; width: 540px; height: 1500px; border-radius: 50%; background: #0c0507; filter: blur(70px); }
  .lens.left { left: -200px; }
  .lens.right { left: 760px; }
  #rain-wrap, #grade { position: absolute; inset: 0; pointer-events: none; }
  #rain { position: absolute; left: 0; top: 0; width: 1920px; height: ${PORTRAIT ? 3240 : 2160}px; opacity: 0.55;
    background: url('assets/rain.png') repeat-y; }
  #grade { box-shadow: inset 0 0 220px 30px rgba(12, 0, 4, 0.8);
    background: linear-gradient(to top, rgba(40, 0, 6, 0.22), transparent 36%); }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${t(TOTAL)}" data-fps="${FPS}" data-width="1080" data-height="${HEIGHT}">
${html}
  <div id="rain-wrap"><div id="rain" data-layout-allow-overflow></div></div>
  <div id="grade"></div>
  <audio id="song" src="assets/audio/${SECTION}.m4a" data-start="0" data-duration="${t(TOTAL)}" data-track-index="1"></audio>
</div>
<script>
  window.__timelines = window.__timelines || {}
  const tl = gsap.timeline({ paused: true })
  ${tweens.join('\n  ')}
  window.__timelines.main = tl
</script>
</body>
</html>
`)
