// Object illustrations of the Sofis Land universe: food, drinks, fruit
// and flavors, toys, pets and plants. Authored in a centered 120-unit
// square (draw them with drawWord, or scale yourself: 1 unit = size/120).
// Rules: Sofis Land docs/ArtStyle.md §9 — the object itself, never a
// near match; containers stay subordinate to the food.
import { roundRect, outlineColor } from './shapes.js';
import { drawTvAnimal } from './tvAnimals.js';

export const C = {
  line: outlineColor, cream: '#fbf3e6', paper: '#fffaf0', teal: '#459e9d',
  blue: '#76b9d8', sky: '#b6e2f1', green: '#6d9850', leaf: '#479263',
  red: '#e65e50', pink: '#eea4b7', gold: '#efb94f', crust: '#bc783e',
  bread: '#f4cf8b', brown: '#94613d', chocolate: '#70412f', lilac: '#b8a2d6',
};

export function finish(ctx, fill, width = 2.5) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (width) { ctx.strokeStyle = C.line; ctx.lineWidth = width; ctx.stroke(); }
}
export function ellipse(ctx, x, y, rx, ry, fill, width = 2.5, rotation = 0) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  finish(ctx, fill, width);
}
export function rect(ctx, x, y, w, h, fill, r = 4, width = 2.5) {
  roundRect(ctx, x, y, w, h, r); finish(ctx, fill, width);
}
export function polygon(ctx, points, fill, width = 2.5) {
  ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath(); finish(ctx, fill, width);
}
export function line(ctx, points, color = C.line, width = 2) {
  ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
}
export function curve(ctx, start, control, end, color = C.line, width = 2) {
  ctx.beginPath(); ctx.moveTo(...start); ctx.quadraticCurveTo(...control, ...end);
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
}
export function at(ctx, x, y, scale, draw) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); draw(ctx); ctx.restore();
}
export function shadow(ctx, x = 0, y = 42, rx = 43) {
  ellipse(ctx, x, y, rx, 5, '#e8d9c0', 0);
}
export function leaf(ctx, x, y, size = 14, rotation = 0, color = C.leaf) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rotation);
  ctx.beginPath(); ctx.moveTo(-size, 0);
  ctx.quadraticCurveTo(0, -size, size, 0);
  ctx.quadraticCurveTo(0, size, -size, 0);
  finish(ctx, color, 1.7); line(ctx, [[-size + 3, 0], [size - 3, 0]], '#306e49', 1.4);
  ctx.restore();
}
export function flower(ctx, x, y, size = 10, color = C.gold) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5;
    ellipse(ctx, x + Math.cos(a) * size * .65, y + Math.sin(a) * size * .65,
      size * .48, size * .48, color, 1.4);
  }
  ellipse(ctx, x, y, size * .3, size * .3, C.gold, 1.2);
}
export function face(ctx, x, y, size = 1) {
  ellipse(ctx, x - 7 * size, y, 1.7 * size, 2.3 * size, C.line, 0);
  ellipse(ctx, x + 7 * size, y, 1.7 * size, 2.3 * size, C.line, 0);
  curve(ctx, [x - 4 * size, y + 7 * size], [x, y + 12 * size], [x + 4 * size, y + 7 * size], C.line, 1.5);
}

