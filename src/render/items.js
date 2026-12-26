import { drawClothingPattern } from './clothingPatterns.js';
import {
  roundRect,
  strokeShape,
  outlineColor,
  shadeHex,
  glossHighlight,
  hexLuma,
  detailHex,
} from "./shapes.js";

// Draws a single clothing item icon (used for wardrobe option buttons and
// for painting the worn item onto the character) fully procedurally.
export function drawItemIcon(ctx, type, hex, size, patternId = null) {
  ctx.save();
  ctx.clearRect(0, 0, size, size);
  ctx.translate(size / 2, size / 2);
  paintItemIcon(ctx, type, hex, size, patternId);
  ctx.restore();
}

// Same drawing centered on the current origin, without clearing — for
// bubbles and pickers that paint onto a shared canvas.
export function paintItemIcon(ctx, type, hex, size, patternId = null) {
  ctx.save();
  const s = size / 120; // base geometry authored at 120px, scaled to fit

  if (type === "schuh") {
    drawShoe(ctx, s, hex);
  } else if (type === "jacke") {
    drawJacket(ctx, s, hex);
  } else if (type === "shirt") {
    drawShirt(ctx, s, hex);
  } else if (type === "tshirt") {
    drawTShirt(ctx, s, hex);
  } else if (type === "bluse") {
    drawBlouse(ctx, s, hex);
  } else if (type === "pullover") {
    drawSweater(ctx, s, hex);
  } else if (type === "hose") {
    drawPants(ctx, s, hex);
  } else if (type === "shorts") {
    drawShorts(ctx, s, hex);
  } else if (type === "rock") {
    drawSkirt(ctx, s, hex);
  } else if (type === "jogginghose") {
    drawJoggers(ctx, s, hex);
  } else if (type === "jeans") {
    drawJeans(ctx, s, hex);
  } else if (type === "sandalen") {
    drawSandals(ctx, s, hex);
  } else if (type === "stiefel") {
    drawBoots(ctx, s, hex);
  } else if (type === "turner") {
    drawSneakers(ctx, s, hex);
  } else if (type === "hut") {
    drawHat(ctx, s, hex);
  } else if (type === "brille") {
    drawGlasses(ctx, s, hex);
  } else if (type === "kette") {
    drawNecklace(ctx, s, hex);
  } else if (type === "schal") {
    drawScarf(ctx, s, hex);
  } else if (type === "badeanzug") {
    drawSwimsuit(ctx, s, hex);
  } else if (type === "regenjacke") {
    drawRaincoat(ctx, s, hex);
  } else if (type === "mantel") {
    drawCoat(ctx, s, hex);
  } else if (type === "gummistiefel") {
    drawRainBoots(ctx, s, hex);
  } else if (type === "muetze") {
    drawBeanie(ctx, s, hex);
  } else if (type === "sonnenbrille") {
    drawSunglasses(ctx, s, hex);
  } else if (type === "kappe") {
    drawCap(ctx, s, hex);
  } else {
    // fallback
    ctx.fillStyle = hex;
    ctx.beginPath();
    ctx.arc(0, 0, 30 * s, 0, Math.PI * 2);
    ctx.fill();
    strokeShape(ctx, 3);
  }
  drawClothingPattern(ctx, patternId, -18*s, -15*s, 36*s, 42*s, 9*s);
  ctx.restore();
}

// ---- Der Badeanzug ----
// A child's one-piece laid flat: two straps, a scooped neckline, straight
// sides and leg openings — the same flat shape Sofi wears (topdownCharacter).
function drawSwimsuit(ctx, s, hex) {
  ctx.save();
  // three quarters size, to sit beside das T-Shirt at the same visual weight
  ctx.scale(s * 0.75, s * 0.75);
  ctx.fillStyle = hex;
  for (const x of [-24, 15]) { roundRect(ctx, x, -48, 9, 24, 4); ctx.fill(); strokeShape(ctx, 3); }
  ctx.beginPath();
  ctx.moveTo(-30, -28);
  ctx.quadraticCurveTo(0, -4, 30, -28);
  ctx.lineTo(32, 26);
  ctx.quadraticCurveTo(12, 28, 8, 46);
  ctx.lineTo(-8, 46);
  ctx.quadraticCurveTo(-12, 28, -32, 26);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // a slim darker waist seam is what keeps it from reading as a tank top
  ctx.strokeStyle = shadeHex(hex, -0.3); ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-31, 14); ctx.lineTo(31, 14); ctx.stroke();
  ctx.restore();
}

// ---- Shoes ----

// Shoe icons share the trainer's side profile (toe to the left, about
// x -44..44, sole on y 14..30) so the four read as one family and differ
// only by what makes each one itself (docs/ArtStyle.md §4).

