// Procedural plush animals for der Kuscheltierladen (docs/Mall.md §3,
// data/plushies.js) — the 6 sitting chibi plushies from the design
// reference (teddy, bunny, panda, fox, dino, penguin), each drawn with its
// main fur color as a parameter so any of vocabulary.js's `colors` works.
// Fixed accent colors (bows, beaks, inner ears, bellies) stay the same
// across fur colors, nudged only where they'd vanish into the fur.
//
// One renderer, three sizes: the picker's option buttons (~70px), the
// shop's own display shelf (~24px) and her bed (~22px) — drawn in a
// normalized 100-unit box and scaled, same idea as topdownCharacter.js's
// portrait scale-up.
import { shadeHex, outlineColor } from "./shapes.js";

const CREAM = "#fbf3e6";
const INNER_PINK = "#f4a9bf";
const BOW_RED = "#e5484d";
const BOW_PINK = "#f48fb1";
const ACCENT_YELLOW = "#f5b942";
const ACCENT_ORANGE = "#e8792f";

function luminance(hex) {
  const n = parseInt(hex.slice(1), 16);
  return (0.299 * ((n >> 16) & 0xff) + 0.587 * ((n >> 8) & 0xff) + 0.114 * (n & 0xff)) / 255;
}

// Two accent colors are "the same" as the fur when they'd read as one
// blob — swap to the alternate instead.
function avoid(accent, fur, alternate) {
  return accent.toLowerCase() === fur.toLowerCase() ? alternate : accent;
}

const LINE = 3; // outline width in the normalized 100-unit box

function ell(ctx, cx, cy, rx, ry, fill, { rot = 0, stroke = true } = {}) {
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.lineWidth = LINE;
    ctx.strokeStyle = outlineColor;
    ctx.stroke();
  }
}

// Sitting body + two legs (with lighter paw pads) + two arms — shared by
// every animal except the penguin, which has flippers/feet instead.
function drawSittingBody(ctx, fur, belly, pads) {
  ell(ctx, 0, 18, 26, 24, fur);
  if (belly) ell(ctx, 0, 22, 15, 15, belly, { stroke: false });
  for (const side of [-1, 1]) {
    ell(ctx, side * 25, 14, 7, 12, fur, { rot: side * -0.5 });
  }
  for (const side of [-1, 1]) {
    ell(ctx, side * 15, 37, 11, 9, fur);
    ell(ctx, side * 15, 39, 6, 5, pads, { stroke: false });
  }
}

function drawFace(ctx, fur, { eyeY = -14, eyeDX = 9, muzzle = null, nose = outlineColor } = {}) {
  if (muzzle) ell(ctx, 0, eyeY + 9, 10, 7.5, muzzle, { stroke: false });
  // Dark fur (schwarz/braun...) would swallow plain dark eyes — give them a
  // light ring so the face still reads at bed size.
  const darkFur = luminance(fur) < 0.3;
  for (const side of [-1, 1]) {
    if (darkFur) ell(ctx, side * eyeDX, eyeY, 4.6, 4.6, CREAM, { stroke: false });
    ell(ctx, side * eyeDX, eyeY, 3, 3.2, outlineColor, { stroke: false });
    ell(ctx, side * eyeDX + 1, eyeY - 1.2, 1, 1, "#ffffff", { stroke: false });
  }
  ell(ctx, 0, eyeY + 6, 2.6, 2, nose, { stroke: false });
  ctx.beginPath();
  ctx.moveTo(-4, eyeY + 9);
  ctx.quadraticCurveTo(-2, eyeY + 12, 0, eyeY + 9);
  ctx.quadraticCurveTo(2, eyeY + 12, 4, eyeY + 9);
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = outlineColor;
  ctx.stroke();
}

function drawBow(ctx, cx, cy, color) {
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + side * 10, cy - 6);
    ctx.lineTo(cx + side * 10, cy + 6);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = outlineColor;
    ctx.lineJoin = "round";
    ctx.stroke();
  }
  ell(ctx, cx, cy, 3, 3, color, { stroke: true });
}

