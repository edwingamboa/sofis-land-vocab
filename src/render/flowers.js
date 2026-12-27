// Die Blumen — the one parameterized flower renderer, shared by Sofis
// Land's flower bed and planting picker (its docs/Garden.md §4) and the
// garden words' pictures (draw.js).
// Flat/chibi, outlined like every other prop (docs/ArtStyle.md).
//
// `x, y` is where the stem meets the soil; everything grows upward from
// it. Stage 0 = seed in the soil, 1 = small plant, 2 = big plant with a
// closed bud in the flower's color, 3 = the flower in bloom.
import { strokeShape, shadeHex } from "./shapes.js";

// The last growth stage: the flower in bloom.
export const BLOOM_STAGE = 3;

const STEM = "#4f9a4a";
const LEAF = "#6fb85d";
const SOIL_DOT = "#5b3b26";

function leaf(ctx, x, y, len, dir) {
  ctx.fillStyle = LEAF;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + dir * len * 0.55, y - len * 0.6, x + dir * len, y - len * 0.25);
  ctx.quadraticCurveTo(x + dir * len * 0.5, y + len * 0.15, x, y);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 1.5);
}

function stem(ctx, x, y, h) {
  ctx.strokeStyle = STEM;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - h);
  ctx.stroke();
}

function rose(ctx, x, y, hex) {
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.arc(x, y, 9, 0, Math.PI * 2);
  ctx.fill();
  strokeShape(ctx, 1.5);
  // The rolled petals: two inner arcs in a darker tone.
  ctx.strokeStyle = shadeHex(hex, -0.3);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(x, y, 5.5, Math.PI * 0.9, Math.PI * 2.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 0.5, y - 0.5, 2.2, 0, Math.PI * 1.6);
  ctx.stroke();
}

function tulip(ctx, x, y, hex) {
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8);
  ctx.lineTo(x - 4, y - 2);
  ctx.lineTo(x, y - 9);
  ctx.lineTo(x + 4, y - 2);
  ctx.lineTo(x + 8, y - 8);
  ctx.quadraticCurveTo(x + 9, y + 7, x, y + 8);
  ctx.quadraticCurveTo(x - 9, y + 7, x - 8, y - 8);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 1.5);
  ctx.strokeStyle = shadeHex(hex, -0.25);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(x, y - 6);
  ctx.lineTo(x, y + 6);
  ctx.stroke();
}

function sunflower(ctx, x, y, hex) {
  ctx.fillStyle = hex;
  for (let i = 0; i < 12; i += 1) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.ellipse(x + Math.cos(a) * 9, y + Math.sin(a) * 9, 5, 2.6, a, 0, Math.PI * 2);
    ctx.fill();
    strokeShape(ctx, 1);
  }
  ctx.fillStyle = "#7a4a2a";
  ctx.beginPath();
  ctx.arc(x, y, 6.5, 0, Math.PI * 2);
  ctx.fill();
  strokeShape(ctx, 1.5);
}

const BLOOMS = { rose, tulpe: tulip, sonnenblume: sunflower };
// Sunflowers grow taller than the rest.
const HEIGHT = { rose: 30, tulpe: 28, sonnenblume: 40 };

export function drawFlower(ctx, x, y, flowerId, hex, stage, scale = 1) {
  ctx.save();
  // Scaled around the stem's foot, so callers keep placing it by the soil.
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  x = 0; y = 0;
  ctx.lineJoin = "round";
  if (stage <= 0) {
    // A seed just planted: a small mound with a seed showing.
    ctx.fillStyle = SOIL_DOT;
    ctx.beginPath();
    ctx.ellipse(x, y - 2, 6, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e7cf9a";
    ctx.beginPath();
    ctx.ellipse(x, y - 3, 2.4, 1.6, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  const full = HEIGHT[flowerId] ?? 30;
  if (stage === 1) {
    stem(ctx, x, y, 8);
    leaf(ctx, x, y - 6, 8, -1);
    leaf(ctx, x, y - 7, 8, 1);
    ctx.restore();
    return;
  }
  const h = stage === 2 ? full * 0.75 : full;
  stem(ctx, x, y, h);
  leaf(ctx, x, y - h * 0.35, 11, -1);
  leaf(ctx, x, y - h * 0.5, 11, 1);
  if (stage === 2) {
    // A closed bud, already showing its color.
    ctx.fillStyle = hex;
    ctx.beginPath();
    ctx.ellipse(x, y - h - 3, 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    strokeShape(ctx, 1.5);
    ctx.fillStyle = LEAF;
    ctx.beginPath();
    ctx.moveTo(x - 5, y - h + 1);
    ctx.lineTo(x, y - h - 4);
    ctx.lineTo(x + 5, y - h + 1);
    ctx.closePath();
    ctx.fill();
    strokeShape(ctx, 1);
  } else {
    (BLOOMS[flowerId] ?? rose)(ctx, x, y - h - 4, hex);
  }
  ctx.restore();
}

// The picker icon: the flower in bloom, centered in a `size` px square
// that it clears first.
export function drawFlowerIcon(ctx, flowerId, hex, size) {
  ctx.clearRect(0, 0, size, size);
  drawFlowerBloom(ctx, flowerId, hex, size);
}

// The flower in bloom in the square (0, 0)–(size, size), not cleared.
export function drawFlowerBloom(ctx, flowerId, hex, size) {
  ctx.save();
  ctx.scale(size / 64, size / 64);
  // Fit each flower's own height (bloom included) to the icon, so the
  // short rose doesn't look smaller than the tall sunflower.
  const fit = 54 / ((HEIGHT[flowerId] ?? 30) + 16);
  drawFlower(ctx, 32, 60, flowerId, hex, BLOOM_STAGE, fit);
  ctx.restore();
}