// Der Schuh: a low leather lace-up — smooth rounded toe, a lace panel
// tied in a little bow, a stitched seam, and a thin dark sole with a
// separate heel block (no chunky white sole: that's the trainer).
function pathShoeUpper(ctx) {
  ctx.beginPath();
  ctx.moveTo(-40, 18);
  ctx.quadraticCurveTo(-44, 2, -26, -2);
  ctx.quadraticCurveTo(-10, -5, -2, -13);
  ctx.quadraticCurveTo(8, -18, 18, -15);
  ctx.quadraticCurveTo(30, -18, 36, -12);
  ctx.quadraticCurveTo(41, -2, 40, 18);
  ctx.closePath();
}

export function drawShoe(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.35);
  const accent = hexLuma(hex) > 200 ? "#8d7f70" : "#fbf7f0";
  // thin sole along the whole foot, then the heel block under the back
  ctx.fillStyle = "#4a3426";
  roundRect(ctx, -44, 15, 87, 8, 4);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 16, 20, 22, 11, 3);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.fillStyle = hex;
  pathShoeUpper(ctx);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.save();
  pathShoeUpper(ctx);
  ctx.clip();
  // heel counter: the back panel is a separate, darker piece of leather
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(24, -20);
  ctx.quadraticCurveTo(20, 2, 26, 20);
  ctx.lineTo(46, 20);
  ctx.lineTo(46, -20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = outlineColor; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(24, -20); ctx.quadraticCurveTo(20, 2, 26, 20); ctx.stroke();
  // stitched seam just above the sole
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = accent; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-38, 11); ctx.quadraticCurveTo(0, 9, 38, 11); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // collar opening
  ctx.fillStyle = shadeHex(hex, -0.55);
  ctx.beginPath();
  ctx.moveTo(14, -15);
  ctx.quadraticCurveTo(26, -11, 35, -12);
  ctx.quadraticCurveTo(27, -18, 14, -15);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  // lace panel with two crossings and a bow
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(-18, -4);
  ctx.quadraticCurveTo(-6, -8, 2, -15);
  ctx.lineTo(10, -14);
  ctx.quadraticCurveTo(0, -3, -12, 2);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  ctx.strokeStyle = accent; ctx.lineWidth = 2.4; ctx.lineCap = "round";
  for (const t of [0, 1]) {
    const x = -12 + t * 8, y = -3 - t * 6;
    ctx.beginPath(); ctx.moveTo(x - 3, y - 3); ctx.lineTo(x + 4, y + 2); ctx.stroke();
  }
  ctx.beginPath();
  ctx.ellipse(4, -17, 4.5, 2.6, -0.5, 0, Math.PI * 2);
  ctx.ellipse(11, -19, 4.5, 2.6, 0.4, 0, Math.PI * 2);
  ctx.stroke();
  glossHighlight(ctx, -28, 3, 7, 3.2, -0.4);
  ctx.restore();
}

// Draws a thick "ribbon" strap: an outlined stroke rather than a filled
// polygon, so straps read cleanly even at odd crossing angles.
function drawStrap(ctx, x1, y1, x2, y2, width, hex, cx = null, cy = null) {
  ctx.lineCap = "round";
  const trace = () => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    if (cx === null) ctx.lineTo(x2, y2); else ctx.quadraticCurveTo(cx, cy, x2, y2);
  };
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = width + 3;
  trace(); ctx.stroke();
  ctx.strokeStyle = hex;
  ctx.lineWidth = width;
  trace(); ctx.stroke();
}

// Die Sandale: open — a cork footbed on a sole, a wide band over the toes,
// a T-strap up the instep to an ankle strap with a buckle, and a heel
// strap. The background shows between the straps.
export function drawSandals(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // outsole and cork footbed
  ctx.fillStyle = "#4a3426";
  roundRect(ctx, -44, 20, 86, 9, 4.5);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.fillStyle = "#d4a373";
  ctx.beginPath();
  ctx.moveTo(-44, 20);
  ctx.quadraticCurveTo(-45, 12, -36, 12);
  ctx.lineTo(28, 12);
  ctx.quadraticCurveTo(42, 10, 42, 20);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.strokeStyle = "#b07d4f"; ctx.lineWidth = 1.2;
  for (const x of [-30, -16, -2, 12, 26]) { ctx.beginPath(); ctx.moveTo(x, 15); ctx.lineTo(x + 3, 18); ctx.stroke(); }
  // toe band, an arch over the front of the foot
  drawStrap(ctx, -39, 13, -15, 13, 7, hex, -27, -4);
  // T-strap from the toe band up the instep to the ankle strap
  drawStrap(ctx, -22, 4, 8, -14, 5, hex, -8, -2);
  // heel strap straight up from the footbed, then the ankle strap across
  drawStrap(ctx, 31, 12, 31, -14, 6, hex);
  drawStrap(ctx, 6, -15, 31, -15, 6, hex, 18, -20);
  // buckle on the ankle strap
  ctx.fillStyle = "#edbd60";
  roundRect(ctx, 14, -22, 8, 8, 2);
  ctx.fill();
  strokeShape(ctx, 2);
  ctx.strokeStyle = outlineColor; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(18, -20); ctx.lineTo(18, -16); ctx.stroke();
  glossHighlight(ctx, -30, 0, 4, 2, -0.4);
  ctx.restore();
}

