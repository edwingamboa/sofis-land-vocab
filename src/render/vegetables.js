// Das Gemüse — vegetable plants for Sofis Land's vegetable bed (its
// docs/Garden.md §5) and the harvested vegetables for its picker and the
// garden words' pictures (draw.js). Flat/chibi, outlined.
// The seed and sprout stages are the flowers' own (render/flowers.js), so
// both beds start out looking the same.
import { strokeShape } from "./shapes.js";
import { drawFlower } from "./flowers.js";

const LEAF = "#6fb85d";
const LEAF_DARK = "#4f9a4a";
const CARROT = "#e8792f";
const TOMATO_RED = "#e5484d";
const TOMATO_GREEN = "#9bcf6b";
const POTATO = "#c99a5b";
const LETTUCE = "#a9d97a";

function blob(ctx, x, y, rx, ry, fill, angle = 0, line = 1.5) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
  ctx.fill();
  strokeShape(ctx, line);
}

function frond(ctx, x, y, len, angle) {
  ctx.strokeStyle = LEAF_DARK;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  const ex = x + Math.sin(angle) * len, ey = y - Math.cos(angle) * len;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(ex, ey);
  ctx.stroke();
  for (let t = 0.35; t < 1; t += 0.22) {
    blob(ctx, x + (ex - x) * t, y + (ey - y) * t, 3.2, 1.8, LEAF, angle + Math.PI / 2, 0.8);
  }
}

function carrot(ctx, stage) {
  const len = stage === 2 ? 18 : 24;
  for (const a of [-0.5, -0.15, 0.2, 0.55]) frond(ctx, 0, -2, len, a);
  if (stage >= 3) {
    // The orange top of the carrot, showing above the soil.
    ctx.fillStyle = CARROT;
    ctx.beginPath();
    ctx.moveTo(-6, -3); ctx.lineTo(6, -3); ctx.lineTo(0, 5); ctx.closePath();
    ctx.fill();
    strokeShape(ctx, 1.5);
  }
}

function tomato(ctx, stage) {
  const h = stage === 2 ? 26 : 32;
  // A stake, then the plant tied to it.
  ctx.fillStyle = "#b98a5e";
  ctx.fillRect(3, -h - 4, 3, h + 4);
  ctx.strokeStyle = LEAF_DARK;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke();
  for (const [lx, ly, a] of [[-7, -h * 0.35, -0.6], [7, -h * 0.55, 0.6], [-7, -h * 0.8, -0.5]]) blob(ctx, lx, ly, 6, 3.4, LEAF, a, 1.2);
  const fruit = stage >= 3 ? TOMATO_RED : TOMATO_GREEN;
  for (const [fx, fy] of [[-8, -h * 0.5], [8, -h * 0.75], [-4, -h - 1]]) blob(ctx, fx, fy, 4.5, 4.5, fruit);
}

function potato(ctx, stage) {
  const r = stage === 2 ? 6 : 7.5;
  for (const [lx, ly] of [[-9, -6], [9, -6], [0, -13], [-5, -19], [6, -19]]) blob(ctx, lx, ly, r, r * 0.8, LEAF, 0, 1.2);
  if (stage >= 3) {
    // Small white flowers on top, and potatoes peeking out of the soil.
    for (const [fx, fy] of [[-4, -24], [5, -23]]) blob(ctx, fx, fy, 2.6, 2.6, "#fbf7f0", 0, 1);
    for (const [px, py] of [[-8, 2], [7, 3]]) blob(ctx, px, py, 4.5, 3.4, POTATO, 0.3);
  }
}

function lettuce(ctx, stage) {
  const s = stage === 2 ? 0.75 : 1;
  for (const [lx, ly, a] of [[-9, -6, -0.6], [9, -6, 0.6], [-5, -11, -0.3], [5, -11, 0.3]]) {
    blob(ctx, lx * s, ly * s, 8 * s, 5.5 * s, LEAF, a, 1.2);
  }
  blob(ctx, 0, -9 * s, 8 * s, 7 * s, LETTUCE, 0, 1.5);
}

const PLANTS = { karotte: carrot, tomate: tomato, kartoffel: potato, salat: lettuce };

// `x, y` is where the plant meets the soil. Stage 0 = seed, 1 = sprout,
// 2 = growing plant, 3 = ripe.
export function drawVegetablePlant(ctx, x, y, vegetableId, stage, scale = 1) {
  if (stage <= 1) {
    drawFlower(ctx, x, y, "rose", "#000000", stage, scale);
    return;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  (PLANTS[vegetableId] ?? lettuce)(ctx, stage);
  ctx.restore();
}

// The harvested vegetable itself, for the picker: centered in `size` px.
export function drawVegetableIcon(ctx, vegetableId, size) {
  ctx.clearRect(0, 0, size, size);
  drawVegetable(ctx, vegetableId, size / 2, size / 2 + size / 32, size);
}

// The harvested vegetable centered on `x, y`, about `size` px across —
// also Sofis Land's menu/bubble pictogram.
export function drawVegetable(ctx, vegetableId, x, y, size) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 64, size / 64);
  ctx.lineJoin = "round";
  if (vegetableId === "karotte") {
    ctx.save(); ctx.rotate(0.5);
    ctx.fillStyle = CARROT;
    ctx.beginPath(); ctx.moveTo(-8, -14); ctx.quadraticCurveTo(0, -18, 8, -14); ctx.lineTo(1, 22); ctx.lineTo(-1, 22); ctx.closePath();
    ctx.fill(); strokeShape(ctx, 2);
    ctx.strokeStyle = "#b85a1e"; ctx.lineWidth = 1.5;
    for (const y of [-5, 3, 11]) { ctx.beginPath(); ctx.moveTo(-4, y); ctx.lineTo(1, y + 1); ctx.stroke(); }
    for (const a of [-0.5, 0, 0.5]) frond(ctx, 0, -15, 13, a);
    ctx.restore();
  } else if (vegetableId === "tomate") {
    blob(ctx, 0, 4, 18, 15, TOMATO_RED, 0, 2);
    blob(ctx, -6, -1, 4, 2.5, "#f08a8d", -0.5, 0);
    ctx.fillStyle = LEAF_DARK;
    ctx.beginPath();
    for (let i = 0; i < 5; i += 1) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * 8, -11 + Math.sin(a) * 4);
      ctx.lineTo(Math.cos(a + 0.6) * 3, -11 + Math.sin(a + 0.6) * 1.5);
    }
    ctx.closePath(); ctx.fill(); strokeShape(ctx, 1.2);
  } else if (vegetableId === "kartoffel") {
    blob(ctx, 0, 2, 20, 14, POTATO, 0.2, 2);
    ctx.fillStyle = "#8d6e43";
    for (const [dx, dy] of [[-8, -2], [4, -5], [9, 5], [-3, 7]]) { ctx.beginPath(); ctx.arc(dx, dy, 1.6, 0, Math.PI * 2); ctx.fill(); }
  } else {
    for (const [lx, ly, a] of [[-12, 4, -0.7], [12, 4, 0.7], [-8, -6, -0.4], [8, -6, 0.4], [0, 10, 0]]) blob(ctx, lx, ly, 13, 9, LEAF, a, 1.5);
    blob(ctx, 0, -1, 12, 10, LETTUCE, 0, 2);
  }
  ctx.restore();
}
