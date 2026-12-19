'use strict';
{
const VERSION = '1.0.1';
const T = [
  {n:'Belonging',c:'Coral',f:'#F0997B',m:'#D85A30',rgb:'216,90,48',r:146.83,p:['1 Never belonged','2 Misunderstood by family','16 Lonely in a crowd'],a:'I was never meant to blend in. I was meant to be awake.',b:'Breathe in coral warmth. Breathe out the need to be understood by everyone.'},
  {n:'Wounds',c:'Amber',f:'#EF9F27',m:'#BA7517',rgb:'239,159,39',r:164.81,p:['3 Betrayed','4 Inherited pain','5 Survived darkness','9 Tears at night','12 Lost everything'],a:'What broke me also built me. The cycle ends with me.',b:'Breathe in strength. Breathe out what was never yours to carry.'},
  {n:'Sensitivity',c:'Teal',f:'#5DCAA5',m:'#1D9E75',rgb:'29,158,117',r:196,p:['7 Sacred retreat','8 Feels deeply','13 Spiritual rest'],a:'My rest is sacred. I may lay my sword down.',b:'Breathe in stillness. Breathe out exhaustion.'},
  {n:'Opposition',c:'Violet',f:'#AFA9EC',m:'#7F77DD',rgb:'127,119,221',r:220,p:['6 Envied','10 Called too much','11 Silent attacks','14 Judged for light'],a:'Their shadows are not my burden. My light stays lit.',b:'Breathe in protection. Breathe out every word that tried to shrink you.'},
  {n:'Faith',c:'Blue',f:'#85B7EB',m:'#378ADD',rgb:'55,138,221',r:261.63,p:['15 Questions path','17 Seen by God'],a:'I am seen. I am held. I keep going.',b:'Breathe in all the way down. Breathe out slowly.'}
];
const CL = {
  '00-intro':['Find a still place. Sit or lie down, and let your hands rest open.','Close your eyes, or soften your gaze on the dial.','You are safe here. Nothing is asked of you right now.','Breathe in for four. Hold for four. And let it go for six.'],
  '01-coral-a':['Picture a soft coral light gathering at the center of your chest.','Bring to mind the child who never quite fit. Don’t push the memory away. Let that child sit beside you.','Breathe in coral warmth. Breathe out the need to be understood by everyone.'],
  '02-coral-b':['Say silently: I was never meant to blend in. I was meant to be awake.'],
  '03-amber-a':['Let the light deepen to amber, like late sun through honey.','Notice the betrayals, the losses, the nights of tears. You don’t have to relive them. Just watch them from a distance, held in amber light.','Breathe in strength. Breathe out what was never yours to carry.'],
  '04-amber-b':['Say silently: What broke me also built me. The cycle ends with me.'],
  '05-teal-a':['Now the light cools to teal, like calm, clear water.','Notice any tiredness in your body. Your shoulders. Your jaw. Your eyes. Let each place soften.','Breathe in stillness. Breathe out exhaustion.'],
  '06-teal-b':['Say silently: My rest is sacred. I may lay my sword down.'],
  '07-violet-a':['The water turns violet, a quiet shield around you.','Picture the envy, the judgment, the battles no one saw. Watch each one touch the violet edge, and dissolve.','Breathe in protection. Breathe out every word that tried to shrink you.'],
  '08-violet-b':['Say silently: Their shadows are not my burden. My light stays lit.'],
  '09-blue-a':['Finally, let deep blue fill the space around you, wide as a night sky.','Remember every time you questioned your path, and every time you rose anyway. Feel that you are fully seen. Every scar. Every silent tear.','Breathe in, all the way down. Breathe out slowly.'],
  '10-blue-b':['Say silently: I am seen. I am held. I keep going.'],
  '11-closing':['Let all five colors blend into one warm light resting in your chest. Coral, amber, teal, violet, blue.','You weren’t chosen because you’re perfect. You were chosen because you didn’t quit.','Say silently: I turn my pain into purpose. I was built for this.','Wiggle your fingers and toes. Take one last deep breath. When you’re ready, open your eyes.','This isn’t the end of your story. It’s your activation.']
};
const NAMES = Object.keys(CL);
const DUR = {'00-intro':22.1,'01-coral-a':19.8,'02-coral-b':6.3,'03-amber-a':22.4,'04-amber-b':6.9,'05-teal-a':20.1,'06-teal-b':6,'07-violet-a':20.1,'08-violet-b':6.6,'09-blue-a':24.9,'10-blue-b':6.4,'11-closing':36.7};
const $ = id => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
$('ver').textContent = 'v' + VERSION;

/* geometry: viewBox 1000, centre 500, outer 470, inner 215 */
const C = 500, RO = 470, RI = 215;
const P = (a, rr) => { const t = a * Math.PI / 180; return [C + rr * Math.sin(t), C - rr * Math.cos(t)]; };
const glass = [...document.querySelectorAll('.glass')];
const edges = $('edges'), labels = $('labels'), parts = $('parts');
T.forEach((t, i) => {
  const s = i * 72 - 34.5, e = i * 72 + 34.5, pts = [];
  for (let k = 0; k <= 24; k++) pts.push(P(s + (e - s) * k / 24, RO));
  for (let k = 24; k >= 0; k--) pts.push(P(s + (e - s) * k / 24, RI));
  glass[i].style.clipPath = 'polygon(' + pts.map(([x, y]) => (x / 10).toFixed(2) + '% ' + (y / 10).toFixed(2) + '%').join(',') + ')';
  glass[i].style.webkitClipPath = glass[i].style.clipPath;
  glass[i].style.background = `rgba(${t.rgb},.22)`;
  glass[i].setAttribute('role', 'button');
  glass[i].setAttribute('tabindex', '0');
  glass[i].setAttribute('aria-label', t.c + ': ' + t.n);
  glass[i].addEventListener('click', () => manualSel(i));
  glass[i].addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); manualSel(i); } });
  const [o1, o2, i1, i2] = [P(s, RO), P(e, RO), P(s, RI), P(e, RI)];
  edges.append(el('path', {d: `M${o1}A${RO} ${RO} 0 0 1 ${o2}L${i2}A${RI} ${RI} 0 0 0 ${i1}Z`, fill: 'none', stroke: '#fff', 'stroke-opacity': '.38', 'stroke-width': '2', id: 'edge' + i}));
  edges.append(el('path', {d: `M${P(s + 3, RO - 10)}A${RO - 10} ${RO - 10} 0 0 1 ${P(e - 3, RO - 10)}`, fill: 'none', stroke: '#fff', 'stroke-opacity': '.28', 'stroke-width': '3', 'stroke-linecap': 'round'}));
  const [lx, ly] = P(i * 72, (RO + RI) / 2);
  const a = el('text', {x: lx, y: ly - 10, class: 'lab', 'text-anchor': 'middle', 'dominant-baseline': 'central'}); a.textContent = t.n;
  const b = el('text', {x: lx, y: ly + 26, class: 'lab2', 'text-anchor': 'middle', 'dominant-baseline': 'central'}); b.textContent = t.c;
  labels.append(a, b);
});
for (let k = 0; k < 30; k++) {
  const ang = Math.random() * 360, rad = 480 + Math.random() * 120, [x, y] = P(ang, rad);
  const c = el('circle', {class: 'pt', cx: x.toFixed(0), cy: y.toFixed(0), r: (2.5 + Math.random() * 4).toFixed(1), fill: T[0].f});
  c.style.setProperty('--d', (6 + Math.random() * 7).toFixed(1) + 's');
  c.style.setProperty('--w', (-Math.random() * 12).toFixed(1) + 's');
  parts.append(c);
}
function ripple(col, w) {
  const c = el('circle', {class: 'rip', cx: C, cy: C, r: RI - 20, fill: 'none', stroke: col, 'stroke-width': w || 3});
  $('rips').append(c); setTimeout(() => c.remove(), 4700);
}