// Der Stiefel: a tall boot — shaft rising over the heel (right), foot and
// rounded toe to the left like the other shoes, a turned-down cuff with a
// pull loop, a side seam, and a dark lugged sole with a heel.
function pathBootUpper(ctx) {
  ctx.beginPath();
  ctx.moveTo(-40, 18);
  ctx.quadraticCurveTo(-44, 2, -26, -1);
  ctx.quadraticCurveTo(-8, -3, 2, -12);
  ctx.lineTo(4, -38);
  ctx.lineTo(38, -38);
  ctx.quadraticCurveTo(41, -10, 40, 18);
  ctx.closePath();
}

export function drawBoots(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.35);
  const accent = hexLuma(hex) > 200 ? "#c9d3dd" : "#fbf7f0";
  // lugged sole with a heel step
  ctx.fillStyle = "#2b2b2b";
  ctx.beginPath();
  ctx.moveTo(-44, 15);
  ctx.lineTo(43, 15);
  ctx.lineTo(43, 31);
  ctx.lineTo(16, 31);
  ctx.lineTo(14, 27);
  ctx.lineTo(-36, 27);
  ctx.quadraticCurveTo(-46, 27, -44, 15);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.fillStyle = "#555";
  for (let x = -34; x <= 8; x += 8) ctx.fillRect(x, 23, 4, 4);
  for (const x of [20, 30]) ctx.fillRect(x, 27, 5, 4);
  ctx.fillStyle = hex;
  pathBootUpper(ctx);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.save();
  pathBootUpper(ctx);
  ctx.clip();
  // darker toe cap and a side seam up the shaft
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(-46, 20);
  ctx.lineTo(-46, -6);
  ctx.quadraticCurveTo(-22, -6, -20, 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = outlineColor; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-28, -4); ctx.quadraticCurveTo(-20, 4, -20, 20); ctx.stroke();
  ctx.setLineDash([3, 3]);
  ctx.strokeStyle = accent; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(22, -26); ctx.quadraticCurveTo(18, 0, 26, 12); ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
  // turned-down cuff at the top of the shaft
  ctx.fillStyle = accent;
  roundRect(ctx, 1, -44, 40, 11, 4);
  ctx.fill();
  strokeShape(ctx, 2.5);
  ctx.strokeStyle = shadeHex(accent, -0.2); ctx.lineWidth = 1.4;
  for (let x = 7; x <= 35; x += 6) { ctx.beginPath(); ctx.moveTo(x, -42); ctx.lineTo(x, -35); ctx.stroke(); }
  // pull loop at the back
  ctx.strokeStyle = outlineColor; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.ellipse(36, -48, 4, 5, 0.2, Math.PI * 0.95, Math.PI * 2.05); ctx.stroke();
  glossHighlight(ctx, -28, 4, 6, 3, -0.3);
  glossHighlight(ctx, 12, -18, 3, 9, 0);
  ctx.restore();
}

