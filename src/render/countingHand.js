import { roundRect, strokeShape } from './shapes.js';

// Palm faces the viewer: index, middle, ring, little finger. The thumb
// stays folded for 1–4, so it cannot accidentally look like another count.
export function countingFingers(count) {
  return [
    { x: -25, length: 43 }, { x: -8, length: 53 },
    { x: 9, length: 47 }, { x: 26, length: 34 },
  ].map((finger, index) => ({ ...finger, raised: index < count }));
}
export function drawCountingHand(ctx, count, x, y, scale = 1) {
  ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
  const skin='#c98a5e';
  const box=(x,y,w,h,r)=>{ctx.fillStyle=skin;roundRect(ctx,x,y,w,h,r);ctx.fill();strokeShape(ctx,2.5);};
  // Wrist and raised fingers behind the palm make one readable silhouette.
  box(-18,45,36,35,9);
  for(const finger of countingFingers(count))if(finger.raised)box(finger.x-7,-finger.length,14,finger.length+25,7);
  box(-34,0,68,59,17);
  for(const finger of countingFingers(count))if(!finger.raised)box(finger.x-7,-5,14,23,6);
  // Five is only used for Schmofi's greeting wave, never a 1–4 lesson.
  const thumb=count===5?[[-30,33],[-51,6]]:[[-28,35],[-2,23]];
  ctx.lineCap='round';ctx.strokeStyle='#3b2a1f';ctx.lineWidth=18;
  ctx.beginPath();ctx.moveTo(...thumb[0]);ctx.lineTo(...thumb[1]);ctx.stroke();
  ctx.strokeStyle=skin;ctx.lineWidth=13;ctx.stroke();
  ctx.restore();
}