// Ingredients have the same silhouette on product labels and beside them.
export function strawberry(ctx) {
  ctx.beginPath(); ctx.moveTo(-23, -14);
  ctx.bezierCurveTo(-35, 4, -12, 35, 0, 40);
  ctx.bezierCurveTo(12, 35, 35, 4, 23, -14);
  ctx.quadraticCurveTo(0, -25, -23, -14); finish(ctx, C.red);
  polygon(ctx, [[-24,-18],[-8,-21],[-6,-32],[3,-24],[17,-30],[13,-20],[27,-16],[5,-12]], C.leaf, 1.7);
  for (const [x,y] of [[-13,-3],[3,-5],[15,4],[-8,12],[5,17],[0,29]])
    ellipse(ctx, x, y, 1.8, 3, C.bread, 0, -.2);
}
export function mint(ctx) {
  line(ctx, [[0,36],[0,-18]], '#306e49', 3);
  // Serrated edges distinguish mint from the generic leafy plant.
  for (const side of [-1,1]) {
    ctx.save(); ctx.scale(side,1);
    polygon(ctx, [[0,8],[5,-8],[13,-23],[18,-19],[24,-23],[25,-14],[33,-12],[29,-5],[34,1],[25,5],[25,12],[14,13],[7,10]], C.leaf, 1.8);
    line(ctx, [[1,9],[24,-12]], '#306e49', 1.8);
    ctx.restore();
  }
  leaf(ctx, -9,23,10,-.5); leaf(ctx,9,23,10,.5);
}
export function citrus(ctx, lemon = false) {
  ellipse(ctx,-10,-2,27,lemon?32:27,lemon?C.gold:'#ec9645');
  leaf(ctx,-9,-30,12,-.35);
  ellipse(ctx,17,15,26,26,C.cream);
  ellipse(ctx,17,15,21,21,lemon?'#f3d260':'#f6a343',1.5);
  for (let i=0;i<8;i++) {
    const a=i*Math.PI/4;
    line(ctx,[[17,15],[17+Math.cos(a)*20,15+Math.sin(a)*20]],C.cream,2.4);
  }
}
export function apple(ctx) {
  ellipse(ctx,-9,-1,24,29,C.red); ellipse(ctx,9,0,23,29,C.red);
  line(ctx,[[0,-26],[3,-39]],C.brown,4); leaf(ctx,14,-31,13,-.5);
  // Cut half makes the ingredient unmistakable even at small scale.
  ellipse(ctx,17,20,22,23,C.red); ellipse(ctx,17,20,17,18,C.cream,1.4);
  ellipse(ctx,14,20,2,4,C.brown,0,.4); ellipse(ctx,21,20,2,4,C.brown,0,-.4);
}
export function lavender(ctx) {
  for (const [x,offset] of [[-10,0],[12,9]]) {
    line(ctx,[[0,40],[x,-30+offset]],C.leaf,2.5);
    for(let y=-32+offset;y<10;y+=10) {
      ellipse(ctx,x-4,y,5,7,'#a58ac3',1.4,-.3);
      ellipse(ctx,x+4,y+4,5,7,'#b99bd2',1.4,.3);
    }
  }
  leaf(ctx,-11,26,14,-.8); leaf(ctx,12,27,14,.8);
}
export function coconut(ctx) {
  ellipse(ctx,10,-9,30,31,C.brown);
  for(const x of [-3,9,21]) curve(ctx,[x-7,-31],[x+6,-6],[x+4,13],'#714a32',1.6);
  ellipse(ctx,-12,14,30,25,C.brown);
  ellipse(ctx,-12,12,25,20,C.cream,1.7);
  ellipse(ctx,-12,12,15,11,'#d8c4a3',1.2);
}
// More Eisdiele flavors (docs/ExteriorWorld.md §6).
export function banana(ctx) {
  ctx.beginPath(); ctx.moveTo(-30,-22); ctx.bezierCurveTo(-34,14,-2,34,32,22);
  ctx.bezierCurveTo(30,32,-6,44,-34,18); ctx.bezierCurveTo(-42,6,-40,-14,-30,-22); finish(ctx, C.gold);
  line(ctx,[[-30,-22],[-27,-31]],C.brown,4);
  curve(ctx,[-28,-8],[-24,14],[10,26],'#d9a23f',1.6);
}
export function pistachio(ctx) {
  for (const [x,y,r] of [[-14,6,-.5],[12,0,.4],[0,-18,.1]]) {
    ellipse(ctx,x,y,15,19,'#d8c7a0',2.2,r);
    ellipse(ctx,x+2,y-2,9,13,'#93b563',1.4,r);
    curve(ctx,[x-2,y-12],[x+4,y-2],[x,y+10],'#6f8f45',1.4);
  }
}
export function raspberry(ctx) {
  // Die Himbeere: a cone of round drupelets with a glint each, a leafy cap
  // and a stem; a second berry beside it, so it reads at a glance.
  const berry = (bx, by, s) => {
    ctx.save(); ctx.translate(bx, by); ctx.scale(s, s);
    const rows = [[-12, 12, 4], [-15, 15, 5], [-13, 13, 4], [-9, 9, 3], [-4, 4, 2]];
    rows.forEach(([x0, x1, n], r) => {
      const y = -12 + r * 9;
      for (let i = 0; i < n; i++) {
        const x = n === 1 ? 0 : x0 + (x1 - x0) * i / (n - 1);
        ellipse(ctx, x, y, 6.4, 6.4, '#d9476a', 1.6);
        ellipse(ctx, x - 2, y - 2, 1.6, 1.6, '#f5a0b4', 0);
      }
    });
    for (const a of [-0.9, -0.3, 0.3, 0.9]) ellipse(ctx, Math.sin(a) * 10, -20 + Math.abs(a) * 2, 7, 3.4, C.leaf, 1.4, a);
    rect(ctx, -1.5, -32, 3, 10, '#6f9b52', 1.5, 1.2);
    ctx.restore();
  };
  berry(14, 6, 0.8);
  berry(-10, 2, 1.1);
}
export function vanilla(ctx) {
  for(const offset of [-5,8]) {
    ctx.beginPath();ctx.moveTo(-32,29+offset);
    ctx.bezierCurveTo(-1,18+offset,16,-9+offset,34,-24+offset);
    ctx.quadraticCurveTo(39,-25+offset,34,-17+offset);
    ctx.bezierCurveTo(17,2+offset,-6,28+offset,-32,34+offset);
    ctx.closePath(); finish(ctx,C.chocolate,1.8);
  }
  flower(ctx,-8,-5,24,C.paper);
}
export function chocolate(ctx) {
  rect(ctx,-30,-27,45,53,C.chocolate,3);
  for(let y=-20;y<22;y+=23)for(let x=-24;x<10;x+=20)
    rect(ctx,x,y,16,18,'#966044',2,1.5);
  at(ctx,19,17,.6,c=>{c.rotate(.25);rect(c,-24,-25,48,50,C.chocolate);rect(c,-16,-16,32,32,'#966044',2,1.7);});
}
export const INGREDIENTS = { erdbeere: strawberry, minze: mint, orange: citrus, vanille: vanilla,
  apfel: apple, lavendel: lavender, kokosnuss: coconut, zitrone: c=>citrus(c,true), schokolade: chocolate,
  banane: banana, pistazie: pistachio, himbeere: raspberry };