// Low-top trainer in side profile (toe to the left): thick white midsole
// with a toe bumper and tread, a cream toe cap and side stripe, laces over
// the vamp and a padded collar — what tells it apart from the plain Schuh
// (a rounded dome on a flat sole).
export function drawSneakers(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const light = hexLuma(hex) > 200; // white trainers get a grey accent
  const accent = light ? "#c9d3dd" : "#fbf7f0";
  const dark = detailHex(hex, 0.35);
  // upper: toe (left) up the vamp to the tongue, collar, heel (right)
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.moveTo(-40, 16);
  ctx.quadraticCurveTo(-42, 2, -26, -1);
  ctx.quadraticCurveTo(-12, -4, -4, -16);
  ctx.lineTo(4, -27);
  ctx.quadraticCurveTo(10, -29, 12, -23);
  ctx.lineTo(13, -18);
  ctx.quadraticCurveTo(22, -12, 30, -19);
  ctx.quadraticCurveTo(39, -16, 39, -2);
  ctx.lineTo(39, 16);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // collar opening and padded heel
  ctx.fillStyle = shadeHex(hex, -0.5);
  ctx.beginPath();
  ctx.moveTo(12, -19);
  ctx.quadraticCurveTo(21, -12, 30, -19);
  ctx.quadraticCurveTo(22, -21, 12, -19);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  // side stripe, a soft swoop from the midfoot to the heel
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(-10, 10);
  ctx.quadraticCurveTo(12, -4, 34, -6);
  ctx.lineTo(34, 2);
  ctx.quadraticCurveTo(14, 2, -2, 12);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  // toe cap
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(-40, 16);
  ctx.quadraticCurveTo(-42, 2, -26, -1);
  ctx.quadraticCurveTo(-20, 6, -24, 16);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  // heel tab
  ctx.fillStyle = dark;
  roundRect(ctx, 33, -14, 7, 14, 3);
  ctx.fill();
  strokeShape(ctx, 2);
  // laces: three crossings over the vamp, with eyelets
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  for (const t of [0, 1, 2]) {
    const x = -19 + t * 6, y = -2 - t * 6;
    ctx.beginPath();
    ctx.moveTo(x - 4, y - 3);
    ctx.lineTo(x + 5, y + 3);
    ctx.stroke();
  }
  ctx.fillStyle = outlineColor;
  for (const t of [0, 1, 2]) {
    ctx.beginPath(); ctx.arc(-14 + t * 6, -1 - t * 6, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  // chunky midsole with toe bumper, tread line and outsole
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(-42, 14);
  ctx.lineTo(41, 14);
  ctx.quadraticCurveTo(44, 14, 43, 22);
  ctx.quadraticCurveTo(42, 30, 34, 30);
  ctx.lineTo(-36, 30);
  ctx.quadraticCurveTo(-46, 30, -45, 21);
  ctx.quadraticCurveTo(-45, 14, -42, 14);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // grey outsole band with tread notches, clipped to the sole
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "#d5dce4";
  ctx.fillRect(-48, 23, 96, 10);
  ctx.fillStyle = "#aeb8c3";
  for (let x = -34; x <= 32; x += 7) ctx.fillRect(x, 26.5, 3.2, 4);
  ctx.restore();
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-44, 23);
  ctx.lineTo(43, 23);
  ctx.stroke();
  glossHighlight(ctx, 20, -8, 6, 3, -0.3);
  ctx.restore();
}

// ---- Tops ----

export function drawJacket(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // sleeves
  ctx.fillStyle = hex;
  roundRect(ctx, -46, -24, 20, 46, 10);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 26, -24, 20, 46, 10);
  ctx.fill();
  strokeShape(ctx, 3);
  // body
  roundRect(ctx, -28, -34, 56, 62, 14);
  ctx.fill();
  strokeShape(ctx, 3);
  // zipper
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, -30);
  ctx.lineTo(0, 24);
  ctx.stroke();
  // collar
  ctx.fillStyle = "#fbf7f0";
  ctx.beginPath();
  ctx.moveTo(-10, -34);
  ctx.lineTo(0, -22);
  ctx.lineTo(10, -34);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawShirt(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // sleeves
  ctx.fillStyle = hex;
  roundRect(ctx, -40, -20, 18, 40, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 22, -20, 18, 40, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // body
  roundRect(ctx, -26, -30, 52, 58, 12);
  ctx.fill();
  strokeShape(ctx, 3);
  // collar
  ctx.fillStyle = "#fbf7f0";
  ctx.beginPath();
  ctx.moveTo(-12, -30);
  ctx.lineTo(0, -18);
  ctx.lineTo(12, -30);
  ctx.closePath();
  ctx.fill();
  // buttons
  ctx.fillStyle = "#fbf7f0";
  for (const y of [-10, 0, 10]) {
    ctx.beginPath();
    ctx.arc(0, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawTShirt(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // short capped sleeves (vs. drawShirt's long sleeves) — a t-shirt reads
  // by its short sleeves + round neckline, never a button-up collar
  ctx.fillStyle = hex;
  roundRect(ctx, -38, -22, 16, 26, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 22, -22, 16, 26, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // body
  roundRect(ctx, -26, -30, 52, 58, 12);
  ctx.fill();
  strokeShape(ctx, 3);
  // round neckline
  ctx.fillStyle = "#fbf7f0";
  ctx.beginPath();
  ctx.arc(0, -27, 11, 0.05 * Math.PI, 0.95 * Math.PI);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 1.5);
  ctx.restore();
}

export function drawBlouse(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // flared sleeves
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.moveTo(-38, -22);
  ctx.quadraticCurveTo(-50, -10, -42, 15);
  ctx.lineTo(-24, 12);
  ctx.quadraticCurveTo(-28, -8, -22, -28);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.beginPath();
  ctx.moveTo(38, -22);
  ctx.quadraticCurveTo(50, -10, 42, 15);
  ctx.lineTo(24, 12);
  ctx.quadraticCurveTo(28, -8, 22, -28);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // body
  ctx.beginPath();
  ctx.moveTo(-24, -28);
  ctx.quadraticCurveTo(-28, 10, -20, 30);
  ctx.lineTo(20, 30);
  ctx.quadraticCurveTo(28, 10, 24, -28);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // V-neck
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -22);
  ctx.lineTo(0, -12);
  ctx.lineTo(8, -22);
  ctx.stroke();
  ctx.restore();
}

export function drawSweater(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // thick sleeves
  ctx.fillStyle = hex;
  roundRect(ctx, -44, -22, 22, 48, 12);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 22, -22, 22, 48, 12);
  ctx.fill();
  strokeShape(ctx, 3);
  // body
  roundRect(ctx, -30, -32, 60, 64, 16);
  ctx.fill();
  strokeShape(ctx, 3);
  // ribbed cuffs
  ctx.fillStyle = "rgba(0,0,0,0.2)";
  roundRect(ctx, -44, 18, 22, 8, 4);
  ctx.fill();
  roundRect(ctx, 22, 18, 22, 8, 4);
  ctx.fill();
  // ribbed hem
  roundRect(ctx, -30, 28, 60, 8, 4);
  ctx.fill();
  // crew neck
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, -20, 12, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  ctx.restore();
}

// ---- Bottoms ----

export function drawPants(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // left leg
  ctx.fillStyle = hex;
  roundRect(ctx, -28, -35, 22, 55, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // right leg
  roundRect(ctx, 6, -35, 22, 55, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // waistband
  ctx.fillStyle = "rgba(0,0,0,0.3)";
  roundRect(ctx, -28, -40, 56, 10, 5);
  ctx.fill();
  // leg split
  ctx.strokeStyle = outlineColor;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -35);
  ctx.lineTo(0, 20);
  ctx.stroke();
  ctx.restore();
}

// die Jogginghose: soft legs tapering into ribbed cuffs, an elastic
// waistband with a drawstring, and a stripe down each side.
export function drawJoggers(ctx, s, hex) {
  ctx.save();
  ctx.scale(s * 1.25, s * 1.25);
  ctx.translate(0, 6);
  const dark = detailHex(hex, 0.3);
  const stripe = hexLuma(hex) > 200 ? "#c9d3dd" : "#fbf7f0";
  ctx.fillStyle = hex;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 2, -33); ctx.lineTo(side * 29, -33);
    ctx.quadraticCurveTo(side * 30, 0, side * 24, 22); ctx.lineTo(side * 8, 22);
    ctx.quadraticCurveTo(side * 6, 0, side * 2, -14);
    ctx.closePath(); ctx.fill(); strokeShape(ctx, 3);
    // ribbed cuff
    ctx.fillStyle = dark;
    roundRect(ctx, side > 0 ? 7 : -25, 18, 18, 10, 4); ctx.fill(); strokeShape(ctx, 2.5);
    ctx.strokeStyle = shadeHex(dark, -0.2); ctx.lineWidth = 1.2;
    for (let k = 0; k < 4; k++) { const x = (side > 0 ? 10 : -22) + k * 4; ctx.beginPath(); ctx.moveTo(x, 20); ctx.lineTo(x, 26); ctx.stroke(); }
    // side stripe
    ctx.strokeStyle = stripe; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(side * 27, -28); ctx.quadraticCurveTo(side * 27, 0, side * 22, 17); ctx.stroke();
    ctx.fillStyle = hex;
  }
  // elastic waistband and drawstring
  ctx.fillStyle = dark;
  roundRect(ctx, -30, -42, 60, 11, 5); ctx.fill(); strokeShape(ctx, 3);
  ctx.strokeStyle = stripe; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-4, -35); ctx.quadraticCurveTo(-7, -24, -10, -18); ctx.moveTo(4, -35); ctx.quadraticCurveTo(7, -24, 10, -18); ctx.stroke();
  ctx.restore();
}

