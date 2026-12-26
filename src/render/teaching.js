// The teaching objects of Sofis Land's TV shows (Schmofi): a colored
// pencil, the four fruits and the basic shapes. Drawn around (x, y) in a
// ~100-unit box at scale 1.
import { roundRect, strokeShape } from './shapes.js';

const box = (ctx, x, y, w, h, color, r = 12) => {
  ctx.fillStyle = color; roundRect(ctx, x, y, w, h, r); ctx.fill(); strokeShape(ctx, 3);
};
const oval = (ctx, x, y, rx, ry, color) => {
  ctx.fillStyle = color; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); strokeShape(ctx, 3);
};

export function drawPencil(ctx, color, x, y, scale = 1, tilt = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(tilt); ctx.scale(scale, scale);
  box(ctx, -10, -68, 20, 116, color, 4);
  ctx.fillStyle = '#e3bd8b'; ctx.beginPath(); ctx.moveTo(-10, 48); ctx.lineTo(0, 72); ctx.lineTo(10, 48); ctx.closePath(); ctx.fill(); strokeShape(ctx, 2);
  ctx.fillStyle = color; ctx.beginPath(); ctx.moveTo(-4, 62); ctx.lineTo(0, 72); ctx.lineTo(4, 62); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export const TEACHING_FRUITS = ['apfel', 'banane', 'erdbeere', 'orange'];
export function drawFruit(ctx, id, x = 0, y = 0, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (id === 'apfel') {
    ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(0, -32);
    ctx.bezierCurveTo(-62, -66, -65, 39, -17, 48); ctx.quadraticCurveTo(0, 42, 17, 48);
    ctx.bezierCurveTo(65, 39, 62, -66, 0, -32); ctx.fill(); strokeShape(ctx, 3);
    ctx.strokeStyle = '#79503b'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, -33); ctx.lineTo(3, -58); ctx.stroke();
    oval(ctx, 19, -48, 17, 8, '#479263');
  } else if (id === 'banane') {
    ctx.fillStyle = '#f5c750'; ctx.beginPath(); ctx.moveTo(-45, -34);
    ctx.bezierCurveTo(-19, 23, 24, 17, 43, -39); ctx.lineTo(49, -28);
    ctx.bezierCurveTo(41, 53, -32, 70, -49, -17); ctx.closePath(); ctx.fill(); strokeShape(ctx, 3);
    ctx.strokeStyle = '#b68a38'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-37, -16); ctx.quadraticCurveTo(2, 52, 37, -16); ctx.stroke();
  } else if (id === 'erdbeere') {
    ctx.fillStyle = '#e5484d'; ctx.beginPath(); ctx.moveTo(-42, -20);
    ctx.bezierCurveTo(-54, 4, -17, 48, 0, 54); ctx.bezierCurveTo(17, 48, 54, 4, 42, -20);
    ctx.quadraticCurveTo(0, -54, -42, -20); ctx.fill(); strokeShape(ctx, 3);
    for (const [px, py] of [[-21, -6], [0, -13], [21, -6], [-13, 15], [13, 15], [0, 35]]) oval(ctx, px, py, 2, 4, '#ffe7a5');
    for (const px of [-20, 0, 20]) oval(ctx, px, -32, 18, 7, '#479263');
  } else {
    oval(ctx, 0, 4, 46, 46, '#e99735');
    for (const [px, py] of [[-23, -12], [12, -14], [-9, 17], [24, 20]]) oval(ctx, px, py, 2, 2, '#cb762c');
    oval(ctx, 18, -42, 19, 8, '#479263');
  }
  ctx.restore();
}

export const TEACHING_SHAPES = ['kreis', 'quadrat', 'dreieck', 'stern'];
export function drawShape(ctx, id, x = 0, y = 0, scale = 1, color = '#459e9d') {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.fillStyle = color; ctx.beginPath();
  if (id === 'kreis') ctx.arc(0, 0, 48, 0, Math.PI * 2);
  else if (id === 'quadrat') ctx.rect(-45, -45, 90, 90);
  else if (id === 'dreieck') { ctx.moveTo(0, -50); ctx.lineTo(52, 45); ctx.lineTo(-52, 45); ctx.closePath(); }
  else {
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 23 : 49;
      if (!i) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
  }
  ctx.fill(); strokeShape(ctx, 3); ctx.restore();
}
