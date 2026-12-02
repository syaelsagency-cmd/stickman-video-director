// B9 · Whiteboard Animation — project-local renderer for "Why starting early beats saving more" (9:16).
// Usage: node render.mjs [--frames t1,t2,...] [--out video_silent.mp4]
import { createRequire } from 'module';
import { spawn } from 'child_process';
import fs from 'fs';
import path from 'path';
import { text, measure, arc, circle, box, arrow, line, stickman, wobble, polyLen } from './pen.mjs';

const require = createRequire('/home/user/stickman-video-director/skills/directing-stickman-videos/package.json');
const { createCanvas } = require('@napi-rs/canvas');

const DIR = path.dirname(new URL(import.meta.url).pathname);
const K = 3, W = 1080, H = 1920, FPS = 30;
const LEAD = 0.6;                 // narration starts at video 0.6s
const NARR = 36.31;
const TOTAL = 42.6;
const BG = '#fcfcfb', INK = '#1c1c1c', RED = '#b02a3c', GRAY = '#6f6f6f', CAP = '#565656', UI = '#8f8f8f';
const FIG = 2.3, LAB = 1.55, SMALL = 1.25, CAPW = 0.95;

// ---------------- authoring ----------------
const scenes = [];
let cur;
function scene(id, cutN) { cur = { id, cut: Math.max(0, cutN + LEAD), items: [] }; scenes.push(cur); }
function S(pts, o = {}) { return { pts, w: o.w ?? FIG, color: o.color ?? INK, amp: o.amp ?? 0.45, kind: o.kind ?? 'shape', word: o.word ?? 0 }; }
function T(str, x, yb, cap, o = {}) {
  return text(str, x, yb, cap, { align: o.align ?? 'left' }).map((g) => ({ pts: g.pts, w: o.w ?? (cap >= 12 ? LAB : SMALL), color: o.color ?? INK, amp: 0.1, kind: 'glyph', word: g.word, cap }));
}
function beat(atN, gid, strokes, note) { cur.items.push({ type: 'beat', at: atN + LEAD, gid, strokes, note }); }
function drag(atN, gid, dx, dy, note) { cur.items.push({ type: 'drag', at: atN + LEAD, gid, dx, dy, note }); }
const fig = (st) => st.map((s) => S(s.pts, { amp: s.amp ?? 0.4 }));
const tick = (x) => S(line(x, 330, x, 340), { w: LAB, amp: 0.1 });

// ===== Scene A: Emma vs Leo (narration 0 – 22.3) =====
scene('A', -0.6);
beat(-0.55, 'emma', fig(stickman(100, 100, { pony: true, armTo: { right: [128, 160] } })), 'Two friends: Emma drawn first');
beat(0.25, 'leo', fig(stickman(262, 100, { armTo: { left: [234, 160] } })), 'second friend');
beat(1.23, 'coins', [S(circle(139, 158, 8), { w: LAB }), ...T('$', 139, 162, 9, { align: 'center' }), S(circle(223, 158, 8), { w: LAB }), ...T('$', 223, 162, 9, { align: 'center' })], 'Same habit: each holds a saved coin');
beat(2.25, 'q1', T('?', 181, 158, 22, { align: 'center', color: RED, w: FIG }), 'Very different results');
beat(4.32, 'name-emma', T('Emma', 100, 66, 13, { align: 'center' }), 'name Emma');
beat(4.62, 'axis', [S(line(80, 335, 332, 335), { w: LAB }), tick(85), ...T('25', 85, 357, 11, { align: 'center' })], 'starts at twenty-five: age axis');
beat(6.06, 'emma-bar', [...T('E', 76, 267, 11, { align: 'right', color: GRAY }), S(box(85, 255, 145, 269), { w: LAB, amp: 0.3 }), ...T('$100/mo', 115, 249, 10, { align: 'center' })], 'saves $100 a month');
beat(8.2, 'emma-stop', [tick(145), ...T('35', 145, 357, 11, { align: 'center' }), S(line(145, 248, 145, 277), { color: RED, w: LAB }), ...T('stop', 151, 251, 10, { color: RED })], 'stops at thirty-five');
beat(9.97, 'leo-wait', [...T('Leo', 262, 66, 13, { align: 'center' }), ...T('L', 76, 305, 11, { align: 'right', color: GRAY }),
  ...[85, 100, 115, 130].map((x) => S(line(x, 300, x + 9, 300), { color: GRAY, w: SMALL, amp: 0.1 }))], 'Leo waits: dashed gap 25–35');