// One garment, not two blocks: waistband with a button, a fly down to the
// crotch, curved front pockets, and two short legs with turned-up cuffs.
export function drawShorts(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.3);
  const cuff = detailHex(hex, 0.12);
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.moveTo(-31, -24);
  ctx.lineTo(-38, 22);
  ctx.lineTo(-4, 24);
  ctx.lineTo(0, 0);
  ctx.lineTo(4, 24);
  ctx.lineTo(38, 22);
  ctx.lineTo(31, -24);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // turned-up cuffs
  ctx.fillStyle = cuff;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 37, 13);
    ctx.lineTo(side * 38, 22);
    ctx.lineTo(side * 4, 24);
    ctx.lineTo(side * 5.4, 15);
    ctx.closePath();
    ctx.fill();
    strokeShape(ctx, 2.5);
  }
  // waistband
  ctx.fillStyle = dark;
  roundRect(ctx, -32, -34, 64, 12, 5);
  ctx.fill();
  strokeShape(ctx, 3);
  // fly and button
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, -22);
  ctx.lineTo(0, -4);
  ctx.moveTo(0, -6);
  ctx.quadraticCurveTo(7, -8, 7, -20);
  ctx.stroke();
  ctx.fillStyle = "#fbf3e6";
  ctx.beginPath(); ctx.arc(0, -28, 3, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 1.5);
  // front pockets
  ctx.strokeStyle = dark;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(side * 30, -14);
    ctx.quadraticCurveTo(side * 18, -14, side * 16, -22);
    ctx.stroke();
  }
  glossHighlight(ctx, -20, 2, 4, 9, 0.15);
  ctx.restore();
}