// ---- Food: containers are subordinate to the food's actual silhouette. ----
export function plate(ctx) {
  ellipse(ctx,0,27,47,17,C.paper);
  ellipse(ctx,0,27,39,11,null,1.6);
}
export function steam(ctx,x=-8,y=-35) {
  ctx.beginPath();ctx.moveTo(x,y+15);ctx.bezierCurveTo(x-13,y+2,x+10,y-3,x,y-15);
  ctx.strokeStyle='#bca78a';ctx.lineWidth=3;ctx.stroke();
}
export function bowl(ctx,fill=C.cream) {
  ctx.beginPath();ctx.moveTo(-43,1);ctx.quadraticCurveTo(-37,37,0,39);
  ctx.quadraticCurveTo(37,37,43,1);ctx.closePath();finish(ctx,fill);
  ellipse(ctx,0,1,43,17,C.paper);
}
export function soup(ctx) {
  shadow(ctx);bowl(ctx,C.cream);ellipse(ctx,0,0,38,12,'#ebbb58',1.6);
  for(const [x,y] of [[-19,-2],[9,5],[21,-3]]){
    ellipse(ctx,x,y,6,3,'#e88a3e',1.2);
  }
  for(const [x,y] of [[-8,-6],[-19,7],[24,5]])rect(ctx,x,y,7,4,C.leaf,1,1);
  line(ctx,[[24,-4],[44,-34]],'#91a1a6',7);
  ellipse(ctx,25,-3,10,5,'#cbd3d3',1.7,-.5);steam(ctx,-15,-28);
}
export function noodles(ctx) {
  plate(ctx);
  const strands=[[-31,14,-21,-6,28,15],[-32,21,-25,3,32,21],[-25,29,-1,4,25,28],[-20,9,9,-7,24,15],[-21,21,4,0,26,19]];
  for(const [x,y,cx,cy,ex,ey] of strands) {
    curve(ctx,[x,y],[cx,cy],[ex,ey],C.crust,7);
    curve(ctx,[x,y],[cx,cy],[ex,ey],C.gold,4);
  }
  ellipse(ctx,1,12,18,7,C.red,1.6);leaf(ctx,3,7,6,-.2);
  // Two lifted strands and a fork are visible even in the small bubble.
  curve(ctx,[17,11],[30,-2],[29,-31],C.gold,4);
  curve(ctx,[23,16],[38,-8],[35,-31],C.gold,4);
  line(ctx,[[25,-34],[46,-34]],'#8b999d',3);
  for(let x=25;x<=36;x+=5)line(ctx,[[x,-39],[x,-27]],'#8b999d',2);
}
export function rice(ctx) {
  shadow(ctx);bowl(ctx,C.blue);
  ctx.beginPath();ctx.moveTo(-37,1);ctx.quadraticCurveTo(-34,-18,-20,-23);
  ctx.quadraticCurveTo(-14,-34,0,-29);ctx.quadraticCurveTo(14,-32,23,-20);
  ctx.quadraticCurveTo(37,-16,38,1);ctx.quadraticCurveTo(0,24,-37,1);
  finish(ctx,C.paper,2);
  for(const [x,y,r] of [[-24,-5,.3],[-12,-18,-.5],[3,-20,.4],[20,-7,-.3],[-6,-3,.5],[8,7,-.4]])
    ellipse(ctx,x,y,4,1.8,'#f0e2c9',0,r);
}
export function lettuce(ctx,x,y,size=15) {
  ctx.beginPath();ctx.moveTo(x,y+size);
  ctx.bezierCurveTo(x-size*1.3,y+size*.4,x-size*1.2,y-size*.2,x-size*.7,y-size*.4);
  ctx.bezierCurveTo(x-size,y-size*1.3,x-size*.2,y-size*1.4,x,y-size*.8);
  ctx.bezierCurveTo(x+size*.5,y-size*1.4,x+size*1.2,y-size*.7,x+size*.8,y-size*.1);
  ctx.quadraticCurveTo(x+size*1.3,y+size*.5,x,y+size);
  finish(ctx,C.green,1.7);
  line(ctx,[[x,y+size],[x,y-size*.6]],'#4d7c3c',1.3);
}
export function salad(ctx) {
  shadow(ctx);bowl(ctx,C.brown);
  for(const [x,y] of [[-27,-8],[-12,-15],[7,-15],[27,-8],[-18,7],[7,7]])lettuce(ctx,x,y);
  for(const [x,y] of [[-20,-5],[23,2]]) {
    polygon(ctx,[[x-11,y+8],[x,y-12],[x+12,y+7]],C.red,1.8);
    ellipse(ctx,x,y+2,2,2,C.bread,0);
  }
  for(const [x,y] of [[1,-9],[6,13]]) {
    ellipse(ctx,x,y,10,9,'#b4cf75',1.8);ellipse(ctx,x,y,6,5,'#dce3a0',0);
    for(const dx of [-3,3])ellipse(ctx,x+dx,y,1,2,'#8eaf59',0);
  }
}
export function bread(ctx) {
  shadow(ctx);
  ctx.beginPath();ctx.moveTo(-45,24);ctx.lineTo(-45,-5);
  ctx.bezierCurveTo(-46,-39,0,-46,26,-18);ctx.lineTo(27,26);ctx.closePath();finish(ctx,C.crust);
  ctx.beginPath();ctx.moveTo(-3,25);ctx.lineTo(-3,-5);ctx.quadraticCurveTo(10,-29,27,-12);
  ctx.lineTo(27,25);ctx.closePath();finish(ctx,C.bread,2);
  for(const x of [-30,-15])curve(ctx,[x,-17],[x+4,-27],[x+14,-29],C.bread,4);
  at(ctx,23,23,.7,c=>{
    c.rotate(-.15);rect(c,-19,-19,39,40,C.crust,9);rect(c,-14,-14,29,30,C.bread,7,1.5);
    for(const [x,y] of [[-5,-4],[7,6],[-3,11]])ellipse(c,x,y,2,2,'#d9aa65',0);
  });
}
export function roll(ctx) {
  // A plump wheat roll: domed crust, toasted lower edge and an open score.
  ctx.beginPath();
  ctx.moveTo(-27, 5);
  ctx.bezierCurveTo(-29,-10,-17,-23,0,-23);
  ctx.bezierCurveTo(17,-24,29,-11,28,4);
  ctx.bezierCurveTo(27,18,14,23,-1,22);
  ctx.bezierCurveTo(-17,22,-26,17,-27,5);
  ctx.closePath();finish(ctx,C.crust,2.5);
  ctx.beginPath();
  ctx.moveTo(-25,3);
  ctx.bezierCurveTo(-24,-11,-14,-21,1,-21);
  ctx.bezierCurveTo(17,-21,26,-9,26,3);
  ctx.bezierCurveTo(19,15,-16,17,-25,3);
  ctx.closePath();finish(ctx,'#e8ad59',0);
  // The pale, split seam follows the crown, with a darker baked lip.
  ctx.beginPath();ctx.moveTo(-17,8);
  ctx.bezierCurveTo(-16,-7,-4,-16,14,-15);
  ctx.bezierCurveTo(10,-7,-3,0,-17,8);
  ctx.closePath();finish(ctx,C.bread,0);
  curve(ctx,[-17,8],[-13,-10],[14,-15],C.brown,1.8);
  curve(ctx,[-19,-4],[-17,-13],[-9,-16],'#f8db9d',2.5);
  for(const [x,y] of [[8,7],[16,1],[0,12]])ellipse(ctx,x,y,1.2,1,'#bc783e',0);
}
export function breadRolls(ctx) {
  shadow(ctx,0,43,46);
  at(ctx,-23,-15,.92,c=>{c.rotate(-.22);roll(c);});
  at(ctx,23,-10,.94,c=>{c.rotate(.25);roll(c);});
  at(ctx,0,20,1.08,c=>{c.rotate(-.12);roll(c);});
}
export function waffle(ctx) {
  rect(ctx,-29,-29,58,58,C.crust,5);rect(ctx,-26,-26,52,52,C.gold,3,1.4);
  for(let y=-20;y<=16;y+=15)for(let x=-20;x<=16;x+=15)rect(ctx,x,y,10,10,'#c28a3e',1,1.2);
}
export function waffles(ctx) {
  shadow(ctx);at(ctx,16,-8,1,c=>{c.rotate(.2);waffle(c);});
  at(ctx,-13,12,1,c=>{c.rotate(-.15);waffle(c);});rect(ctx,-20,-1,16,12,C.cream,2,1.5);
}
export function muffin(ctx) {
  polygon(ctx,[[-23,0],[23,0],[17,34],[-17,34]],'#e9ceb0',2);
  for(const x of [-12,-4,4,12])line(ctx,[[x,-1],[x*.8,29]],'#b28c62',1.5);
  ctx.beginPath();ctx.moveTo(-26,1);ctx.bezierCurveTo(-33,-8,-22,-23,-14,-21);
  ctx.bezierCurveTo(-9,-36,12,-32,17,-21);ctx.bezierCurveTo(31,-23,35,-1,26,3);
  ctx.quadraticCurveTo(0,12,-26,1);finish(ctx,'#df9d49',2);
  for(const [x,y] of [[-16,-6],[0,-20],[14,-7]])polygon(ctx,[[x-3,y+2],[x,y-4],[x+4,y+2]],C.chocolate,1);
}
export function muffins(ctx) {shadow(ctx);at(ctx,22,-7,.78,muffin);at(ctx,-19,10,1,muffin);}
export function pancakes(ctx) {
  plate(ctx);
  for(const y of [20,11,2]){
    ellipse(ctx,-6,y,32,11,C.crust,1.8);ellipse(ctx,-6,y-3,31,9,C.gold,1.5);
  }
  polygon(ctx,[[8,-19],[32,-5],[7,6],[-4,-2]],C.bread,1.7);
  curve(ctx,[-8,-4],[11,-6],[7,24],'#bc8135',4);
}
export function cake(ctx) {
  shadow(ctx);
  // Missing wedge and a separate triangular slice expose the layered crumb.
  ctx.beginPath();ctx.moveTo(-41,-13);ctx.lineTo(-41,23);
  ctx.bezierCurveTo(-38,42,22,42,27,23);ctx.lineTo(27,-13);ctx.closePath();finish(ctx,C.bread);
  rect(ctx,-39,9,65,8,C.pink,1,0);
  ctx.beginPath();ctx.ellipse(-7,-13,34,15,0,.25,Math.PI*2-.3);
  ctx.lineTo(-7,-9);ctx.closePath();finish(ctx,C.chocolate,2);
  polygon(ctx,[[-6,-9],[26,-9],[26,27],[-6,16]],C.bread,1.7);
  polygon(ctx,[[-6,6],[26,12],[26,19],[-6,13]],C.pink,0);
  ellipse(ctx,-17,-21,4,4,C.red,1.3);ellipse(ctx,4,-23,4,4,C.red,1.3);
  polygon(ctx,[[16,16],[45,8],[45,33],[16,39]],C.bread,2);
  polygon(ctx,[[16,16],[31,2],[45,8]],C.chocolate,1.7);
  polygon(ctx,[[16,27],[45,21],[45,27],[16,33]],C.pink,0);
}
export function iceCream(ctx) {
  shadow(ctx);
  ellipse(ctx,0,40,19,5,C.blue,1.6);rect(ctx,-4,20,8,19,C.sky,2,1.6);
  line(ctx,[[23,0],[39,-34]],'#8b999d',4);ellipse(ctx,39,-34,5,8,'#cbd3d3',1.5,.5);
  ellipse(ctx,-18,-7,22,24,C.pink);ellipse(ctx,19,-7,22,24,C.cream);
  ctx.beginPath();ctx.moveTo(-42,7);ctx.quadraticCurveTo(-30,32,0,31);
  ctx.quadraticCurveTo(30,32,42,7);ctx.quadraticCurveTo(0,24,-42,7);finish(ctx,C.sky,2);
}
export function cookie(ctx) {
  ellipse(ctx,0,0,24,23,'#dda44f');
  for(const [x,y] of [[-11,-8],[6,-13],[13,6],[-6,12],[0,0]])ellipse(ctx,x,y,3,3,C.chocolate,0);
}
export function cookies(ctx) {shadow(ctx);at(ctx,-22,-8,1,cookie);at(ctx,22,-5,1,cookie);at(ctx,0,22,1,cookie);}
export function fruit(ctx) {
  // Curved banana, apple and segmented orange teach the category, not grapes.
  ctx.beginPath();ctx.moveTo(-3,4);ctx.quadraticCurveTo(23,4,33,-35);
  ctx.quadraticCurveTo(47,-13,29,13);ctx.quadraticCurveTo(13,28,-3,4);finish(ctx,C.gold,2);
  at(ctx,-20,0,.72,apple);at(ctx,23,17,.6,c=>citrus(c));
  ctx.beginPath();ctx.moveTo(-46,22);ctx.quadraticCurveTo(0,37,46,22);
  ctx.quadraticCurveTo(37,44,0,45);ctx.quadraticCurveTo(-37,44,-46,22);finish(ctx,C.cream,2);
}

