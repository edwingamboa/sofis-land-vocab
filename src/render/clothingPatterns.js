// Shared procedural fabric detail for shop icons and the worn torso.
export function drawClothingPattern(ctx, patternId, x, y, w, h, unit = 5) {
  if (!patternId) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip();
  if (['stern', 'herz', 'blume'].includes(patternId)) {
    const cx = x+w/2, cy = y+h/2, r = Math.min(w*.34,h*.43);
    ctx.translate(cx,cy); ctx.fillStyle = '#fff1b8'; ctx.strokeStyle = '#503729'; ctx.lineWidth = Math.max(.55,r*.12);
    if (patternId === 'stern') {
      ctx.beginPath();
      for(let i=0;i<10;i++) { const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.45:r; const xx=Math.cos(a)*rr, yy=Math.sin(a)*rr; if(i===0)ctx.moveTo(xx,yy);else ctx.lineTo(xx,yy); }
      ctx.closePath();ctx.fill();ctx.stroke();
    } else if (patternId === 'herz') {
      ctx.fillStyle='#f6a8b8';ctx.beginPath();ctx.moveTo(0,r*.9);
      ctx.bezierCurveTo(-r*1.7,-r*.1,-r*.8,-r*1.4,0,-r*.5);
      ctx.bezierCurveTo(r*.8,-r*1.4,r*1.7,-r*.1,0,r*.9);ctx.closePath();ctx.fill();ctx.stroke();
    } else {
      ctx.fillStyle='#fff1d3';
      for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*2/5;ctx.beginPath();ctx.arc(Math.cos(a)*r*.58,Math.sin(a)*r*.58,r*.42,0,Math.PI*2);ctx.fill();ctx.stroke();}
      ctx.fillStyle='#f5b942';ctx.beginPath();ctx.arc(0,0,r*.32,0,Math.PI*2);ctx.fill();ctx.stroke();
    }
    ctx.restore(); return;
  }
  ctx.strokeStyle = '#fbf7f0'; ctx.fillStyle = '#fbf7f0'; ctx.lineWidth = unit * .3;
  for(let yy=y+unit/2; yy<y+h; yy+=unit) {
    if(patternId === 'gepunktet') for(let xx=x+unit/2;xx<x+w;xx+=unit) { ctx.beginPath();ctx.arc(xx,yy,unit*.18,0,Math.PI*2);ctx.fill(); }
    else { ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.stroke(); }
  }
  if(patternId === 'kariert') for(let xx=x+unit/2;xx<x+w;xx+=unit) {ctx.beginPath();ctx.moveTo(xx,y);ctx.lineTo(xx,y+h);ctx.stroke();}
  ctx.restore();
}