// A-line pleated skirt: alternating light/shaded pleats fan out from the
// waistband to a softly scalloped hem, so it reads as a skirt (wide at the
// bottom, no leg split) rather than a tube.
export function drawSkirt(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const pleats = 6;
  const topL = -24, topR = 24, botL = -42, botR = 42, top = -26, hem = 30;
  const outline = () => {
    ctx.beginPath();
    ctx.moveTo(topL, top);
    ctx.lineTo(botL, hem - 2);
    for (let i = 0; i < pleats; i++) {
      const x0 = botL + (i * (botR - botL)) / pleats, x1 = botL + ((i + 1) * (botR - botL)) / pleats;
      ctx.quadraticCurveTo((x0 + x1) / 2, hem + 6, x1, hem - 2);
    }
    ctx.lineTo(topR, top);
    ctx.closePath();
  };
  outline();
  ctx.fillStyle = hex;
  ctx.fill();
  // shaded pleats: every other panel, clipped to the skirt
  ctx.save();
  outline();
  ctx.clip();
  ctx.fillStyle = detailHex(hex, 0.16);
  for (let i = 1; i < pleats; i += 2) {
    const tx0 = topL + (i * (topR - topL)) / pleats, tx1 = topL + ((i + 1) * (topR - topL)) / pleats;
    const bx0 = botL + (i * (botR - botL)) / pleats, bx1 = botL + ((i + 1) * (botR - botL)) / pleats;
    ctx.beginPath();
    ctx.moveTo(tx0, top); ctx.lineTo(tx1, top); ctx.lineTo(bx1, hem + 8); ctx.lineTo(bx0, hem + 8);
    ctx.closePath();
    ctx.fill();
  }
  ctx.strokeStyle = detailHex(hex, 0.32);
  ctx.lineWidth = 1.5;
  for (let i = 1; i < pleats; i++) {
    ctx.beginPath();
    ctx.moveTo(topL + (i * (topR - topL)) / pleats, top);
    ctx.lineTo(botL + (i * (botR - botL)) / pleats, hem + 8);
    ctx.stroke();
  }
  ctx.restore();
  outline();
  strokeShape(ctx, 3);
  // waistband with a button
  ctx.fillStyle = detailHex(hex, 0.3);
  roundRect(ctx, -26, -36, 52, 12, 5);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.fillStyle = "#fbf3e6";
  ctx.beginPath(); ctx.arc(16, -30, 3, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 1.5);
  glossHighlight(ctx, -20, -8, 4, 10, 0.35);
  ctx.restore();
}

