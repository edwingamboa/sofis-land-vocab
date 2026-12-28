import { outlineColor, shadeHex } from './shapes.js';

// German counting: the thumb is one, then index, middle, ring and little
// finger (eins = thumb up, zwei = thumb and index …). The palm faces the
// viewer; the fingers that don't count are curled into the palm.
// A fractional count animates the next finger rising: 2.5 is thumb and
// index up, the middle finger half way (lift 0 → 1).
const clamp01 = (v) => Math.max(0, Math.min(1, v));
export function countingFingers(count) {
  return [
    { x: -24, length: 43 }, { x: -8, length: 53 },
    { x: 8, length: 48 }, { x: 23, length: 35 },
  ].map((finger, index) => ({ ...finger, raised: index < count - 1, lift: clamp01(count - 1 - index) }));
}

export const thumbRaised = (count) => count >= 1;
export const thumbLift = (count) => clamp01(count);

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
    if (f.lift <= 0) continue;
    // A rising finger slides up from behind the knuckles.
    const length = 4 + (f.length - 4) * f.lift;
    finger(f.x, -length, 20, 15, SKIN);
    ctx.strokeStyle = crease; ctx.lineWidth = 1.6;
    for (const k of [0.36, 0.64]) { const cy = -length + (length + 4) * k; ctx.beginPath(); ctx.moveTo(f.x - 4, cy); ctx.quadraticCurveTo(f.x, cy + 1.6, f.x + 4, cy); ctx.stroke(); }
  }
  // The thumb stands up and out to the side, behind the palm's edge: it
  // counts first.
  const thumb = thumbLift(count);
  if (thumb > 0) {
    // Rising, it swings out from the palm around its root.
    ctx.save(); ctx.translate(-20, 36); ctx.rotate(0.3 - 0.92 * thumb);
    finger(0, -(30 + 24 * thumb), 4, 19, SKIN);
    ctx.strokeStyle = crease; ctx.lineWidth = 1.6;
    if (thumb > 0.6) { ctx.beginPath(); ctx.moveTo(-5, -36); ctx.quadraticCurveTo(0, -34.2, 5, -36); ctx.stroke(); }
    ctx.restore();
  }
  // The palm: wider at the knuckles, a rounded heel.
  ctx.beginPath();
  ctx.moveTo(-33, 6); ctx.quadraticCurveTo(-34, -1, -26, -1); ctx.lineTo(26, -1); ctx.quadraticCurveTo(33, -1, 32, 8);
  ctx.bezierCurveTo(32, 34, 28, 54, 12, 58); ctx.lineTo(-12, 58); ctx.bezierCurveTo(-30, 54, -34, 34, -33, 6);
  ctx.closePath(); fill(SKIN);
  // Palm lines.
  ctx.strokeStyle = crease; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-6, 22); ctx.quadraticCurveTo(10, 18, 28, 22); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, 50); ctx.quadraticCurveTo(-6, 36, 2, 26); ctx.stroke();
  if (thumb > 0.6) { ctx.beginPath(); ctx.moveTo(-31, 16); ctx.quadraticCurveTo(-24, 30, -24, 46); ctx.stroke(); }
  // Folded fingers: curled down over the palm, the tips showing.
  for (const f of fingers) {
    if (f.lift >= 1) continue;
    // The curled tip leaves the palm as its finger starts to rise.
    ctx.save(); ctx.globalAlpha *= clamp01(1 - f.lift * 2.5);
    ctx.beginPath(); ctx.roundRect(f.x - 7.2, -4, 14.4, 22, 7); fill(shade);
    ctx.beginPath(); ctx.ellipse(f.x, 12, 4.4, 3.4, 0, 0, Math.PI * 2); ctx.fillStyle = shadeHex(SKIN, 0.08); ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}