/* audio engine */
let ac, master, bus, amb, nar, windG, windF, drone = null, ambOn = false, narOn = true, vol = .7, spark = null;
const BUF = {};
function impulse(d, dec) { const n = ac.sampleRate * d, b = ac.createBuffer(2, n, ac.sampleRate); for (let ch = 0; ch < 2; ch++) { const x = b.getChannelData(ch); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, dec); } return b; }
function init() {
  if (ac) return;
  ac = new (window.AudioContext || window.webkitAudioContext)();
  master = ac.createGain(); master.gain.value = vol; master.connect(ac.destination);
  const rv = ac.createConvolver(); rv.buffer = impulse(7, 2.6);
  const wet = ac.createGain(); wet.gain.value = .7; rv.connect(wet); wet.connect(master);
  const dry = ac.createGain(); dry.gain.value = .45; dry.connect(master);
  bus = ac.createGain(); bus.connect(dry); bus.connect(rv);
  amb = ac.createGain(); amb.gain.value = 0; amb.connect(bus);
  nar = ac.createGain(); nar.gain.value = 1; nar.connect(master);
  const ns = ac.createGain(); ns.gain.value = .12; nar.connect(ns); ns.connect(rv);
  const nb = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate), nd = nb.getChannelData(0);
  let l = 0; for (let i = 0; i < nd.length; i++) { l = (l + .03 * (Math.random() * 2 - 1)) / 1.03; nd[i] = l * 3.5; }
  const src = ac.createBufferSource(); src.buffer = nb; src.loop = true;
  windF = ac.createBiquadFilter(); windF.type = 'bandpass'; windF.frequency.value = 400; windF.Q.value = .8;
  windG = ac.createGain(); windG.gain.value = .02;
  src.connect(windF); windF.connect(windG); windG.connect(amb); src.start();
}
function setDrone(f) {
  const t = ac.currentTime;
  if (drone) { const o = drone; o.g.gain.cancelScheduledValues(t); o.g.gain.setValueAtTime(o.g.gain.value, t); o.g.gain.linearRampToValueAtTime(0, t + 5); setTimeout(() => o.os.forEach(x => x.stop()), 5600); }
  const g = ac.createGain(); g.gain.value = 0;
  const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100; g.connect(lp); lp.connect(amb);
  const os = [];
  [[f / 2, 'sine', 0, .5], [f, 'sine', -5, .6], [f, 'sine', 5, .6], [f * 1.5, 'triangle', 3, .22], [f * 2, 'sine', -3, .18], [f * 3, 'sine', 2, .06]].forEach(([fr, ty, dt, am]) => {
    const o = ac.createOscillator(); o.type = ty; o.frequency.value = fr; o.detune.value = dt;
    const og = ac.createGain(); og.gain.value = am;
    const lf = ac.createOscillator(); lf.frequency.value = .05 + Math.random() * .12;
    const lg = ac.createGain(); lg.gain.value = am * .45; lf.connect(lg); lg.connect(og.gain); lf.start();
    o.connect(og); og.connect(g); o.start(); os.push(o, lf);
  });
  g.gain.linearRampToValueAtTime(.09, t + 5); drone = {g, os};
}
function bowl(f, lv) {
  if (!ambOn) return; const t = ac.currentTime;
  [[1, 1], [2.76, .5], [5.4, .25], [8.93, .12]].forEach(([p, a]) => [0, .8].forEach(bt => {
    const o = ac.createOscillator(); o.frequency.value = f * p + bt;
    const g = ac.createGain(), dur = 8 / Math.sqrt(p);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * lv * .12, t + .03); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(amb); o.start(t); o.stop(t + dur + .1);
  }));
}
function sparkle() {
  if (!ambOn) return;
  const t = ac.currentTime, rt = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3][Math.floor(Math.random() * 5)], f = T[cur].r * rt * (Math.random() < .5 ? 4 : 8);
  const o = ac.createOscillator(); o.frequency.value = f;
  const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.025, t + .4); g.gain.exponentialRampToValueAtTime(.0001, t + 4);
  o.connect(g);
  if (ac.createStereoPanner) { const pn = ac.createStereoPanner(); pn.pan.value = Math.random() * 1.6 - .8; g.connect(pn); pn.connect(amb); } else g.connect(amb);
  o.start(t); o.stop(t + 4.2); spark = setTimeout(sparkle, 2000 + Math.random() * 4000);
}
function ambient(v) {
  init(); ac.resume(); if (ambOn === v) return; ambOn = v;
  const t = ac.currentTime; amb.gain.cancelScheduledValues(t); amb.gain.setValueAtTime(amb.gain.value, t); amb.gain.linearRampToValueAtTime(v ? 1 : 0, t + (v ? 3 : 1.5));
  if (v) { setDrone(T[cur].r); bowl(T[cur].r * 2, .6); sparkle(); } else clearTimeout(spark);
  $('sbtn').textContent = v ? 'Sound off' : 'Sound on'; $('sbtn').setAttribute('aria-pressed', String(v));
}
function duck(on) { if (ac) amb.gain.setTargetAtTime(ambOn ? (on ? .6 : 1) : 0, ac.currentTime, .6); }
async function load() {
  init(); const todo = NAMES.filter(n => !BUF[n]); let k = NAMES.length - todo.length;
  await Promise.all(todo.map(async n => {
    try { const r = await fetch('audio/' + n + '.mp3'); BUF[n] = await ac.decodeAudioData(await r.arrayBuffer()); } catch (e) { /* captions still run on fixed timing */ }
    k++; $('cap').textContent = 'Preparing the voice… ' + k + ' of ' + NAMES.length;
  }));
}

