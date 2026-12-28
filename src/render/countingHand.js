import { outlineColor, shadeHex } from './shapes.js';

// Palm faces the viewer: index, middle, ring, little finger. The thumb
// stays folded across the palm for 1–4, so it cannot accidentally look
// like another count; five opens it.
export function countingFingers(count) {
  return [
    { x: -24, length: 43 }, { x: -8, length: 53 },
    { x: 8, length: 48 }, { x: 23, length: 35 },
  ].map((finger, index) => ({ ...finger, raised: index < count }));
}

const SKIN = '#d29468';
const LINE = 2.6;

export function drawCountingHand(ctx, count, x, y, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const crease = shadeHex(SKIN, -0.2), shade = shadeHex(SKIN, -0.08);
  const outline = () => { ctx.lineWidth = LINE; ctx.strokeStyle = outlineColor; ctx.stroke(); };
  const fill = (c) => { ctx.fillStyle = c; ctx.fill(); outline(); };
  // A finger: a capsule a little narrower at its tip.
  const finger = (cx, top, bottom, w, color) => {
    const t = w * 0.44, b = w / 2;
    ctx.beginPath();
    ctx.moveTo(cx - b, bottom); ctx.lineTo(cx - t, top + t);
    ctx.arc(cx, top + t, t, Math.PI, 0);
    ctx.lineTo(cx + b, bottom); ctx.closePath();
    fill(color);
  };
  const fingers = countingFingers(count);
  // The wrist and a sleeve cuff.
  ctx.beginPath(); ctx.moveTo(-17, 44); ctx.lineTo(-19, 82); ctx.lineTo(19, 82); ctx.lineTo(17, 44); ctx.closePath(); fill(SKIN);
  ctx.beginPath(); ctx.roundRect(-24, 68, 48, 16, 6); fill('#459e9d');
  ctx.strokeStyle = shadeHex('#459e9d', -0.2); ctx.lineWidth = 1.4;
  for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(dx, 71); ctx.lineTo(dx, 81); ctx.stroke(); }
  // Raised fingers stand behind the palm, with two knuckle creases each.
  for (const f of fingers) {
    if (!f.raised) continue;
    finger(f.x, -f.length, 20, 15, SKIN);
    ctx.strokeStyle = crease; ctx.lineWidth = 1.6;
    for (const k of [0.36, 0.64]) { const cy = -f.length + (f.length + 4) * k; ctx.beginPath(); ctx.moveTo(f.x - 4, cy); ctx.quadraticCurveTo(f.x, cy + 1.6, f.x + 4, cy); ctx.stroke(); }
  }
  // The palm: wider at the knuckles, a rounded heel.
  ctx.beginPath();
  ctx.moveTo(-33, 6); ctx.quadraticCurveTo(-34, -1, -26, -1); ctx.lineTo(26, -1); ctx.quadraticCurveTo(33, -1, 32, 8);
  ctx.bezierCurveTo(32, 34, 28, 54, 12, 58); ctx.lineTo(-12, 58); ctx.bezierCurveTo(-30, 54, -34, 34, -33, 6);
  ctx.closePath(); fill(SKIN);
  // Palm lines.
  ctx.strokeStyle = crease; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-6, 22); ctx.quadraticCurveTo(10, 18, 28, 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, 50); ctx.quadraticCurveTo(-4, 36, 4, 26); ctx.stroke();
  // Folded fingers: curled down over the palm, the tips showing.
  for (const f of fingers) {
    if (f.raised) continue;
    ctx.beginPath(); ctx.roundRect(f.x - 7.2, -4, 14.4, 22, 7); fill(shade);
    ctx.beginPath(); ctx.ellipse(f.x, 12, 4.4, 3.4, 0, 0, Math.PI * 2); ctx.fillStyle = shadeHex(SKIN, 0.08); ctx.fill();
  }
  // The thumb: folded across the palm, or out to the side for five.
  ctx.beginPath();
  if (count === 5) {
    ctx.moveTo(-30, 44); ctx.bezierCurveTo(-46, 36, -56, 18, -56, 6);
    ctx.arc(-49, 6, 7, Math.PI, 0);
    ctx.bezierCurveTo(-42, 16, -32, 24, -26, 26);
  } else {
    ctx.moveTo(-30, 46); ctx.bezierCurveTo(-26, 30, -14, 22, -2, 21);
    ctx.arc(-2, 28.5, 7.5, -Math.PI / 2, Math.PI / 2);
    ctx.bezierCurveTo(-10, 36, -16, 44, -18, 52);
  }
  ctx.closePath(); fill(SKIN);
  ctx.strokeStyle = crease; ctx.lineWidth = 1.5; ctx.beginPath();
  if (count === 5) { ctx.moveTo(-48, 20); ctx.quadraticCurveTo(-44, 22, -41, 19); }
  else { ctx.moveTo(-14, 24); ctx.quadraticCurveTo(-12, 29, -14, 34); }
  ctx.stroke();
  ctx.restore();
}