const DRAWERS = {
  teddybaer(ctx, fur) {
    const light = shadeHex(fur, 0.45);
    drawSittingBody(ctx, fur, null, light);
    for (const side of [-1, 1]) {
      ell(ctx, side * 19, -34, 9, 9, fur);
      ell(ctx, side * 19, -34, 4.5, 4.5, light, { stroke: false });
    }
    ell(ctx, 0, -14, 26, 24, fur);
    drawFace(ctx, fur, { muzzle: light });
    drawBow(ctx, 0, 6, avoid(BOW_RED, fur, BOW_PINK));
  },

  hase(ctx, fur) {
    const light = shadeHex(fur, 0.5);
    const inner = avoid(INNER_PINK, fur, shadeHex(fur, -0.25));
    drawSittingBody(ctx, fur, light, inner);
    for (const side of [-1, 1]) {
      ell(ctx, side * 10, -46, 7, 19, fur, { rot: side * 0.12 });
      ell(ctx, side * 10, -45, 3.5, 13, inner, { rot: side * 0.12, stroke: false });
    }
    ell(ctx, 0, -14, 25, 22, fur);
    drawFace(ctx, fur, { nose: INNER_PINK === inner ? "#e2879c" : outlineColor });
    drawBow(ctx, 0, 6, avoid(BOW_PINK, fur, BOW_RED));
  },

  panda(ctx, fur) {
    // The chosen color goes on the patches (ears, eye patches, limbs) —
    // the panda's body stays white, like the reference.
    const body = luminance(fur) > 0.9 ? "#e3ddd2" : "#fbf7f0";
    ell(ctx, 0, 18, 26, 24, body);
    for (const side of [-1, 1]) ell(ctx, side * 25, 14, 7, 12, fur, { rot: side * -0.5 });
    for (const side of [-1, 1]) {
      ell(ctx, side * 15, 37, 11, 9, fur);
      ell(ctx, side * 15, 39, 6, 5, shadeHex(fur, 0.35), { stroke: false });
    }
    for (const side of [-1, 1]) ell(ctx, side * 20, -33, 8.5, 8.5, fur);
    ell(ctx, 0, -14, 26, 23, body);
    for (const side of [-1, 1]) ell(ctx, side * 9, -14, 6.5, 8, fur, { rot: side * -0.5, stroke: false });
    drawFace(ctx, fur);
    // bamboo sprig, held across the front
    ctx.beginPath();
    ctx.moveTo(-14, 26);
    ctx.lineTo(12, 6);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#3aa855";
    ctx.stroke();
    ell(ctx, 10, 3, 6, 2.5, "#5cc275", { rot: -0.9, stroke: false });
    ell(ctx, 3, 14, 6, 2.5, "#5cc275", { rot: 0.5, stroke: false });
  },

  fuchs(ctx, fur) {
    const cream = luminance(fur) > 0.85 ? "#e3ddd2" : CREAM;
    const dark = shadeHex(fur, -0.45);
    // bushy tail, behind the body
    ctx.beginPath();
    ctx.moveTo(18, 34);
    ctx.quadraticCurveTo(52, 30, 44, 0);
    ctx.quadraticCurveTo(36, 18, 14, 22);
    ctx.closePath();
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = LINE;
    ctx.strokeStyle = outlineColor;
    ctx.stroke();
    ell(ctx, 44, 5, 5, 7, cream, { rot: 0.3 });
    drawSittingBody(ctx, fur, cream, dark);
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(side * 8, -32);
      ctx.lineTo(side * 24, -46);
      ctx.lineTo(side * 24, -24);
      ctx.closePath();
      ctx.fillStyle = fur;
      ctx.fill();
      ctx.lineWidth = LINE;
      ctx.strokeStyle = outlineColor;
      ctx.lineJoin = "round";
      ctx.stroke();
    }
    ell(ctx, 0, -14, 26, 22, fur);
    // cream cheeks/muzzle across the lower half of the face
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -14, 26, 22, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 0, -2, 22, 13, cream, { stroke: false });
    ctx.restore();
    ell(ctx, 0, -14, 26, 22, "rgba(0,0,0,0)");
    drawFace(ctx, fur);
  },

  dinosaurier(ctx, fur) {
    const belly = shadeHex(fur, 0.5);
    const spikes = avoid(ACCENT_YELLOW, fur, ACCENT_ORANGE);
    // spikes down the back + tail, behind the body
    for (const [sx, sy] of [[12, -36], [24, -24], [30, -6], [32, 12], [42, 26]]) {
      ell(ctx, sx, sy, 6, 6, spikes);
    }
    ctx.beginPath();
    ctx.moveTo(16, 40);
    ctx.quadraticCurveTo(46, 44, 50, 26);
    ctx.quadraticCurveTo(40, 30, 20, 20);
    ctx.closePath();
    ctx.fillStyle = fur;
    ctx.fill();
    ctx.lineWidth = LINE;
    ctx.strokeStyle = outlineColor;
    ctx.stroke();
    drawSittingBody(ctx, fur, belly, belly);
    // long rounded snout-head
    ell(ctx, 0, -16, 25, 21, fur);
    drawFace(ctx, fur, { muzzle: null });
  },

  pinguin(ctx, fur) {
    const white = luminance(fur) > 0.9 ? "#e3ddd2" : "#fbf7f0";
    const beak = avoid(ACCENT_YELLOW, fur, ACCENT_ORANGE);
    // feet first, poking out under the body
    for (const side of [-1, 1]) ell(ctx, side * 13, 42, 10, 5, beak);
    // one egg-shaped body+head
    ell(ctx, 0, 6, 29, 38, fur);
    for (const side of [-1, 1]) ell(ctx, side * 29, 12, 6, 15, fur, { rot: side * -0.4 });
    ell(ctx, 0, 16, 20, 24, white, { stroke: false });
    // white face mask (two lobes, heart-ish)
    for (const side of [-1, 1]) ell(ctx, side * 8, -12, 11, 11, white, { stroke: false });
    drawFace(ctx, fur, { eyeY: -13, eyeDX: 8, nose: "rgba(0,0,0,0)" });
    ctx.beginPath();
    ctx.moveTo(-5, -6);
    ctx.lineTo(5, -6);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = beak;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = outlineColor;
    ctx.stroke();
  },
};

// (cx, cy) is the plush's own center; `size` its full height in px.
export function drawPlush(ctx, animalId, hex, cx, cy, size) {
  const draw = DRAWERS[animalId];
  if (!draw) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 100, size / 100);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  draw(ctx, hex);
  ctx.restore();
}

// Fills a square option-button canvas, same role as items.js's
// drawItemIcon for the wardrobe.
export function drawPlushIcon(ctx, animalId, hex, size) {
  ctx.clearRect(0, 0, size, size);
  drawPlush(ctx, animalId, hex, size / 2, size / 2 + size * 0.02, size * 0.86);
}