export function drawJeans(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // Base fill uses the requested color (like every other item) — only the
  // topstitching stays a fixed light thread color, since that's what
  // reads as "denim" regardless of wash color.
  ctx.fillStyle = hex;
  // left leg
  roundRect(ctx, -28, -35, 22, 55, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // right leg
  roundRect(ctx, 6, -35, 22, 55, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // waistband
  ctx.fillStyle = "rgba(0,0,0,0.35)";
  roundRect(ctx, -28, -40, 56, 10, 5);
  ctx.fill();
  // pocket topstitch
  ctx.strokeStyle = "rgba(255,255,255,0.6)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(18, -25);
  ctx.quadraticCurveTo(28, -20, 28, -10);
  ctx.lineTo(18, -10);
  ctx.stroke();
  // leg split topstitch
  ctx.beginPath();
  ctx.moveTo(0, -35);
  ctx.lineTo(0, 20);
  ctx.stroke();
  ctx.restore();
}

// ---- Accessories ----

export function drawHat(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // brim
  ctx.fillStyle = hex;
  roundRect(ctx, -40, -10, 80, 12, 6);
  ctx.fill();
  strokeShape(ctx, 3);
  // crown
  roundRect(ctx, -20, -40, 40, 35, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // band
  ctx.fillStyle = "#1a1a1a";
  roundRect(ctx, -20, -18, 40, 8, 4);
  ctx.fill();
  ctx.restore();
}

export function drawGlasses(ctx, s, hex) {
  ctx.save();ctx.scale(s, s);
  ctx.fillStyle = hex;ctx.strokeStyle = hex;ctx.lineWidth = 3.2;
  for (const x of [-20, 20]) {
    roundRect(ctx, x - 17, -16, 34, 32, 11.5);
    ctx.save();ctx.globalAlpha *= 0.22;ctx.fill();ctx.restore();ctx.stroke();
  }
  ctx.beginPath();ctx.moveTo(-3, 0);ctx.quadraticCurveTo(0, -3, 3, 0);ctx.stroke();
  for (const side of [-1, 1]) {
    ctx.beginPath();ctx.moveTo(side * 37, -2);ctx.lineTo(side * 46, -7);ctx.stroke();
  }
  ctx.restore();
}

export function drawNecklace(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // The cord carries the requested vocabulary color; the pendant is gold.
  ctx.strokeStyle = hex;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, -10, 20, 0.2 * Math.PI, 0.8 * Math.PI);
  ctx.stroke();
  // pendant
  ctx.fillStyle = "#e8c766";
  ctx.beginPath();
  ctx.moveTo(0, 12);
  ctx.lineTo(-8, 2);
  ctx.lineTo(8, 2);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  ctx.restore();
}

export function drawScarf(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // main scarf body
  ctx.fillStyle = hex;
  roundRect(ctx, -35, -20, 70, 20, 8);
  ctx.fill();
  strokeShape(ctx, 3);
  // hanging ends
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.quadraticCurveTo(-25, 30, -15, 40);
  ctx.lineTo(-5, 38);
  ctx.quadraticCurveTo(-12, 28, -8, 0);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  ctx.beginPath();
  ctx.moveTo(20, 0);
  ctx.quadraticCurveTo(25, 30, 15, 40);
  ctx.lineTo(5, 38);
  ctx.quadraticCurveTo(12, 28, 8, 0);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 2);
  // fringe
  ctx.strokeStyle = hex;
  ctx.lineWidth = 2;
  for (const x of [-18, -12, -6, 6, 12, 18]) {
    ctx.beginPath();
    ctx.moveTo(x, 35);
    ctx.lineTo(x, 42);
    ctx.stroke();
  }
  ctx.restore();
}
// ---- Seasonal pieces (docs/Mall.md §5) ----
// Each keeps one feature the starter clothes lack: the raincoat's hood and
// snap fasteners, the coat's length and double row of buttons, the rubber
// boots' shine and pull tabs, the beanie's pompom, the cap's visor, the
// sunglasses' dark lenses.

export function drawRaincoat(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.3);
  ctx.fillStyle = hex;
  // hood behind the collar
  ctx.beginPath();
  ctx.ellipse(0, -36, 22, 16, 0, Math.PI, Math.PI * 2);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, -46, -22, 20, 48, 10);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 26, -22, 20, 48, 10);
  ctx.fill();
  strokeShape(ctx, 3);
  // slightly flared body down to the knees
  ctx.beginPath();
  ctx.moveTo(-26, -36);
  ctx.lineTo(26, -36);
  ctx.lineTo(32, 38);
  ctx.quadraticCurveTo(0, 42, -32, 38);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // placket with snap fasteners
  ctx.fillStyle = dark;
  roundRect(ctx, -4, -34, 8, 70, 3);
  ctx.fill();
  ctx.fillStyle = "#fbf7f0";
  for (const y of [-22, -6, 10, 26]) {
    ctx.beginPath(); ctx.arc(0, y, 3, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 1.5);
  }
  // pocket flaps
  ctx.fillStyle = dark;
  roundRect(ctx, -24, 6, 14, 5, 2); ctx.fill();
  roundRect(ctx, 10, 6, 14, 5, 2); ctx.fill();
  glossHighlight(ctx, -16, -20, 4, 12, 0.15);
  glossHighlight(ctx, 36, -10, 3, 9, 0);
  ctx.restore();
}

export function drawCoat(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.3);
  ctx.fillStyle = hex;
  roundRect(ctx, -46, -26, 20, 50, 10);
  ctx.fill();
  strokeShape(ctx, 3);
  roundRect(ctx, 26, -26, 20, 50, 10);
  ctx.fill();
  strokeShape(ctx, 3);
  // long body
  roundRect(ctx, -28, -38, 56, 80, 12);
  ctx.fill();
  strokeShape(ctx, 3);
  // wide lapels
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.moveTo(-16, -38); ctx.lineTo(0, -16); ctx.lineTo(-6, -38);
  ctx.moveTo(16, -38); ctx.lineTo(0, -16); ctx.lineTo(6, -38);
  ctx.fill();
  ctx.strokeStyle = outlineColor; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -16); ctx.lineTo(0, 40); ctx.stroke();
  // double row of buttons and a belt
  ctx.fillStyle = dark;
  roundRect(ctx, -28, 6, 56, 7, 2); ctx.fill(); strokeShape(ctx, 1.5);
  ctx.fillStyle = "#e8c766";
  for (const y of [-8, 22]) for (const x of [-8, 8]) {
    ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 1.5);
  }
  // cuffs
  ctx.fillStyle = dark;
  roundRect(ctx, -46, 16, 20, 7, 3); ctx.fill();
  roundRect(ctx, 26, 16, 20, 7, 3); ctx.fill();
  ctx.restore();
}

