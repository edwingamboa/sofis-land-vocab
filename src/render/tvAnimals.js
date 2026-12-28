import { outlineColor, shadeHex } from './shapes.js';

// The animals in profile: the farm, the pond, the sea and the TV shows
// draw them, and drawWord pictures them for the animal words. One shared
// look, like the plushies: chubby rounded shapes, one brown outline, eyes
// with a white glint and a soft blush, the feet on one ground line.
// Drawn around (0, 0) in a box about 130 units wide: four-legged animals
// stand at y ≈ 46, the birds at y ≈ 44, the flamingo at y ≈ 60.
const INK = outlineColor;
const LINE = 2.6;
const BLUSH = 'rgba(240, 128, 128, 0.45)';
const HOOF = '#5a4034';

export function drawTvAnimal(ctx, id, x, y, scale = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  (ANIMALS[id] ?? ANIMALS.kuh)(ctx);
  ctx.restore();
}

// ---- helpers --------------------------------------------------------------
function finish(ctx, fill, stroke = true) {
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.lineWidth = LINE; ctx.strokeStyle = INK; ctx.stroke(); }
}
function ell(ctx, x, y, rx, ry, fill, { rot = 0, stroke = true } = {}) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); finish(ctx, fill, stroke);
}
function path(ctx, d, fill, stroke = true) {
  ctx.beginPath(); d(ctx); ctx.closePath(); finish(ctx, fill, stroke);
}
function line(ctx, pts, color, width) {
  ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)));
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
}
// A thick outlined stroke (legs, necks, tails): ink first, color on top.
function limb(ctx, pts, color, width, curve = false) {
  const draw = (c, w) => {
    ctx.beginPath();
    ctx.moveTo(...pts[0]);
    if (curve && pts.length === 3) ctx.quadraticCurveTo(...pts[1], ...pts[2]);
    else pts.slice(1).forEach((p) => ctx.lineTo(...p));
    ctx.strokeStyle = c; ctx.lineWidth = w; ctx.stroke();
  };
  draw(INK, width + LINE * 2); draw(color, width);
}
function eye(ctx, x, y, r = 3.6) {
  ell(ctx, x, y, r, r * 1.08, INK, { stroke: false });
  ell(ctx, x + r * 0.35, y - r * 0.38, r * 0.36, r * 0.36, '#ffffff', { stroke: false });
}
function blush(ctx, x, y, r = 4.5) { ell(ctx, x, y, r, r * 0.6, BLUSH, { stroke: false }); }
function smile(ctx, x, y, w = 4) {
  ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + w * 0.8, x + w, y);
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
}
// A leg standing on the ground line, with a darker hoof or foot.
function leg(ctx, x, top, bottom, width, color, foot = HOOF) {
  const shape = () => { ctx.beginPath(); ctx.roundRect(x - width / 2, top, width, bottom - top, width / 2.4); };
  shape(); ctx.fillStyle = color; ctx.fill();
  ctx.save(); shape(); ctx.clip();
  ctx.fillStyle = foot; ctx.fillRect(x - width / 2, bottom - width * 0.62, width, width);
  ctx.restore();
  shape(); ctx.lineWidth = LINE; ctx.strokeStyle = INK; ctx.stroke();
}
// Bird feet: a thin leg and three toes.
function birdLeg(ctx, x, top, bottom, color = '#e39a3b') {
  line(ctx, [[x, top], [x, bottom]], INK, 5.4); line(ctx, [[x, top], [x, bottom]], color, 2.6);
  for (const dx of [-5, 0, 5]) { line(ctx, [[x, bottom], [x + dx + 3, bottom + 1.5]], INK, 4.6); line(ctx, [[x, bottom], [x + dx + 3, bottom + 1.5]], color, 2.2); }
}
// Paint clipped to a shape traced by `clip`.
function within(ctx, clip, paint) {
  ctx.save(); ctx.beginPath(); clip(ctx); ctx.clip(); paint(); ctx.restore();
}
const bodyOval = (x, y, rx, ry) => (c) => c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
// A shape filled, its inside painted (patches, belly), then outlined.
function patched(ctx, shape, fill, paint) {
  path(ctx, shape, fill, false);
  within(ctx, shape, paint);
  ctx.beginPath(); shape(ctx); ctx.closePath(); ctx.lineWidth = LINE; ctx.strokeStyle = INK; ctx.stroke();
}