/* dial state */
let cur = 0, ang = 0;
const bgs = [...document.querySelectorAll('.bg')];
function sel(i, quiet) {
  let diff = ((i - cur) % 5 + 5) % 5; if (diff > 2) diff -= 5; ang += diff * 72; cur = i;
  const t = T[i];
  $('marker').style.transform = `rotate(${ang}deg)`;
  glass.forEach((g, k) => { g.classList.toggle('on', k === i); g.style.background = `rgba(${T[k].rgb},${k === i ? .42 : .18})`; });
  T.forEach((_, k) => $('edge' + k).setAttribute('stroke-opacity', k === i ? '.9' : '.32'));
  bgs.forEach((b, k) => b.classList.toggle('on', k === i));
  document.documentElement.style.setProperty('--acc', t.m);
  $('tint').style.background = t.m;
  parts.querySelectorAll('circle').forEach(c => c.setAttribute('fill', t.f));
  $('pname').textContent = t.c + ' · ' + t.n;
  const pts = $('pts'); pts.textContent = '';
  t.p.forEach(x => { const s = document.createElement('span'); s.className = 'pill'; s.textContent = x; pts.append(s); });
  $('aff').textContent = '“' + t.a + '”';
  if (!quiet) { ripple(t.f, 4); if (ambOn) { setDrone(t.r); bowl(t.r * 2, .7); } }
}