beat(11.15, 'leo-bar', [S(box(145, 293, 325, 307), { w: LAB, amp: 0.35 })], 'Leo starts at 35 and keeps going');
beat(13.79, 'leo-65', [tick(325), ...T('65', 325, 357, 11, { align: 'center' })], 'until sixty-five');
beat(15.07, 'putin', [...T('put in', 20, 401, 11, { color: GRAY }), ...T('$12k', 115, 403, 14, { align: 'center' }), ...T('$36k', 235, 403, 14, { align: 'center' }), ...T('×3', 266, 403, 12, { color: RED })], 'Leo puts in three times more');
beat(17.23, 'q2', [...T('at 65', 20, 448, 11, { color: GRAY }), ...T('(7%/yr)', 20, 466, 9, { color: GRAY }), ...T('?', 339, 292, 18, { align: 'center', color: RED, w: LAB })], 'who ends up with more? (assumption shown)');
beat(19.12, 'result', [...T('$140k', 115, 452, 15, { align: 'center', color: RED }), S(arc(115, 445, 36, 21, -110, 262, 6), { color: RED, w: LAB, amp: 0.5 }), ...T('$122k', 235, 452, 15, { align: 'center' })], 'Emma: $140k vs $122k');
{
  const pts = []; const k = 2.5;
  for (let i = 0; i <= 30; i++) { const u = i / 30; pts.push([145 + 180 * u, 262 - 36 * (Math.exp(k * u) - 1) / (Math.exp(k) - 1)]); }
  const [hd0, hd1] = arrow(pts[28][0], pts[28][1], pts[30][0], pts[30][1], 7);
  beat(20.34, 'grow', [S(pts, { color: RED, w: LAB, amp: 0.3 }), S(hd1, { color: RED, w: LAB, amp: 0.1 }), ...T('grows', 188, 241, 10, { color: RED })], 'more time to grow: Emma\'s curve keeps rising to 65');
}

// ===== Scene B: growth earns growth / snowball (narration 22.96 – 29.3) =====
scene('B', 22.32);
beat(22.35, 'chain', [S(circle(60, 118, 10), { w: LAB }), ...T('$', 60, 123, 10, { align: 'center' }),
  ...arrow(76, 118, 114, 118).map((p) => S(p, { w: LAB, amp: 0.2 })), ...T('+7%/yr', 95, 105, 9, { align: 'center', color: GRAY }),
  S(circle(140, 118, 16), { w: LAB }), ...T('$', 140, 125, 14, { align: 'center' }),
  ...arrow(162, 118, 198, 118).map((p) => S(p, { w: LAB, amp: 0.2 })),
  S(circle(232, 118, 24)), ...T('$', 232, 128, 20, { align: 'center', w: FIG })], 'every year growth earns growth: coin → bigger coin');
beat(24.6, 'slope', [S(line(36, 212, 334, 423), { amp: 0.6 })], 'snowball … downhill: the hill');
beat(25.14, 'ball', [S(circle(76.3, 227.2, 11)), S(arc(76.3, 227.2, 6.5, 6.5, 195, 250), { w: SMALL, amp: 0.05, color: GRAY })], 'the snowball at the top');
drag(25.9, 'ball', 200, 141.4, 'rolling downhill: select the drawn snowball and drag it down the slope, land, release');
beat(27.27, 'big', [S(circle(285, 356.4, 26))], 'the bigger it gets');
{
  const pts = []; for (let i = 0; i <= 24; i++) { const u = i / 24; pts.push([50 + 100 * u, 436 - 92 * (Math.exp(3 * u) - 1) / (Math.exp(3) - 1)]); }
  beat(28.17, 'faster', [S([[45, 335], [45, 440], [160, 440]], { w: LAB, amp: 0.3 }), S(pts, { color: RED, w: LAB, amp: 0.2 }), ...T('faster', 56, 362, 10, { color: RED })], 'the faster it grows');
}