// ---- the animals -----------------------------------------------------------
const ANIMALS = {
  // Der Fisch: a round orange fish with a forked tail, fins and scales.
  fisch(ctx) {
    const body = '#f4a93e', fin = '#e98b2c';
    path(ctx, (c) => { c.moveTo(-32, 0); c.lineTo(-60, -22); c.quadraticCurveTo(-52, 0, -60, 22); }, fin);
    path(ctx, (c) => { c.moveTo(-14, -24); c.quadraticCurveTo(0, -46, 20, -24); }, fin);
    path(ctx, (c) => { c.moveTo(-6, 22); c.quadraticCurveTo(2, 36, 14, 22); }, fin);
    const shape = (c) => { c.moveTo(-38, 0); c.bezierCurveTo(-24, -34, 34, -36, 48, -4); c.bezierCurveTo(46, 14, 30, 30, 4, 30); c.bezierCurveTo(-18, 30, -30, 16, -38, 0); };
    patched(ctx, shape, body, () => {
      ctx.fillStyle = '#fbe2b6'; ctx.beginPath(); ctx.ellipse(10, 26, 36, 12, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(160, 80, 20, 0.45)'; ctx.lineWidth = 1.8;
      for (const [sx, sy] of [[-16, -6], [-6, 4], [-16, 12], [4, -10], [4, 12]]) { ctx.beginPath(); ctx.arc(sx, sy, 6, -Math.PI / 2, Math.PI / 2); ctx.stroke(); }
    });
    ctx.beginPath(); ctx.moveTo(22, -22); ctx.quadraticCurveTo(14, -2, 22, 20); ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.stroke();
    path(ctx, (c) => { c.moveTo(12, 4); c.quadraticCurveTo(2, 12, 4, 18); c.quadraticCurveTo(12, 14, 18, 8); }, fin);
    eye(ctx, 33, -8, 4.2); blush(ctx, 34, 4, 4); smile(ctx, 42, 6, 3);
  },
  // Der Wal: a big blue whale, flukes up, a pale grooved belly and a spout.
  wal(ctx) {
    const body = '#5e9fd0', belly = '#cfe6f2';
    for (const dx of [0, -9, 9]) limb(ctx, [[24, -30], [24 + dx, -44]], '#bfe2f6', 2.4);
    for (const [dx, dy] of [[14, -50], [24, -53], [34, -50]]) ell(ctx, dx, dy, 3.2, 3.2, '#d8eefa');
    const shape = (c) => {
      c.moveTo(-40, 4); c.quadraticCurveTo(-52, -10, -64, -24); c.quadraticCurveTo(-56, -6, -62, 6);
      c.quadraticCurveTo(-50, 2, -42, 12);
      c.bezierCurveTo(-30, 30, 30, 34, 50, 20); c.bezierCurveTo(62, 10, 62, -22, 36, -30); c.bezierCurveTo(6, -38, -24, -20, -40, 4);
    };
    patched(ctx, shape, body, () => {
      ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(16, 30, 46, 16, -0.08, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(70, 120, 160, 0.5)'; ctx.lineWidth = 1.6;
      for (const gy of [20, 25]) { ctx.beginPath(); ctx.moveTo(-6, gy + 2); ctx.quadraticCurveTo(22, gy + 6, 52, gy - 4); ctx.stroke(); }
    });
    path(ctx, (c) => { c.moveTo(6, 14); c.quadraticCurveTo(-2, 26, 8, 30); c.quadraticCurveTo(14, 22, 16, 14); }, shadeHex(body, -0.1));
    eye(ctx, 34, -6, 4); blush(ctx, 36, 5, 4.5); smile(ctx, 48, 6, 4);
  },
  // Die Krabbe: an orange crab with eyes on stalks, raised claws, six legs.
  krabbe(ctx) {
    const shell = '#ee8657', dark = '#d4683c';
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) limb(ctx, [[side * 22, 4 + i * 8], [side * 42, i * 9 - 2], [side * 52, 12 + i * 10]], dark, 3.4);
      limb(ctx, [[side * 22, -6], [side * 36, -22], [side * 40, -30]], dark, 4.4);
      path(ctx, (c) => { c.moveTo(side * 40, -24); c.bezierCurveTo(side * 26, -36, side * 34, -58, side * 46, -56); c.lineTo(side * 44, -44); c.lineTo(side * 54, -48); c.bezierCurveTo(side * 58, -34, side * 52, -24, side * 40, -24); }, shell);
      limb(ctx, [[side * 9, -14], [side * 11, -28]], shell, 3);
      ell(ctx, side * 11, -31, 6, 6, '#ffffff'); eye(ctx, side * 11 + 1, -31, 3);
    }
    path(ctx, bodyOval(0, 6, 32, 22), shell);
    ell(ctx, -10, -4, 6, 3, 'rgba(255,255,255,0.35)', { stroke: false, rot: -0.3 });
    blush(ctx, -15, 10); blush(ctx, 15, 10); smile(ctx, 0, 10, 5);
  },
  // Die Qualle: a lilac jellyfish, a scalloped dome and wavy tentacles.
  qualle(ctx) {
    const dome = '#c7a2df', frill = '#ddc4ec';
    for (let i = -2; i <= 2; i++) {
      const x0 = i * 11;
      limb(ctx, [[x0, 14], [x0 + (i % 2 ? -8 : 8), 34], [x0, 56]], '#b58bd0', 3, true);
    }
    const top = (c) => { c.moveTo(-38, 10); c.bezierCurveTo(-40, -40, 40, -40, 38, 10); };
    const shape = (c) => { top(c); for (let i = 0; i < 6; i++) { const x0 = 38 - i * (76 / 6); c.quadraticCurveTo(x0 - 76 / 12, 20, x0 - 76 / 6, 10); } };
    patched(ctx, shape, dome, () => {
      ctx.fillStyle = frill; ctx.beginPath(); ctx.ellipse(0, 14, 40, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(-16, -16, 9, 5, -0.6, 0, Math.PI * 2); ctx.fill();
    });
    eye(ctx, -11, -4); eye(ctx, 11, -4); blush(ctx, -19, 4); blush(ctx, 19, 4); smile(ctx, 0, 2, 4);
  },
  // Die Ente: a yellow duck, tail up, a flat orange bill and a wing.
  ente(ctx) {
    const body = '#f2c94c', bill = '#ef9a35';
    birdLeg(ctx, -6, 24, 42, bill); birdLeg(ctx, 8, 24, 42, bill);
    path(ctx, (c) => { c.moveTo(-40, -10); c.quadraticCurveTo(-44, -2, -36, 6); c.bezierCurveTo(-30, 30, 28, 32, 34, 8); c.bezierCurveTo(36, -6, 20, -10, 6, -6); c.bezierCurveTo(-14, 0, -26, -4, -40, -10); }, body);
    path(ctx, (c) => { c.moveTo(-22, 2); c.bezierCurveTo(-14, -6, 8, -4, 12, 8); c.bezierCurveTo(4, 18, -14, 16, -22, 2); }, shadeHex(body, -0.1));
    ell(ctx, 18, -22, 17, 16, body);
    path(ctx, (c) => { c.moveTo(30, -22); c.quadraticCurveTo(48, -24, 50, -18); c.quadraticCurveTo(46, -12, 31, -14); }, bill);
    eye(ctx, 22, -26, 3.4); blush(ctx, 22, -16, 4);
  },
  // Die Eule: a round brown owl facing us, ear tufts and big eyes.
  eule(ctx) {
    const body = '#a87952', face = '#f1dcbc', belly = '#d9bb91';
    for (const dx of [-9, 9]) for (const t of [-4, 0, 4]) limb(ctx, [[dx, 38], [dx + t, 44]], '#e39a3b', 1.8);
    const shape = (c) => { c.moveTo(-26, -34); c.lineTo(-30, -52); c.lineTo(-12, -40); c.quadraticCurveTo(0, -44, 12, -40); c.lineTo(30, -52); c.lineTo(26, -34); c.bezierCurveTo(40, -10, 36, 36, 0, 40); c.bezierCurveTo(-36, 36, -40, -10, -26, -34); };
    patched(ctx, shape, body, () => {
      ctx.fillStyle = belly; ctx.beginPath(); ctx.ellipse(0, 20, 18, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(110, 70, 40, 0.6)'; ctx.lineWidth = 1.8;
      for (const [vx, vy] of [[-7, 10], [7, 10], [0, 18], [-7, 26], [7, 26]]) { ctx.beginPath(); ctx.moveTo(vx - 3, vy); ctx.lineTo(vx, vy + 3); ctx.lineTo(vx + 3, vy); ctx.stroke(); }
    });
    for (const side of [-1, 1]) path(ctx, (c) => { c.moveTo(side * 27, -6); c.bezierCurveTo(side * 38, 4, side * 34, 26, side * 22, 30); c.bezierCurveTo(side * 22, 14, side * 21, 2, side * 27, -6); }, shadeHex(body, -0.12));
    for (const side of [-1, 1]) { ell(ctx, side * 11, -20, 11, 11, face); ell(ctx, side * 11, -20, 6.5, 6.5, '#ffffff', { stroke: false }); eye(ctx, side * 11, -20, 4.2); }
    path(ctx, (c) => { c.moveTo(-4, -12); c.lineTo(4, -12); c.lineTo(0, -4); }, '#e9a23f');
  },
  // Der Papagei: a green parrot sitting upright on a branch, a hooked bill
  // and a long blue-and-red tail.
  papagei(ctx) {
    const body = '#4fb06a', wing = '#2f8fca';
    path(ctx, (c) => { c.moveTo(-6, 20); c.lineTo(-22, 58); c.lineTo(-8, 56); c.lineTo(4, 22); }, '#e55a4e');
    path(ctx, (c) => { c.moveTo(-2, 20); c.lineTo(-10, 60); c.lineTo(4, 54); c.lineTo(8, 20); }, wing);
    limb(ctx, [[-44, 30], [44, 30]], '#9a6a43', 6);
    path(ctx, (c) => { c.moveTo(-2, -26); c.bezierCurveTo(-24, -20, -22, 22, -2, 26); c.bezierCurveTo(14, 28, 20, 8, 16, -12); c.bezierCurveTo(14, -24, 8, -28, -2, -26); }, body);
    path(ctx, (c) => { c.moveTo(-14, -8); c.bezierCurveTo(-24, 4, -16, 22, -4, 26); c.bezierCurveTo(-2, 10, -4, -2, -14, -8); }, wing);
    for (const dx of [-4, 8]) for (const t of [-3, 3]) limb(ctx, [[dx, 26], [dx + t, 32]], '#8d8680', 1.8);
    ell(ctx, 4, -32, 15, 14, body);
    path(ctx, (c) => { c.moveTo(14, -38); c.bezierCurveTo(26, -40, 30, -28, 24, -20); c.quadraticCurveTo(22, -26, 16, -24); }, '#f2c94c');
    ell(ctx, 6, -36, 5.6, 5.6, '#ffffff'); eye(ctx, 7, -36, 3.2); blush(ctx, 2, -26, 3.6);
  },
  // Der Flamingo: pink, an S-shaped neck, a bent black-tipped bill, one
  // leg tucked up.
  flamingo(ctx) {
    const body = '#f28fa2', leg2 = '#e77d93';
    limb(ctx, [[-4, 16], [-4, 58]], leg2, 3.2);
    limb(ctx, [[2, 16], [10, 30], [0, 34]], leg2, 3.2);
    limb(ctx, [[-4, 58], [6, 59]], leg2, 3);
    limb(ctx, [[14, 2], [36, -12], [22, -30], [24, -42]], body, 9);
    path(ctx, (c) => { c.moveTo(-36, 0); c.bezierCurveTo(-30, -18, 12, -18, 22, 2); c.bezierCurveTo(22, 18, -8, 22, -24, 14); c.quadraticCurveTo(-36, 10, -36, 0); }, body);
    path(ctx, (c) => { c.moveTo(-22, 0); c.bezierCurveTo(-12, -10, 6, -6, 10, 4); c.bezierCurveTo(0, 14, -16, 12, -22, 0); }, shadeHex(body, -0.1));
    ell(ctx, 26, -46, 11, 10, body);
    path(ctx, (c) => { c.moveTo(34, -50); c.quadraticCurveTo(46, -50, 46, -40); c.quadraticCurveTo(44, -34, 40, -32); c.quadraticCurveTo(40, -40, 33, -42); }, '#fbe9d6');
    path(ctx, (c) => { c.moveTo(45.5, -38); c.quadraticCurveTo(44, -33, 40, -32); c.lineTo(41.5, -37); }, INK, false);
    eye(ctx, 28, -49, 2.8); blush(ctx, 24, -41, 3.4);
  },
  // Die Kuh: black-and-white with a pink muzzle, small horns, an udder and a tufted tail.
  kuh(ctx) {
    const coat = '#fbf6ea', patch = '#3f454d', muzzle = '#f2b3b0';
    limb(ctx, [[-40, -6], [-50, 6], [-50, 22]], coat, 2.6);
    ell(ctx, -50, 24, 3.6, 5, patch);
    for (const x of [-30, 18]) leg(ctx, x, 8, 46, 11, shadeHex(coat, -0.08));
    patched(ctx, bodyOval(-4, 2, 40, 24), coat, () => {
      ctx.fillStyle = patch;
      ctx.beginPath(); ctx.ellipse(-22, -10, 14, 11, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(6, 14, 12, 9, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(18, -18, 8, 7, 0, 0, Math.PI * 2); ctx.fill();
    });
    ell(ctx, 2, 26, 8, 5, muzzle);
    for (const x of [-20, 26]) leg(ctx, x, 12, 46, 11, coat);
    // The head, facing us at the front of the body.
    for (const side of [-1, 1]) path(ctx, (c) => { c.moveTo(36 + side * 10, -32); c.quadraticCurveTo(36 + side * 20, -40, 36 + side * 18, -48); c.quadraticCurveTo(36 + side * 12, -40, 36 + side * 5, -36); }, '#e2c48a');
    for (const side of [-1, 1]) { ell(ctx, 36 + side * 21, -24, 10, 5, coat, { rot: side * 0.3 }); ell(ctx, 36 + side * 21, -24, 5.5, 2.4, muzzle, { stroke: false, rot: side * 0.3 }); }
    const head = (c) => { c.moveTo(22, -26); c.bezierCurveTo(22, -40, 50, -40, 50, -26); c.lineTo(52, -6); c.lineTo(20, -6); };
    patched(ctx, head, coat, () => { ctx.fillStyle = patch; ctx.beginPath(); ctx.ellipse(45, -32, 8, 7, 0.4, 0, Math.PI * 2); ctx.fill(); });
    ell(ctx, 36, -4, 18, 11, muzzle);
    ell(ctx, 30, -4, 2.2, 3, '#a8615e', { stroke: false }); ell(ctx, 42, -4, 2.2, 3, '#a8615e', { stroke: false });
    eye(ctx, 29, -22); eye(ctx, 43, -22);
  },
  // Das Schwein: round and pink, a snout disc, floppy ears and a curly tail.
  schwein(ctx) {
    const skin = '#f2a7ae', snout = '#f7c4c8';
    ctx.beginPath(); ctx.moveTo(-42, 0); ctx.bezierCurveTo(-54, -4, -52, -16, -46, -14); ctx.bezierCurveTo(-40, -12, -46, -4, -50, -8);
    ctx.strokeStyle = INK; ctx.lineWidth = 5.6; ctx.stroke(); ctx.strokeStyle = shadeHex(skin, -0.12); ctx.lineWidth = 2.6; ctx.stroke();
    for (const x of [-28, 16]) leg(ctx, x, 10, 46, 12, shadeHex(skin, -0.1), '#b86f76');
    path(ctx, bodyOval(-4, 4, 40, 27), skin);
    for (const x of [-18, 26]) leg(ctx, x, 16, 46, 12, skin, '#b86f76');
    ell(ctx, 34, -10, 21, 20, skin);
    for (const side of [-1, 1]) path(ctx, (c) => { c.moveTo(34 + side * 6, -28); c.lineTo(34 + side * 22, -36); c.quadraticCurveTo(34 + side * 24, -22, 34 + side * 15, -18); }, shadeHex(skin, -0.06));
    ell(ctx, 36, -2, 11, 8, snout);
    ell(ctx, 32, -2, 2.2, 3.2, '#b86f76', { stroke: false }); ell(ctx, 40, -2, 2.2, 3.2, '#b86f76', { stroke: false });
    eye(ctx, 27, -14); eye(ctx, 43, -14); blush(ctx, 21, -4); blush(ctx, 49, -4);
  },
  // Das Schaf: a fluffy white wool cloud, a dark face with white-ringed
  // eyes, ears out to the sides and thin dark legs.
  schaf(ctx) {
    const wool = '#fbf7ee', face = '#4a403d';
    for (const x of [-26, 16]) leg(ctx, x, 12, 46, 8, face, '#2c2422');
    const cloud = (c) => {
      const n = 12, rx = 40, ry = 24, cx = -4, cy = 2;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2, mid = ((i - 0.5) / n) * Math.PI * 2;
        const px = cx + Math.cos(a) * rx, py = cy + Math.sin(a) * ry;
        if (i === 0) c.moveTo(px, py);
        else c.quadraticCurveTo(cx + Math.cos(mid) * (rx + 9), cy + Math.sin(mid) * (ry + 9), px, py);
      }
    };
    path(ctx, cloud, wool);
    ctx.strokeStyle = 'rgba(160, 140, 120, 0.45)'; ctx.lineWidth = 1.6;
    for (const [wx, wy] of [[-24, -4], [-10, 8], [4, -8], [-20, 14], [12, 10]]) { ctx.beginPath(); ctx.arc(wx, wy, 5, Math.PI * 0.9, Math.PI * 2.1); ctx.stroke(); }
    for (const x of [-16, 26]) leg(ctx, x, 16, 46, 8, face, '#2c2422');
    for (const side of [-1, 1]) { ell(ctx, 36 + side * 19, -14, 10, 5, face, { rot: side * 0.35 }); ell(ctx, 36 + side * 19, -14, 5, 2.2, '#c98f8a', { stroke: false, rot: side * 0.35 }); }
    path(ctx, (c) => { c.moveTo(24, -18); c.bezierCurveTo(22, -34, 50, -34, 48, -18); c.bezierCurveTo(48, 0, 40, 6, 36, 6); c.bezierCurveTo(32, 6, 24, 0, 24, -18); }, face);
    for (const [tx, ty, r] of [[28, -28, 7], [36, -32, 8], [44, -28, 7]]) ell(ctx, tx, ty, r, r * 0.85, wool);
    for (const side of [-1, 1]) { ell(ctx, 36 + side * 6, -14, 4.6, 4.6, '#ffffff', { stroke: false }); eye(ctx, 36 + side * 6, -14, 2.8); }
    ell(ctx, 36, -2, 2.4, 1.6, '#e9a7a0', { stroke: false }); smile(ctx, 36, 0, 3);
    blush(ctx, 28, -6, 3.4); blush(ctx, 44, -6, 3.4);
  },
  // Das Huhn: a white hen with a red comb and wattle, a yellow beak, a
  // perky tail and a wing.
  huhn(ctx) {
    const feathers = '#fbf4e6', red = '#e1554a';
    birdLeg(ctx, -6, 22, 42); birdLeg(ctx, 8, 22, 42);
    path(ctx, (c) => { c.moveTo(-26, 0); c.lineTo(-44, -26); c.quadraticCurveTo(-34, -30, -30, -22); c.quadraticCurveTo(-30, -34, -20, -32); c.lineTo(-14, -6); }, feathers);
    path(ctx, (c) => { c.moveTo(-32, 0); c.bezierCurveTo(-34, 30, 26, 34, 30, 6); c.bezierCurveTo(32, -8, 22, -20, 12, -18); c.bezierCurveTo(-4, -14, -26, -16, -32, 0); }, feathers);
    path(ctx, (c) => { c.moveTo(-18, 4); c.bezierCurveTo(-10, -6, 10, -4, 12, 8); c.bezierCurveTo(4, 18, -12, 16, -18, 4); }, shadeHex(feathers, -0.07));
    ell(ctx, 16, -26, 14, 14, feathers);
    for (const [cx, cy, r] of [[10, -40, 5], [17, -43, 5.5], [24, -40, 5]]) ell(ctx, cx, cy, r, r * 1.1, red);
    path(ctx, (c) => { c.moveTo(28, -28); c.lineTo(40, -24); c.lineTo(28, -20); }, '#f2b33d');
    ell(ctx, 27, -14, 3.6, 5.2, red);
    eye(ctx, 19, -29, 3.2); blush(ctx, 16, -20, 3.6);
  },
  // Das Pferd: a brown horse in profile, long legs, an arched neck with a
  // dark mane, a long face and a flowing tail.
  pferd(ctx) { horse(ctx, { coat: '#b47c4f', mane: '#5b3a2a', hoof: '#3f2c22', muzzle: '#d6a57a' }); },
  // Das Einhorn: the same horse, white, with a golden horn and a pastel mane.
  einhorn(ctx) { horse(ctx, { coat: '#fffaf2', mane: '#c7a2df', mane2: '#f4a9c0', hoof: '#c7a2df', muzzle: '#f8e4e4', horn: '#f2c94c' }); },
  // Die Ziege: a small pale goat facing us, curved horns, a beard, ears out
  // to the sides and a short upright tail.
  ziege(ctx) {
    const coat = '#ece6da', horn = '#a98c66';
    limb(ctx, [[-38, -4], [-46, -16]], coat, 4);
    for (const x of [-26, 14]) leg(ctx, x, 8, 46, 8, shadeHex(coat, -0.1), '#6f5f55');
    path(ctx, bodyOval(-6, 0, 34, 20), coat);
    for (const x of [-16, 22]) leg(ctx, x, 12, 46, 8, coat, '#6f5f55');
    for (const side of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(34 + side * 6, -34); ctx.quadraticCurveTo(34 + side * 14, -52, 34 + side * 24, -46);
      ctx.strokeStyle = INK; ctx.lineWidth = 7.6; ctx.stroke(); ctx.strokeStyle = horn; ctx.lineWidth = 4; ctx.stroke();
      ell(ctx, 34 + side * 20, -26, 11, 4.6, coat, { rot: side * 0.25 }); ell(ctx, 34 + side * 20, -26, 6, 2, '#e7b8b0', { stroke: false, rot: side * 0.25 });
    }
    path(ctx, (c) => { c.moveTo(30, -2); c.lineTo(34, 14); c.lineTo(38, -2); }, '#d8cfc1');
    path(ctx, (c) => { c.moveTo(22, -26); c.bezierCurveTo(22, -42, 46, -42, 46, -26); c.bezierCurveTo(46, -10, 40, 0, 34, 0); c.bezierCurveTo(28, 0, 22, -10, 22, -26); }, coat);
    ell(ctx, 34, -6, 9, 6, '#f2d6d0');
    ell(ctx, 31, -6, 1.6, 2.2, '#a8615e', { stroke: false }); ell(ctx, 37, -6, 1.6, 2.2, '#a8615e', { stroke: false });
    eye(ctx, 28, -24, 3.2); eye(ctx, 40, -24, 3.2); blush(ctx, 25, -14, 3.4); blush(ctx, 43, -14, 3.4);
  },
};

// Das Pferd's and das Einhorn's shared horse: the far legs a shade darker,
// the head in profile with a soft muzzle, the mane in tufts down the neck.
function horse(ctx, { coat, mane, mane2 = mane, hoof, muzzle, horn = null }) {
  // The tail, flowing back.
  path(ctx, (c) => { c.moveTo(-36, -8); c.bezierCurveTo(-58, -6, -60, 22, -50, 36); c.bezierCurveTo(-46, 22, -42, 10, -34, 0); }, mane);
  if (mane2 !== mane) path(ctx, (c) => { c.moveTo(-40, -4); c.bezierCurveTo(-52, 4, -52, 20, -48, 30); c.bezierCurveTo(-45, 18, -41, 8, -36, 2); }, mane2, false);
  for (const x of [-26, 16]) leg(ctx, x, 6, 48, 9, shadeHex(coat, -0.1), hoof);
  path(ctx, bodyOval(-6, 0, 36, 20), coat);
  for (const x of [-16, 26]) leg(ctx, x, 8, 48, 9, coat, hoof);
  // The far ear, behind the head.
  path(ctx, (c) => { c.moveTo(30, -50); c.lineTo(29, -64); c.lineTo(37, -54); }, shadeHex(coat, -0.1));
  // Neck and head as one shape: up from the chest, the long face down to
  // the muzzle, the jaw back to the throat.
  const head = (c) => {
    c.moveTo(10, -14);
    c.bezierCurveTo(12, -34, 22, -50, 34, -56);
    c.bezierCurveTo(42, -58, 48, -52, 54, -42);
    c.bezierCurveTo(58, -36, 62, -30, 62, -24);
    c.bezierCurveTo(62, -18, 56, -16, 50, -18);
    c.bezierCurveTo(44, -20, 40, -24, 36, -26);
    c.bezierCurveTo(32, -20, 30, -6, 30, 6);
  };
  patched(ctx, head, coat, () => {
    ctx.fillStyle = muzzle; ctx.beginPath(); ctx.ellipse(57, -23, 9, 8, -0.5, 0, Math.PI * 2); ctx.fill();
  });
  ell(ctx, 58, -26, 1.6, 2.4, shadeHex(muzzle, -0.4), { stroke: false, rot: -0.5 });
  ctx.beginPath(); ctx.moveTo(52, -18.5); ctx.quadraticCurveTo(55, -17, 58, -18); ctx.strokeStyle = INK; ctx.lineWidth = 1.6; ctx.stroke();
  // The near ear.
  path(ctx, (c) => { c.moveTo(34, -54); c.lineTo(38, -68); c.lineTo(42, -54); }, coat);
  ell(ctx, 38, -58, 1.4, 3.6, shadeHex(coat, -0.12), { stroke: false });
  if (horn) {
    path(ctx, (c) => { c.moveTo(43, -56); c.lineTo(54, -78); c.lineTo(49, -53); }, horn);
    ctx.strokeStyle = shadeHex(horn, -0.25); ctx.lineWidth = 1.4;
    for (const t of [0.3, 0.55, 0.78]) { ctx.beginPath(); ctx.moveTo(43 + 11 * t, -56 - 22 * t); ctx.lineTo(49 + 5 * t, -53 - 25 * t); ctx.stroke(); }
  }
  // The mane: tufts down the back of the neck and a forelock.
  const tufts = (c, offset = 0) => {
    c.moveTo(34, -57);
    c.quadraticCurveTo(22 - offset, -54, 20 - offset, -44); c.quadraticCurveTo(12 - offset, -40, 14 - offset, -30);
    c.quadraticCurveTo(6 - offset, -26, 9 - offset, -14); c.quadraticCurveTo(14, -16, 16, -24);
    c.quadraticCurveTo(18, -36, 26, -46); c.quadraticCurveTo(30, -52, 36, -54);
  };
  path(ctx, tufts, mane);
  if (mane2 !== mane) path(ctx, (c) => { c.moveTo(30, -54); c.quadraticCurveTo(22, -48, 20, -38); c.quadraticCurveTo(16, -30, 14, -20); c.quadraticCurveTo(20, -28, 22, -36); c.quadraticCurveTo(26, -46, 32, -52); }, mane2, false);
  path(ctx, (c) => { c.moveTo(36, -56); c.quadraticCurveTo(44, -56, 46, -48); c.quadraticCurveTo(40, -50, 36, -50); }, mane2);
  eye(ctx, 44, -42, 3.4); blush(ctx, 47, -33, 3.6);
}

// Der Dinosaurier: a friendly green long-neck, spots on its back.
ANIMALS.dinosaurier = (ctx) => {
  const skin = '#8cc07a', dark = '#6aa25d';
  for (const x of [-16, 18]) leg(ctx, x, 8, 46, 11, shadeHex(skin, -0.12), dark);
  const body = (c) => {
    c.moveTo(-26, -40); c.bezierCurveTo(-18, -50, -2, -50, 0, -38);
    c.bezierCurveTo(2, -28, -6, -16, -4, -8);
    c.bezierCurveTo(12, -14, 34, -10, 42, 4);
    c.quadraticCurveTo(54, 4, 64, -8); c.quadraticCurveTo(60, 14, 40, 22);
    c.bezierCurveTo(20, 30, -20, 28, -26, 10);
    c.bezierCurveTo(-30, -2, -22, -16, -22, -26);
    c.bezierCurveTo(-30, -26, -36, -32, -26, -40);
  };
  patched(ctx, body, skin, () => {
    ctx.fillStyle = '#d8ecc4'; ctx.beginPath(); ctx.ellipse(6, 26, 30, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = dark; for (const [sx, sy, r] of [[6, -4, 5], [20, -2, 4.5], [32, 4, 3.5], [-6, 4, 4]]) { ctx.beginPath(); ctx.ellipse(sx, sy, r, r * 0.8, 0, 0, Math.PI * 2); ctx.fill(); }
  });
  for (const x of [-6, 28]) leg(ctx, x, 14, 46, 11, skin, dark);
  eye(ctx, -12, -38, 3.6); blush(ctx, -8, -30, 4); smile(ctx, -20, -30, 4);
  ell(ctx, -26, -38, 1.4, 1.8, INK, { stroke: false });
};