/* session engine */
let run = 0, mode = null, t0 = 0, target = 1800, wl = null, src = null;
const STOP = {};
const red = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms, id) => new Promise((res, rej) => setTimeout(() => id === run ? res() : rej(STOP), ms));
function caption(txt) { const c = $('cap'); c.style.opacity = 0; setTimeout(() => { c.textContent = txt; c.style.opacity = 1; }, 650); }
const ph = [['Breathe in', 4, 1.15], ['Hold', 4, 1.15], ['Breathe out', 6, 1]];
function phase(k) {
  $('h1').textContent = ph[k][0];
  const h = $('hub'), s = ph[k][1];
  h.style.transitionDuration = s + 's'; $('tint').style.transitionDuration = s + 's';
  if (!red) h.style.transform = `translate(-50%,-50%) scale(${ph[k][2]})`;
  $('tint').style.opacity = k === 2 ? .12 : .5;
  if (k === 0) ripple(T[cur].f, 2);
  if (ac && ambOn) {
    const t = ac.currentTime; [windG.gain, windF.frequency].forEach(p => { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); });
    if (k === 0) { windG.gain.linearRampToValueAtTime(.12, t + 4); windF.frequency.linearRampToValueAtTime(1500, t + 4); bowl(T[cur].r * 4, .18); }
    if (k === 2) { windG.gain.linearRampToValueAtTime(.015, t + 6); windF.frequency.linearRampToValueAtTime(350, t + 6); }
  }
}
let breaths = 0;
function strip(k, c) {
  document.querySelectorAll('.bp').forEach((p, j) => {
    p.classList.toggle('on', j === k);
    p.querySelectorAll('i').forEach((d, m) => {
      d.classList.toggle('done', j < k || (j === k && m < c - 1));
      d.classList.toggle('now', j === k && m === c - 1);
    });
  });
}
function tickSound() { if (!ac || !ambOn) return; const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = T[cur].r * 6; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.012, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .5); o.connect(g); g.connect(amb); o.start(t); o.stop(t + .55); }
async function breathe(n, id) {
  $('bstrip').classList.add('live');
  for (let i = 0; i < n; i++) {
    breaths++; $('bcount').textContent = 'Breath ' + breaths;
    for (let k = 0; k < 3; k++) {
      phase(k);
      for (let c = 1; c <= ph[k][1]; c++) { $('h2').textContent = c; $('h2').classList.add('big'); strip(k, c); if (c > 1) tickSound(); await wait(1000, id); }
    }
  }
}
function resetHub(txt, sub) {
  $('h1').textContent = txt || 'Breathe'; $('h2').textContent = sub === undefined ? 'in 4 · hold 4 · out 6' : sub; $('h2').classList.remove('big');
  $('bstrip').classList.remove('live'); strip(-1, 0);
  $('hub').style.transform = 'translate(-50%,-50%) scale(1)'; $('tint').style.opacity = 0;
  if (ac && ambOn) windG.gain.setTargetAtTime(.02, ac.currentTime, 1);
}
async function clip(n, id) {
  const lines = CL[n], dur = BUF[n] ? BUF[n].duration : DUR[n];
  const wts = lines.map(s => s.length + 22), sum = wts.reduce((a, b) => a + b, 0);
  if (narOn && BUF[n]) { src = ac.createBufferSource(); src.buffer = BUF[n]; src.connect(nar); duck(true); src.onended = () => duck(false); src.start(); }
  for (let i = 0; i < lines.length; i++) { caption(lines[i]); await wait(dur * wts[i] / sum * 1000, id); }
  await wait(900, id);
}
const fmt = x => { x = Math.max(0, Math.round(x)); return Math.floor(x / 60) + ':' + String(x % 60).padStart(2, '0'); };
function tick() {
  if (mode !== 'journey') return;
  const e = (performance.now() - t0) / 1000;
  $('prog').style.width = Math.min(100, e / target * 100) + '%';
  $('clock').textContent = fmt(target - e);
  if (e > target + 90) { finish(); stopAll(); caption('Session complete.'); }
}
setInterval(tick, 1000);
function stopAll() {
  run++; mode = null;
  if (src) { try { src.stop(); } catch (e) {} src = null; }
  duck(false); resetHub(); $('jbtn').textContent = 'Begin'; $('clock').textContent = fmt(+$('len').value * 60); $('prog').style.width = '0';
  if (wl) { wl.release().catch(() => {}); wl = null; }
}
function finish() { if (!ac) return; master.gain.setTargetAtTime(0, ac.currentTime, 2.5); setTimeout(() => { ambient(false); if (ac) master.gain.setTargetAtTime(vol, ac.currentTime + .1, .5); }, 10000); }
async function breathFor(sec, id, i) {
  const n = Math.max(1, Math.floor(sec / 14));
  const cues = [T[i].b, 'Say silently: ' + T[i].a, 'Let the ' + T[i].c.toLowerCase() + ' light grow with every breath in.'];
  for (let r = 0; r < n; r++) { if (r > 0 && r % 4 === 0) caption(cues[(r / 4) % 3]); await breathe(1, id); }
  resetHub(); await wait(Math.max(0, sec - n * 14) * 1000, id);
}
async function rest(sec, id, i) {
  resetHub('Rest', 'breathe naturally');
  caption('Rest here in the ' + T[i].c.toLowerCase() + ' light. Breathe naturally. Nothing to do.');
  const end = performance.now() + sec * 1000; let k = 0;
  while (performance.now() < end) {
    await wait(Math.min(1000, end - performance.now()), id); k++;
    if (k % 75 === 0) { bowl(T[i].r * 2, .35); ripple(T[i].f, 2); }
    if (k % 90 === 45) caption(k % 180 === 45 ? 'Say silently: ' + T[i].a : 'If your mind wanders, gently return to the ' + T[i].c.toLowerCase() + ' light.');
  }
}
async function journey() {
  if (mode === 'journey') { stopAll(); finish(); caption('Session ended. Press begin to start again from the top.'); $('clock').textContent = fmt(+$('len').value * 60); return; }
  stopAll(); breaths = 0; $('bcount').textContent = ''; const id = run; mode = 'journey'; $('jbtn').textContent = 'End session';
  init(); await ac.resume(); master.gain.setTargetAtTime(vol, ac.currentTime, .3); ambient(true);
  try { if (navigator.wakeLock) wl = await navigator.wakeLock.request('screen'); } catch (e) {}
  await load(); if (id !== run) return;
  target = (+$('len').value || 30) * 60;
  const narr = NAMES.reduce((a, n) => a + (BUF[n] ? BUF[n].duration : DUR[n]) + .9, 0) + 5 * (2.5 + 2) + 4;
  const free = Math.max(60, target - narr), introS = free * .08, colS = free * .92 / 5;
  t0 = performance.now(); $('prog').style.width = '0'; tick();
  sel(0, true);
  try {
    await clip('00-intro', id); await breathFor(introS, id, 0);
    for (let i = 0; i < 5; i++) {
      sel(i); await wait(2500, id);
      await clip(NAMES[1 + i * 2], id); caption(T[i].b);
      await breathFor(colS * .6, id, i);
      await clip(NAMES[2 + i * 2], id); await rest(colS * .4, id, i); await wait(2000, id);
    }
    glass.forEach(g => { g.classList.add('on'); });
    T.forEach((t, k) => setTimeout(() => { if (id === run) { ripple(t.f, 4); bowl(t.r * 2, .45); } }, k * 900));
    await clip('11-closing', id);
    const left = target - (performance.now() - t0) / 1000;
    if (left > 0) { resetHub('Stillness', ''); caption('Stay as long as you like in this light.'); await wait(left * 1000, id); }
    $('prog').style.width = '100%'; $('clock').textContent = 'Complete';
    finish(); stopAll(); resetHub('Complete', (target / 60) + ' minutes'); $('clock').textContent = 'Complete'; $('prog').style.width = '100%';
    caption('Session complete. This isn’t the end of your story. It’s your activation.');
    $('jbtn').textContent = 'Begin again';
  } catch (e) { if (e !== STOP) throw e; }
}
async function freeBreath() {
  if (mode === 'breath') { stopAll(); return; }
  stopAll(); breaths = 0; const id = run; mode = 'breath'; caption(T[cur].b);
  try { for (;;) await breathe(3, id); } catch (e) { if (e !== STOP) throw e; }
}
function manualSel(i) { if (mode === 'journey') stopAll(); sel(i); caption(T[i].a); }