// ===== Scene C: best time is today (narration 30.0 – end) =====
scene('C', 30.08);
beat(30.0, 'timeline', [...arrow(35, 190, 325, 190, 9).map((p) => S(p, { w: LAB, amp: 0.4 })), ...[60, 180, 300].map((x) => S(line(x, 185, x, 195), { w: LAB, amp: 0.1 })), ...T('time', 325, 214, 10, { align: 'right', color: GRAY })], 'best time to start? a time line');
beat(32.14, 'earlier', [S(circle(60, 190, 14), { color: RED, w: LAB }), ...T('earlier', 60, 226, 11, { align: 'center', color: RED })], 'earlier than you think');
beat(33.56, 'you', [...T('you', 110, 298, 10, { align: 'center', color: GRAY }), ...fig(stickman(110, 330, { armTo: { right: [160, 350] } }))], 'second best time: you');
beat(35.38, 'today', [S(box(175, 300, 285, 400), { amp: 0.4 }), S(line(175, 322, 285, 322), { w: LAB }), S(line(200, 292, 200, 306), { w: LAB }), S(line(260, 292, 260, 306), { w: LAB }), ...T('today', 230, 370, 16, { align: 'center', color: RED, w: FIG })], 'is today: calendar page');
beat(36.6, 'sprout', [S([[30, 440], [38, 470], [66, 470], [74, 440], [29, 440]], { w: LAB, amp: 0.3 }), S([[52, 440], [51, 422], [53, 404]], { w: LAB }),
  S([[52, 420], [44, 412], [37, 413], [43, 421], [52, 420]], { w: LAB, amp: 0.2 }), S([[53, 411], [61, 402], [68, 404], [62, 412], [53, 411]], { w: LAB, amp: 0.2 })], 'ending: something small starts growing');
beat(38.2, 'check', [S([[208, 386], [216, 394], [234, 377]], { color: RED, w: FIG, amp: 0.15 })], 'ending: today checked');

// ---------------- captions (actual ElevenLabs word timings) ----------------
const CUES = [
  ['Two friends.', 0.0, 0.906], ['Same habit.', 1.231, 2.078], ['Very different results.', 2.252, 3.622],
  ['Emma starts at twenty-five.', 4.319, 5.677], ['She saves a hundred dollars a month…', 6.06, 7.872],
  ['and stops at thirty-five.', 8.197, 9.532], ['Leo waits.', 9.973, 10.82], ['He starts at thirty-five,', 11.146, 12.446],
  ['and keeps going until sixty-five.', 12.725, 14.629], ['Leo puts in three times more money.', 15.07, 16.904],
  ['So who ends up with more?', 17.229, 18.611], ['Emma.', 19.122, 19.644], ['Her money simply had', 20.341, 21.13],
  ['more time to grow.', 21.374, 22.268], ['Every year, growth earns growth,', 22.964, 24.81],
  ['like a snowball rolling downhill.', 25.136, 26.947], ['The bigger it gets,', 27.272, 28.142],
  ['the faster it grows.', 28.166, 29.303], ['So the best time to start?', 30.0, 31.44],
  ['Earlier than you think.', 32.136, 33.286], ['The second best time…', 33.564, 34.992], ['is today.', 35.376, 36.269],
];
const CAP_CAP = 13, CAP_BASE = 545;
const captions = CUES.map(([t, s, e], i) => {
  const next = CUES[i + 1]?.[1] ?? NARR + 1.2;
  const w = measure(t, CAP_CAP);
  if (w > 320) throw new Error(`caption too wide (${w.toFixed(0)}): ${t}`);
  return { text: t, start: +(s + LEAD - 0.06).toFixed(3), end: +Math.min(next + LEAD - 0.05, e + LEAD + 0.6).toFixed(3), width: w,
    strokes: T(t, 180, CAP_BASE, CAP_CAP, { align: 'center', color: CAP, w: CAPW }) };
});