// ---- Beverages ----
export function glass(ctx,liquid) {
  polygon(ctx,[[-22,-36],[22,-36],[17,35],[-17,35]],'#edf5f4',2);
  polygon(ctx,[[-20,-9],[20,-9],[17,33],[-17,33]],liquid,0);
  ellipse(ctx,0,-9,20,5,null,1.3);line(ctx,[[-15,-26],[-12,22]],C.paper,3);
}
export function water(ctx) {
  shadow(ctx);glass(ctx,'#a6d4e5');
  for(const [x,y] of [[-8,13],[8,-1]]) {
    rect(ctx,x-7,y-7,14,14,'#d6edf4',2,1.5);
    line(ctx,[[x-5,y-5],[x+3,y-5]],C.paper,2);
  }
}
export function milk(ctx) {
  shadow(ctx);at(ctx,-24,10,.75,c=>glass(c,C.paper));
  ctx.beginPath();ctx.moveTo(7,-26);ctx.lineTo(7,-40);ctx.lineTo(28,-40);ctx.lineTo(28,-26);
  ctx.quadraticCurveTo(39,-15,38,0);ctx.lineTo(38,34);ctx.lineTo(-3,34);ctx.lineTo(-3,0);
  ctx.quadraticCurveTo(-4,-15,7,-26);ctx.closePath();finish(ctx,C.paper,2);
  rect(ctx,5,-44,25,9,C.blue,2,1.5);line(ctx,[[5,-5],[5,22]],'#e0d4c2',2);
}
export function juice(ctx) {shadow(ctx);at(ctx,-18,0,.9,c=>glass(c,'#f3ae39'));at(ctx,28,21,.58,c=>citrus(c));}
export function tea(ctx) {
  shadow(ctx);ellipse(ctx,32,3,15,19,C.cream);ellipse(ctx,32,3,8,12,C.paper,1.7);
  ctx.beginPath();ctx.moveTo(-38,-12);ctx.lineTo(-33,18);ctx.quadraticCurveTo(-8,43,21,18);
  ctx.lineTo(26,-12);ctx.closePath();finish(ctx,C.cream,2);
  ellipse(ctx,-6,-12,32,12,C.cream);ellipse(ctx,-6,-12,26,8,'#be8749',1.5);
  line(ctx,[[11,-10],[23,-16],[30,19]],'#80684c',1.4);rect(ctx,23,19,15,18,C.gold,2,1.4);steam(ctx,-7,-29);
}

