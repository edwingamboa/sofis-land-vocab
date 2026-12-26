// Small canvas drawing helpers shared by the procedural character and
// item renderers. No external images/spritesheets anywhere in the game —
// everything visual is generated through these primitives.

export function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

export function star(ctx, cx, cy, spikes, outerR, innerR) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerR);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.lineTo(cx, cy - outerR);
  ctx.closePath();
}

export function teardrop(ctx, cx, cy, size) {
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.quadraticCurveTo(cx + size, cy + size * 0.4, cx, cy + size);
  ctx.quadraticCurveTo(cx - size, cy + size * 0.4, cx, cy - size);
  ctx.closePath();
}

export const outlineColor = "#3b2a1f";

const FLOOR_GRID = 40;

// The floor tiling grid lines a room's own floor rect is drawn with,
// factored out so any other patch painted in that same room's floor color
// (render/walls.js's doorway/threshold floor-fills) can carry the same
// texture instead of reading as a flat, untextured patch next to a tiled
// floor. `originX`/`originY` is always the *owning* room's own bounds.x0/y0
// — not the rect being painted — so the grid lines line up in phase with
// that room's main floor instead of restarting their own 40px rhythm at the
// patch's corner.
export function drawFloorTexture(ctx, originX, originY, x, y, w, h) {
  if (w <= 0 || h <= 0) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = "rgba(59,42,31,0.08)";
  ctx.lineWidth = 1;
  let gx = originX + FLOOR_GRID;
  while (gx < x) gx += FLOOR_GRID;
  for (; gx < x + w; gx += FLOOR_GRID) {
    ctx.beginPath();
    ctx.moveTo(gx, y);
    ctx.lineTo(gx, y + h);
    ctx.stroke();
  }
  let gy = originY + FLOOR_GRID;
  while (gy < y) gy += FLOOR_GRID;
  for (; gy < y + h; gy += FLOOR_GRID) {
    ctx.beginPath();
    ctx.moveTo(x, gy);
    ctx.lineTo(x + w, gy);
    ctx.stroke();
  }
  ctx.restore();
}

export function strokeShape(ctx, width = 4) {
  ctx.lineWidth = width;
  ctx.strokeStyle = outlineColor;
  ctx.lineJoin = "round";
  ctx.stroke();
}

// Mixes a hex color toward white (amt > 0) or black (amt < 0), amt in
// [-1, 1]. Used to derive shading/highlight tones from an item's base color
// instead of hardcoding a shade per color option.
export function shadeHex(hex, amt) {
  const num = parseInt(hex.slice(1), 16);
  let r = (num >> 16) & 0xff;
  let g = (num >> 8) & 0xff;
  let b = num & 0xff;
  if (amt >= 0) {
    r += (255 - r) * amt;
    g += (255 - g) * amt;
    b += (255 - b) * amt;
  } else {
    r += r * amt;
    g += g * amt;
    b += b * amt;
  }
  return `rgb(${Math.round(r)}, ${Math.round(g)}, ${Math.round(b)})`;
}

// A soft glossy highlight ellipse, the kind of shine chibi-style icons use
// to read as rounded/plastic rather than flat.
export function glossHighlight(ctx, cx, cy, rx, ry, rotation = -0.4) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotation);
  ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// Perceived brightness 0–255 of a "#rrggbb" color.
export function hexLuma(hex) {
  const n = parseInt(hex.slice(1), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255);
}

// Seams, pleats and trims: darker than the fabric, except on very dark
// fabric (black), where a darker line would vanish, so it goes lighter.
export function detailHex(hex, amt = 0.3) {
  return hexLuma(hex) < 70 ? shadeHex(hex, amt + 0.05) : shadeHex(hex, -amt);
}
