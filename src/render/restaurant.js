import { roundRect, strokeShape } from './shapes.js';

// Shared procedural dishes for the storefront, order picker and action bubble.
export function drawRestaurantDish(ctx, id, x, y, size) {
  ctx.save(); ctx.translate(x,y); ctx.scale(size/100,size/100);
  const oval=(x,y,rx,ry,color)=>{ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();strokeShape(ctx,2);};
  const line=(points,color,width=3)=>{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();};
  if(id==='sushi') {
    oval(0,22,43,16,'#287b79');
    for(const dx of [-23,0,23]) {
      ctx.fillStyle='#283e35';roundRect(ctx,dx-10,-9,20,30,5);ctx.fill();strokeShape(ctx,2);
      oval(dx,-8,10,7,'#fff4d8');oval(dx,-8,4,3,'#e87769');
    }
  } else if(id==='gyoza') {
    oval(0,22,44,15,'#287b79');
    for(const dx of [-24,0,24]) {
      ctx.fillStyle='#f5ddb0';ctx.beginPath();ctx.arc(dx,8,15,Math.PI,Math.PI*2);ctx.quadraticCurveTo(dx+11,25,dx-15,8);ctx.fill();strokeShape(ctx,2);
      for(let i=-1;i<=1;i++)line([[dx+i*7,0],[dx+i*6,9]],'#bf8753',2);
    }
  } else {
    oval(0,14,38,25,'#e87769');oval(0,0,40,19,'#fff4d8');oval(0,0,33,13,id==='ramen'?'#bf8753':'#e8cba7');
    if(id==='ramen') {
      for(let i=0;i<4;i++)line([[-23,-5+i*4],[-10,-8+i*4],[4,-3+i*4],[18,-6+i*4]],'#f5d778',3);
      oval(16,-3,9,7,'#fff4d8');oval(16,-3,4,3,'#f5b942');
      line([[-30,-26],[27,5]],'#644331');line([[-23,-30],[32,1]],'#644331');
    } else {
      for(let i=0;i<18;i++) {const dx=(i%6)*9-23,dy=Math.floor(i/6)*7-7;line([[dx,dy],[dx+4,dy-2]],i%4===0?'#3aa855':i%5===0?'#e87769':'#fff4d8',3);}
    }
  }
  ctx.restore();
}