// ---- Toys and story subjects ----
export function ball(ctx) {
  ellipse(ctx,0,0,35,35,C.paper);
  const pentagon=(cx,cy,r)=>Array.from({length:5},(_,i)=>[cx+Math.cos(i*Math.PI*2/5-Math.PI/2)*r,cy+Math.sin(i*Math.PI*2/5-Math.PI/2)*r]);
  polygon(ctx,pentagon(0,0,14),C.line,1.5);
  for(let i=0;i<5;i++) {
    const a=i*Math.PI*2/5-Math.PI/2;
    line(ctx,[[Math.cos(a)*14,Math.sin(a)*14],[Math.cos(a)*33,Math.sin(a)*33]],C.line,1.5);
    ellipse(ctx,Math.cos(a)*30,Math.sin(a)*30,6,4,C.line,0,a);
  }
}
export function doll(ctx) {
  shadow(ctx,0,43,30);
  ellipse(ctx,-17,27,13,17,C.pink);ellipse(ctx,17,27,13,17,C.pink);
  ellipse(ctx,-17,30,8,10,'#dfb18c',1.5);ellipse(ctx,17,30,8,10,'#dfb18c',1.5);
  ellipse(ctx,-29,1,9,14,'#c98a5e',2,-.6);ellipse(ctx,29,1,9,14,'#c98a5e',2,.6);
  polygon(ctx,[[-16,-10],[16,-10],[24,22],[-24,22]],C.pink,2);
  ellipse(ctx,0,-24,25,25,'#c98a5e');
  for(const x of [-22,22])ellipse(ctx,x,-43,12,11,'#66422e',1.8);
  ctx.beginPath();ctx.arc(0,-27,25,Math.PI,Math.PI*2);ctx.quadraticCurveTo(10,-11,0,-30);ctx.quadraticCurveTo(-10,-13,-25,-27);finish(ctx,'#66422e',1.7);
  face(ctx,0,-15);ellipse(ctx,0,1,2,2,C.paper,0);ellipse(ctx,0,11,2,2,C.paper,0);
}
export function toyCar(ctx,racing=false) {
  ellipse(ctx,-26,24,12,12,C.line);ellipse(ctx,27,24,12,12,C.line);
  ellipse(ctx,-26,24,5,5,'#9aa6a7',0);ellipse(ctx,27,24,5,5,'#9aa6a7',0);
  ctx.beginPath();ctx.moveTo(-46,14);ctx.lineTo(-45,0);ctx.quadraticCurveTo(-45,-8,-27,-9);
  ctx.lineTo(-17,-27);ctx.quadraticCurveTo(-13,-32,4,-30);ctx.lineTo(22,-11);
  ctx.quadraticCurveTo(43,-8,45,4);ctx.lineTo(45,17);ctx.closePath();finish(ctx,C.red,2.5);
  polygon(ctx,[[-24,-10],[-14,-25],[2,-25],[14,-10]],C.blue,1.7);
  rect(ctx,-47,11,19,7,'#d7dad3',2,1.5);ellipse(ctx,-39,0,4,5,C.gold,1.5);
  if(racing){rect(ctx,14,-11,7,25,C.paper,1,0);rect(ctx,26,-10,7,24,C.paper,1,0);}
}
export function blocks(ctx) {
  shadow(ctx);rect(ctx,-43,14,24,29,C.red,2);ellipse(ctx,28,39,13,5,C.lilac,1.8);
  rect(ctx,15,16,26,23,C.lilac,1,1.8);ellipse(ctx,28,16,13,5,C.lilac,1.8);
  rect(ctx,-44,1,87,14,C.gold,2);rect(ctx,-16,-26,30,27,C.blue,2);
  polygon(ctx,[[-23,-26],[0,-47],[23,-26]],C.leaf,2);
}
// Der Hund and die Katze sitting, in the plushies' proportions: a big
// head, eyes with a glint, a blush. The cat is a grey tabby with a white
// muzzle and chest; the dog is tan with floppy brown ears and a red collar.
export function pet(ctx,kind='cat') {
  const dog=kind==='dog', fur=dog?'#d6a66a':'#b7b2ad', light=dog?'#f3dcb8':'#fbf7f0', dark=dog?'#9a6a3f':'#7f7a76', W=2.6;
  // tail, behind
  ctx.beginPath(); ctx.moveTo(14,30);
  if(dog){ctx.quadraticCurveTo(36,30,34,12);}else{ctx.bezierCurveTo(40,34,44,10,32,2);}
  ctx.lineCap='round'; ctx.strokeStyle=C.line; ctx.lineWidth=11+W; ctx.stroke(); ctx.strokeStyle=fur; ctx.lineWidth=11; ctx.stroke();
  if(!dog){ctx.strokeStyle=dark;ctx.lineWidth=2.4;for(const [x,y] of [[36,22],[39,13]]){ctx.beginPath();ctx.moveTo(x-5,y-2);ctx.lineTo(x+4,y+2);ctx.stroke();}}
  // body, chest, front paws
  ellipse(ctx,0,20,22,20,fur,W);
  ellipse(ctx,0,23,12,14,light,0);
  for(const x of [-10,10]){ellipse(ctx,x,38,9,6,fur,W);ellipse(ctx,x,39.5,4.6,3,light,0);}
  // ears
  if(dog){for(const side of [-1,1])ellipse(ctx,side*24,-6,7.5,15,dark,W,side*0.3);}
  else for(const side of [-1,1]){
    polygon(ctx,[[side*22,-16],[side*24,-42],[side*6,-28]],fur,W);
    polygon(ctx,[[side*19,-21],[side*20.5,-36],[side*10,-28]],'#f4a9bf',0);
  }
  // head
  ellipse(ctx,0,-12,25,22,fur,W);
  if(!dog){ctx.strokeStyle=dark;ctx.lineWidth=2.6;for(const dx of [-6,0,6]){ctx.beginPath();ctx.moveTo(dx,-33);ctx.lineTo(dx*0.8,-25);ctx.stroke();}
    for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(side*24,-14);ctx.lineTo(side*17,-13);ctx.moveTo(side*24,-8);ctx.lineTo(side*18,-8);ctx.stroke();}}
  ellipse(ctx,0,-3,13,9.5,light,0);
  for(const side of [-1,1]){ellipse(ctx,side*9,-14,3.4,3.7,C.line,0);ellipse(ctx,side*9+1.2,-15.4,1.2,1.2,'#ffffff',0);ellipse(ctx,side*15,-5,4.4,2.6,'rgba(240,128,128,0.45)',0);}
  ellipse(ctx,0,-6,dog?4:2.8,dog?3:2,dog?C.line:'#e58a9a',0);
  ctx.strokeStyle=C.line;ctx.lineWidth=1.7;ctx.beginPath();ctx.moveTo(-4,-1.5);ctx.quadraticCurveTo(-2,1.5,0,-2);ctx.quadraticCurveTo(2,1.5,4,-1.5);ctx.stroke();
  if(!dog){ctx.lineWidth=1.1;for(const side of [-1,1])for(const dy of [-3,1]){ctx.beginPath();ctx.moveTo(side*8,dy-2);ctx.lineTo(side*24,dy-3+(dy>0?3:0));ctx.stroke();}}
  if(dog){
    ctx.beginPath();ctx.moveTo(-15,7);ctx.quadraticCurveTo(0,13,15,7);ctx.lineCap='round';ctx.strokeStyle=C.line;ctx.lineWidth=7.6;ctx.stroke();ctx.strokeStyle='#e5484d';ctx.lineWidth=5;ctx.stroke();
    ellipse(ctx,0,14,3.6,3.6,C.gold,1.6);
  }
}
export function pottedPlant(ctx) {
  line(ctx,[[0,26],[0,-35]],'#377048',3);
  for(const [x,y,r] of [[-13,-21,.4],[14,-31,-.5],[-13,-1,.4],[15,-9,-.5]])leaf(ctx,x,y,17,r);
  polygon(ctx,[[-18,19],[18,19],[13,42],[-13,42]],'#c17a45',2);
  rect(ctx,-20,16,40,8,'#de9a5b',2,1.7);
}
export function shrub(ctx) {
  // Der Busch: a round, leafy bush on a strip of ground, darker leaves
  // inside the crown and a few red berries.
  ellipse(ctx, 0, 30, 44, 6, '#b99a72', 1.6);
  ctx.beginPath(); ctx.moveTo(-36, 28);
  ctx.bezierCurveTo(-52, 18, -44, -4, -30, -2);
  ctx.bezierCurveTo(-34, -24, -10, -32, -4, -18);
  ctx.bezierCurveTo(2, -36, 30, -30, 26, -10);
  ctx.bezierCurveTo(44, -12, 50, 14, 36, 28);
  ctx.closePath(); finish(ctx, '#6aa85b', 2.4);
  for (const [x, y, r] of [[-24, 12, 0.4], [-6, -6, -0.3], [14, 4, 0.5], [26, 16, -0.2], [-12, 18, 0.1], [4, 18, -0.5], [-22, -6, 0.7], [16, -16, -0.6]]) leaf(ctx, x, y, 8, r, '#4f8f45');
  for (const [x, y] of [[-14, 4], [8, -8], [22, 6], [-2, 12]]) ellipse(ctx, x, y, 3, 3, '#e5484d', 1.2);
}
// Das Einhorn and der Dinosaurier are the animals' own drawings
// (tvAnimals.js), here in the 120-unit object square.
export function unicorn(ctx) { drawTvAnimal(ctx, 'einhorn', -2, 4, 0.82); }
export function dinosaur(ctx) { drawTvAnimal(ctx, 'dinosaurier', -4, 2, 0.86); }

