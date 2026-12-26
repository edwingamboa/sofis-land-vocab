import { strokeShape } from './shapes.js';

// Flat teaching illustrations with a distinct silhouette for each animal.
export function drawTvAnimal(ctx, id, x, y, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  const oval = (x,y,rx,ry,color) => {
    ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();strokeShape(ctx,2);
  };
  const polygon = (points,color) => {
    ctx.fillStyle=color;ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();strokeShape(ctx,2);
  };
  const line = (points,color='#79503b',width=4) => {
    ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke();
  };
  const eye = (x,y) => oval(x,y,3,3,'#302d35');
  if (id==='fisch' || id==='wal') {
    const color=id==='wal'?'#659fce':'#efad49';
    polygon([[-35,0],[-65,-25],[-65,25]],color);
    if(id==='fisch')polygon([[-15,-20],[0,-48],[19,-21]],color);
    oval(0,0,46,28,color);oval(0,15,18,7,'#c7e4e9');eye(27,-7);
    if(id==='wal'){line([[10,-30],[10,-48]],'#659fce');line([[10,-46],[-1,-53]],'#659fce');line([[10,-46],[22,-53]],'#659fce');}
  } else if(id==='krabbe') {
    for(const side of [-1,1]){
      for(let i=0;i<3;i++)line([[side*25,i*9-3],[side*46,i*12-5],[side*56,i*12+2]],'#d9754e');
      line([[side*25,-9],[side*43,-30]],'#d9754e',7);
      oval(side*46,-37,13,15,'#ed855b');polygon([[side*46,-51],[side*50,-35],[side*40,-39]],'#fff7e6');
    }
    oval(0,5,32,23,'#ed855b');eye(-12,-7);eye(12,-7);
  } else if(id==='qualle') {
    for(let i=-2;i<=2;i++)line([[i*12,12],[i*15+4,34],[i*12,54]],'#b68aca',5);
    oval(0,-6,37,30,'#c6a0dc');oval(0,13,36,9,'#dcc2e9');eye(-12,-7);eye(12,-7);
  } else if(['ente','eule','papagei','flamingo','huhn'].includes(id)) {
    const color={ente:'#deb04b',eule:'#aa7e57',papagei:'#56a76b',flamingo:'#ed8f9e',huhn:'#f6e9d2'}[id];
    const tall=id==='flamingo';
    for(const side of [-1,1])line([[side*12,20],[side*12,tall?61:43],[side*12+10,tall?61:43]],'#d59448',3);
    if(tall){line([[21,0],[38,-22],[27,-44]],color,12);oval(24,-44,15,13,color);polygon([[34,-45],[51,-38],[36,-34]],'#302d35');eye(26,-47);}
    oval(0,5,32,25,color);
    if(!tall){oval(9,-24,id==='eule'?30:22,25,color);polygon([[25,-26],[46,-18],[25,-12]],'#e6a03f');}
    oval(-8,6,18,13,id==='papagei'?'#e6ad41':id==='eule'?'#d5b88d':color);
    if(id==='eule'){
      polygon([[-19,-36],[-21,-59],[-4,-44]],color);polygon([[19,-44],[36,-59],[36,-36]],color);
      for(const x of [-4,21]){oval(x,-27,12,14,'#fff1d3');eye(x,-27);}
    } else if(!tall)eye(15,-29);
    if(id==='huhn'){for(const x of [0,9,18])oval(x,-49,6,9,'#d9564c');oval(29,-5,5,9,'#d9564c');}
    if(id==='papagei')polygon([[-25,14],[-48,51],[-10,28]],'#3b86bf');
  } else if(id==='pferd') {
    // Taller than the cow: long legs, a long neck and face, a dark mane and tail.
    const color='#b07a4f', mane='#5b3a2a';
    line([[-36,-6],[-52,6],[-50,30]],mane,9);
    for(const x of [-26,-12,14,26])line([[x,14],[x,52]],'#8a5d3c',8);
    for(const x of [-26,-12,14,26])line([[x,50],[x,54]],'#3b2a1f',8);
    oval(-6,0,38,23,color);
    polygon([[16,-12],[30,-46],[44,-40],[30,-4]],color);
    oval(46,-38,19,11,color,);
    oval(58,-34,8,7,'#c99a73');oval(60,-35,1.8,2.4,'#3b2a1f');
    polygon([[30,-52],[34,-66],[40,-50]],color);
    line([[20,-14],[28,-44],[34,-54]],mane,7);
    eye(44,-42);
  } else if(id==='ziege') {
    // Smaller and leaner: pale grey, two curved horns and a little beard.
    const color='#e9e4da';
    line([[-36,-8],[-44,-18]],color,5);
    for(const x of [-22,-10,14,24])line([[x,12],[x,42]],'#8b7b70',6);
    oval(-4,0,34,20,color);
    oval(30,-22,15,17,color);
    ctx.strokeStyle='#a08a6b';ctx.lineWidth=5;ctx.lineCap='round';
    for(const dx of [-4,4]){ctx.beginPath();ctx.moveTo(26+dx,-36);ctx.quadraticCurveTo(18+dx,-54,8+dx,-46);ctx.stroke();}
    oval(14,-30,9,4,color);oval(44,-30,8,4,color);
    polygon([[36,-8],[42,6],[46,-8]],'#cfc6b8');
    oval(40,-14,9,7,'#f2d6d0');
    eye(28,-26);eye(38,-26);
  } else {
    const color={kuh:'#f9f2df',schwein:'#eaa1a4',schaf:'#f7f0dc'}[id];
    for(const x of [-26,-12,17,30])line([[x,17],[x,45]],'#795b50',8);
    oval(-5,0,40,27,color);
    if(id==='schaf')for(let i=0;i<7;i++)oval(-34+i*10,-17+(i%2)*4,12,14,color);
    if(id==='kuh'){oval(-20,-7,11,12,'#49515b');oval(7,10,12,9,'#49515b');polygon([[25,-28],[25,-44],[34,-31]],'#d4b277');polygon([[47,-28],[52,-44],[55,-26]],'#d4b277');}
    oval(22,-22,13,7,color);oval(54,-22,12,7,color);oval(38,-9,22,25,id==='schaf'?'#8b7b70':color);
    if(id!=='schaf'){oval(40,4,17,11,'#e5a0a0');oval(34,4,2,3,'#795b50');oval(46,4,2,3,'#795b50');}
    eye(30,-16);eye(46,-16);
    if(id==='schwein'){ctx.strokeStyle='#ba737b';ctx.lineWidth=3;ctx.beginPath();ctx.arc(-47,-5,8,0,Math.PI*1.8);ctx.stroke();}
  }
  ctx.restore();
}