function pathRainBoot(ctx) {
  ctx.beginPath();
  ctx.moveTo(-40, 20);
  ctx.quadraticCurveTo(-44, 2, -24, 0);
  ctx.quadraticCurveTo(-6, -2, 2, -10);
  ctx.lineTo(4, -44);
  ctx.lineTo(38, -44);
  ctx.quadraticCurveTo(42, -10, 40, 20);
  ctx.closePath();
}

export function drawRainBoots(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  // light rubber sole with a few ridges
  ctx.fillStyle = "#efe8dc";
  roundRect(ctx, -44, 16, 87, 12, 5);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.strokeStyle = "#b9ac9c"; ctx.lineWidth = 2;
  for (let x = -34; x <= 34; x += 10) { ctx.beginPath(); ctx.moveTo(x, 22); ctx.lineTo(x + 4, 22); ctx.stroke(); }
  ctx.fillStyle = hex;
  pathRainBoot(ctx);
  ctx.fill();
  strokeShape(ctx, 3);
  // rolled rim and a pull tab
  ctx.fillStyle = detailHex(hex, 0.25);
  roundRect(ctx, 1, -50, 40, 9, 4);
  ctx.fill();
  strokeShape(ctx, 2.5);
  roundRect(ctx, 16, -60, 10, 12, 3);
  ctx.fill();
  strokeShape(ctx, 2);
  // the shine is what makes them rubber
  glossHighlight(ctx, -26, 6, 8, 3, -0.3);
  glossHighlight(ctx, 12, -26, 3, 13, 0);
  glossHighlight(ctx, 31, -18, 2, 8, 0);
  ctx.restore();
}

export function drawBeanie(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.3);
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.moveTo(-36, 14);
  ctx.bezierCurveTo(-38, -40, 38, -40, 36, 14);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // knit ribs
  ctx.strokeStyle = dark; ctx.lineWidth = 2;
  for (const x of [-20, -7, 7, 20]) { ctx.beginPath(); ctx.moveTo(x, 10); ctx.quadraticCurveTo(x * 0.8, -12, x * 0.5, -24); ctx.stroke(); }
  // turned-up cuff
  ctx.fillStyle = dark;
  roundRect(ctx, -40, 6, 80, 18, 7);
  ctx.fill();
  strokeShape(ctx, 3);
  ctx.strokeStyle = shadeHex(dark, -0.2); ctx.lineWidth = 1.6;
  for (let x = -32; x <= 32; x += 8) { ctx.beginPath(); ctx.moveTo(x, 10); ctx.lineTo(x, 20); ctx.stroke(); }
  // pompom
  ctx.fillStyle = "#fbf7f0";
  ctx.beginPath(); ctx.arc(0, -34, 12, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 2.5);
  ctx.restore();
}

export function drawSunglasses(ctx, s, hex) {
  ctx.save(); ctx.scale(s, s);
  ctx.strokeStyle = outlineColor; ctx.lineWidth = 3;
  for (const x of [-21, 21]) {
    roundRect(ctx, x - 18, -15, 36, 28, 11);
    ctx.fillStyle = hex; ctx.fill(); ctx.stroke();
    roundRect(ctx, x - 13, -10, 26, 18, 8);
    ctx.fillStyle = "#2f3a48"; ctx.fill();
  }
  glossHighlight(ctx, -27, -4, 5, 2.5, -0.4);
  glossHighlight(ctx, 15, -4, 5, 2.5, -0.4);
  ctx.strokeStyle = hex; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-4, -4); ctx.quadraticCurveTo(0, -8, 4, -4); ctx.stroke();
  for (const side of [-1, 1]) { ctx.beginPath(); ctx.moveTo(side * 39, -6); ctx.lineTo(side * 48, -12); ctx.stroke(); }
  ctx.restore();
}

export function drawCap(ctx, s, hex) {
  ctx.save();
  ctx.scale(s, s);
  const dark = detailHex(hex, 0.3);
  // visor in front
  ctx.fillStyle = dark;
  ctx.beginPath();
  ctx.ellipse(10, 14, 40, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  strokeShape(ctx, 3);
  // crown
  ctx.fillStyle = hex;
  ctx.beginPath();
  ctx.moveTo(-34, 14);
  ctx.bezierCurveTo(-36, -36, 36, -36, 34, 14);
  ctx.closePath();
  ctx.fill();
  strokeShape(ctx, 3);
  // panel seams and the button on top
  ctx.strokeStyle = dark; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(-20, -10, -22, 12); ctx.stroke();
  ctx.fillStyle = dark;
  ctx.beginPath(); ctx.arc(0, -25, 4, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 1.5);
  ctx.restore();
}