export const FLAVOR_COLORS={erdbeere:C.pink,minze:'#9bc89d',orange:'#f0ba6b',vanille:'#f4e4b1',
  apfel:'#a8c795',lavendel:'#c5b2d9',kokosnuss:'#f3ece0',zitrone:'#efd470',schokolade:'#87543c',
  banane:'#f6e08a',pistazie:'#b9d08a',himbeere:'#e27a97'};
export function flavoredIceCream(ctx,id) {
  shadow(ctx);
  const tint=id==='vanille'?C.cream:FLAVOR_COLORS[id];
  ellipse(ctx,-20,-6,27,27,tint,2);
  polygon(ctx,[[-47,10],[8,10],[2,39],[-41,39]],C.cream,2);
  ellipse(ctx,-20,10,28,6,C.cream,1.7);
  at(ctx,29,21,.55,INGREDIENTS[id]);
}

// ---- The farm (der Bauernhof) ----------------------------------------
// Das Futter: a scoop of grain in a wooden trough.
export function feed(ctx) {
  shadow(ctx, 0, 40, 46);
  for (let i = 0; i < 22; i++) {
    const x = -34 + (i * 37) % 68, y = -6 - ((i * 13) % 14);
    ellipse(ctx, x, y, 4, 3, i % 3 ? '#e8bf5c' : '#d29a3a', 1.2);
  }
  polygon(ctx, [[-46, -2], [46, -2], [36, 34], [-36, 34]], '#b07a4f');
  line(ctx, [[-42, 12], [42, 12]], '#8a5d3c', 2.5);
  rect(ctx, -40, 32, 10, 8, '#8a5d3c', 2, 2); rect(ctx, 30, 32, 10, 8, '#8a5d3c', 2, 2);
}
// Das Heu: a square bale with two strings and loose stalks.
export function hay(ctx) {
  shadow(ctx, 0, 40, 50);
  rect(ctx, -46, -24, 92, 62, '#e9c467', 8);
  for (const y of [-10, 6, 22]) line(ctx, [[-40, y], [40, y + 3]], '#c99a3d', 1.6);
  line(ctx, [[-18, -24], [-18, 38]], '#9c5b34', 3); line(ctx, [[18, -24], [18, 38]], '#9c5b34', 3);
  for (const [x, a] of [[-34, -0.5], [-8, 0.3], [26, -0.2], [40, 0.6]]) line(ctx, [[x, -24], [x + Math.sin(a) * 12, -38]], '#d9b14e', 2.2);
}
// Der Eimer: a metal bucket full of water.
export function bucket(ctx) {
  shadow(ctx, 0, 42, 38);
  curve(ctx, [-34, -22], [0, -66], [34, -22], C.line, 3);
  polygon(ctx, [[-36, -22], [36, -22], [28, 40], [-28, 40]], '#b9c3c9');
  ellipse(ctx, 0, -22, 36, 9, '#9fb0ba');
  ellipse(ctx, 0, -21, 31, 6, '#76b9d8', 1.6);
  line(ctx, [[-32, 4], [32, 4]], '#93a2ab', 2);
  ellipse(ctx, -10, -22, 7, 2, 'rgba(255,255,255,.7)', 0);
}
// Der Schwamm: a yellow sponge with holes and soap bubbles.
export function sponge(ctx) {
  shadow(ctx, 0, 34, 44);
  rect(ctx, -42, -8, 84, 40, '#f3d34f', 10);
  rect(ctx, -42, -8, 84, 13, '#7fbf6b', 6);
  for (const [x, y] of [[-26, 16], [-6, 22], [14, 14], [30, 24], [-16, 28]]) ellipse(ctx, x, y, 3.5, 3, '#d9b13a', 1.2);
  for (const [x, y, r] of [[-18, -26, 10], [6, -36, 7], [24, -22, 12], [-34, -40, 6]]) {
    ellipse(ctx, x, y, r, r, 'rgba(214,239,250,.75)', 1.6);
    ellipse(ctx, x - r * .35, y - r * .35, r * .25, r * .2, '#fff', 0);
  }
}
// Der Traktor: a red tractor with a big back wheel.
export function tractor(ctx) {
  shadow(ctx, 0, 44, 52);
  rect(ctx, -8, -38, 34, 40, '#e65e50', 4);
  rect(ctx, -2, -32, 22, 18, '#b6e2f1', 3, 2);
  rect(ctx, -50, -6, 96, 26, '#e65e50', 6);
  rect(ctx, 34, -26, 6, 22, '#5b5f66', 2, 2);
  ellipse(ctx, 20, 24, 22, 22, '#3b3f46'); ellipse(ctx, 20, 24, 10, 10, '#efb94f');
  ellipse(ctx, -34, 30, 14, 14, '#3b3f46'); ellipse(ctx, -34, 30, 6, 6, '#efb94f');
}
// Die Scheune: a red barn with a white cross on its doors.
export function barn(ctx) {
  shadow(ctx, 0, 46, 54);
  polygon(ctx, [[-48, -8], [0, -50], [48, -8], [48, 44], [-48, 44]], '#c9483e');
  polygon(ctx, [[-54, -6], [0, -56], [54, -6], [48, -2], [0, -46], [-48, -2]], '#fffaf0', 2);
  rect(ctx, -22, 6, 44, 38, '#a33a31', 2);
  line(ctx, [[-22, 6], [22, 44]], '#fffaf0', 3); line(ctx, [[22, 6], [-22, 44]], '#fffaf0', 3);
  line(ctx, [[0, 6], [0, 44]], C.line, 2);
  rect(ctx, -8, -30, 16, 14, '#efb94f', 2, 2);
}