// ---------------- single-pen scheduler ----------------
const ease = (p) => 0.35 * p + 0.65 * (0.5 - 0.5 * Math.cos(Math.PI * p));
const drags = [];
const ledger = [];
const warnings = [];
const sfx = [];
scenes.forEach((sc, si) => {
  sc.end = scenes[si + 1]?.cut ?? TOTAL;
  let cursor = sc.cut + 0.08;
  let n = 0;
  for (const it of sc.items) {
    const start0 = Math.max(cursor, it.at);
    if (start0 - it.at > 0.3) warnings.push(`${sc.id}/${it.gid}: starts ${(start0 - it.at).toFixed(2)}s after its spoken cue`);
    if (it.type === 'drag') {
      const d = { gid: it.gid, dx: it.dx, dy: it.dy, t0: start0, acq: 0.3, move: 0.9, settle: 0.15, rel: 0.25 };
      d.t1 = d.t0 + d.acq; d.t2 = d.t1 + d.move; d.t3 = d.t2 + d.settle; d.t4 = d.t3 + d.rel;
      drags.push(d); it.sched = d; cursor = d.t4 + 0.05;
      sfx.push({ t: d.t0 + 0.12, id: 'select', gain: 0.5 }, { t: d.t3 + 0.02, id: 'click', gain: 0.45 });
      continue;
    }
    let t = start0, prevWord = null;
    for (const [i, st] of it.strokes.entries()) {
      if (i > 0) t += st.kind === 'glyph' ? (prevWord === st.word ? 0.022 : 0.06) : 0.055;
      if (i > 0 && st.kind === 'glyph' && it.strokes[i - 1].kind !== 'glyph') t += 0.04;
      const L = polyLen(st.pts);
      const speed = st.kind === 'glyph' ? st.cap * 25 : 600;
      const dur = Math.min(0.85, Math.max(st.kind === 'glyph' ? 0.035 : 0.06, L / speed));
      st.start = t; st.end = t + dur; st.gid = it.gid; st.scene = sc.id; st.id = `${sc.id}-${it.gid}-${n++}`;
      t = st.end; prevWord = st.word;
      ledger.push({ scene: sc.id, id: st.id, gid: it.gid, start: +st.start.toFixed(4), end: +st.end.toFixed(4), length: +L.toFixed(1) });
    }
    it.sched = { start: start0, end: t };
    cursor = t + 0.08;
  }
  if (cursor > sc.end) warnings.push(`scene ${sc.id} drawing overruns cut by ${(cursor - sc.end).toFixed(2)}s`);
});
const endOf = (gid) => scenes.flatMap((s) => s.items).find((i) => i.gid === gid && i.type === 'beat').sched.end;
sfx.push({ t: endOf('emma-bar') - 0.25, id: 'coins', gain: 0.32 }, { t: endOf('putin') - 0.3, id: 'coins', gain: 0.38 },
  { t: endOf('result') + 0.02, id: 'confirm', gain: 0.35 }, { t: endOf('check') + 0.02, id: 'confirm', gain: 0.4 });

// ---------------- precompute output geometry ----------------
const prepared = new Map();
function prep(st) {
  if (prepared.has(st)) return prepared.get(st);
  const pts = wobble(st.pts, st.amp, st.kind === 'glyph' ? 0.8 : 2.2).map(([x, y]) => [x * K, y * K]);
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const p = { pts, cum, L: cum[cum.length - 1] };
  prepared.set(st, p); return p;
}
function strokePath(ctx, st, frac, ox = 0, oy = 0) {
  const { pts, cum, L } = prep(st);
  const lim = L * frac;
  ctx.beginPath();
  ctx.moveTo(pts[0][0] + ox, pts[0][1] + oy);
  if (L < 1e-3) { ctx.lineTo(pts[0][0] + ox + 0.5, pts[0][1] + oy + 0.5); }
  for (let i = 1; i < pts.length; i++) {
    if (cum[i] <= lim) { ctx.lineTo(pts[i][0] + ox, pts[i][1] + oy); continue; }
    const u = (lim - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    ctx.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u + ox, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u + oy);
    break;
  }
  ctx.strokeStyle = st.color; ctx.lineWidth = st.w * K; ctx.stroke();
}
const easeIO = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
function dragOffset(gid, t) {
  for (const d of drags) {
    if (d.gid !== gid || t < d.t1) continue;
    const p = Math.min(1, (t - d.t1) / d.move);
    const e = easeIO(p);
    return [d.dx * e, d.dy * e];
  }
  return [0, 0];
}
function bbox(sc, gid) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const it of sc.items) if (it.gid === gid && it.type === 'beat') for (const st of it.strokes) for (const [x, y] of st.pts) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return [x0 - 5, y0 - 5, x1 + 5, y1 + 5];
}
function drawCursor(ctx, x, y) {
  const s = K * 1.0;
  ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 16 * s); ctx.lineTo(4 * s, 12 * s); ctx.lineTo(7 * s, 18 * s); ctx.lineTo(9.5 * s, 17 * s); ctx.lineTo(6.5 * s, 11 * s); ctx.lineTo(11.5 * s, 11 * s); ctx.closePath();
  ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#222'; ctx.lineWidth = 1.2 * K * 0.8; ctx.lineJoin = 'round'; ctx.stroke();
  ctx.restore();
}
function drawDragUI(ctx, sc, t) {
  for (const d of drags) {
    if (t < d.t0 || t > d.t4) continue;
    if (!sc.items.some((i) => i.gid === d.gid)) continue;
    const [bx0, by0, bx1, by1] = bbox(sc, d.gid);
    const [ox, oy] = dragOffset(d.gid, t);
    const X0 = (bx0 + ox) * K, Y0 = (by0 + oy) * K, X1 = (bx1 + ox) * K, Y1 = (by1 + oy) * K;
    const showBox = t >= d.t0 + 0.12 && t <= d.t3 + 0.08;
    if (showBox) {
      ctx.strokeStyle = UI; ctx.lineWidth = 1.1 * K * 0.7; ctx.setLineDash([]);
      ctx.strokeRect(X0, Y0, X1 - X0, Y1 - Y0);
      ctx.fillStyle = '#ffffff';
      for (const [hx, hy] of [[X0, Y0], [X1, Y0], [X0, Y1], [X1, Y1]]) { ctx.fillRect(hx - 6, hy - 6, 12, 12); ctx.strokeRect(hx - 6, hy - 6, 12, 12); }
    }
    // cursor: glide in during acquire, ride with object, leave after release
    let cx = X1 - 2, cy = Y0 + 4;
    if (t < d.t1) { const p = easeIO((t - d.t0) / d.acq); cx += (1 - p) * 70; cy += (1 - p) * 50; }
    if (t > d.t3) { const p = easeIO((t - d.t3) / d.rel); cx += p * 60; cy += p * 40; }
    drawCursor(ctx, cx, cy);
  }
}