$('jbtn').addEventListener('click', journey);
$('hub').addEventListener('click', () => { if (mode === null && !ac) journey(); else freeBreath(); });
$('sbtn').addEventListener('click', () => ambient(!ambOn));
$('nbtn').addEventListener('click', () => { narOn = !narOn; if (!narOn && src) { try { src.stop(); } catch (e) {} } $('nbtn').textContent = narOn ? 'Voice on' : 'Voice off'; $('nbtn').setAttribute('aria-pressed', String(narOn)); });
$('prev').addEventListener('click', () => manualSel((cur + 4) % 5));
$('next').addEventListener('click', () => manualSel((cur + 1) % 5));
$('len').addEventListener('change', () => { if (mode !== 'journey') $('clock').textContent = fmt(+$('len').value * 60); });
$('vol').addEventListener('input', e => { vol = e.target.value / 100; if (ac) master.gain.setTargetAtTime(vol, ac.currentTime, .2); });
addEventListener('keydown', e => { if (/INPUT|SELECT/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') manualSel((cur + 1) % 5); if (e.key === 'ArrowLeft') manualSel((cur + 4) % 5); });
document.addEventListener('visibilitychange', async () => { if (document.visibilityState === 'visible' && mode === 'journey' && navigator.wakeLock && !wl) { try { wl = await navigator.wakeLock.request('screen'); } catch (e) {} } });
sel(0, true);

/* install hint + offline */
const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
if (!standalone) {
  const box = $('install'), ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  box.textContent = ios ? 'Install on iPhone: open this page in Safari, tap the Share button, then “Add to Home Screen”.' : 'Install on Android: open the Chrome menu (⋮), then “Add to Home screen” or “Install app”.';
  box.hidden = false;
}
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