function drawFrame(ctx, t) {
  ctx.fillStyle = BG; ctx.fillRect(0, 0, W, H);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const sc = scenes.find((s) => t >= s.cut && t < s.end) || scenes[scenes.length - 1];
  for (const it of sc.items) {
    if (it.type !== 'beat') continue;
    const [ox, oy] = dragOffset(it.gid, t);
    for (const st of it.strokes) {
      if (t < st.start) continue;
      const frac = t >= st.end ? 1 : ease((t - st.start) / (st.end - st.start));
      strokePath(ctx, st, frac, ox * K, oy * K);
    }
  }
  drawDragUI(ctx, sc, t);
  const cap = captions.find((c) => t >= c.start && t < c.end);
  if (cap) for (const st of cap.strokes) strokePath(ctx, st, 1);
}

// ---------------- outputs ----------------
const args = process.argv.slice(2);
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');
fs.writeFileSync(path.join(DIR, 'strokes.json'), JSON.stringify({ strokes: ledger }, null, 1));
const srt = captions.map((c, i) => {
  const f = (x) => { const ms = Math.round(x * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
  return `${i + 1}\n${f(c.start)} --> ${f(c.end)}\n${c.text}\n`;
}).join('\n');
fs.writeFileSync(path.join(DIR, 'captions-en.srt'), srt);
const plan = {
  style: 'B9', ratio: '9:16', output: [W, H], fps: FPS, lead: LEAD, total: TOTAL,
  scenes: scenes.map((s) => ({ id: s.id, cut: +s.cut.toFixed(3), end: +s.end.toFixed(3), items: s.items.map((i) => ({ type: i.type, gid: i.gid, cue: +i.at.toFixed(3), start: +(i.sched.start ?? i.sched.t0).toFixed(3), end: +(i.sched.end ?? i.sched.t4).toFixed(3), note: i.note })) })),
  drags: drags.map((d) => ({ ...d, from_bbox_logical: bbox(scenes.find((s) => s.items.some((i) => i.gid === d.gid)), d.gid) })),
  captions: captions.map(({ strokes, ...c }) => c), sfx, warnings,
};
fs.writeFileSync(path.join(DIR, 'plan.json'), JSON.stringify(plan, null, 1));
console.log(`strokes=${ledger.length} captions=${captions.length} warnings=${warnings.length}`);
warnings.forEach((w) => console.log('WARN', w));

const fi = args.indexOf('--frames');
if (fi >= 0) {
  const dir = path.join(DIR, 'frames'); fs.mkdirSync(dir, { recursive: true });
  for (const t of args[fi + 1].split(',').map(Number)) { drawFrame(ctx, t); fs.writeFileSync(path.join(dir, `f-${t.toFixed(2)}.png`), await canvas.encode('png')); }
} else if (args.includes('--video')) {
  const out = path.join(DIR, 'video_silent.mp4');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const N = Math.round(TOTAL * FPS);
  for (let f = 0; f < N; f++) {
    drawFrame(ctx, f / FPS);
    const buf = ctx.getImageData(0, 0, W, H).data;
    if (!ff.stdin.write(Buffer.from(buf.buffer, buf.byteOffset, buf.byteLength))) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 150 === 0) process.stdout.write(`frame ${f}/${N}\n`);
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  console.log('wrote', out);
}
