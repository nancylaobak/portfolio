// The paper. Two layers, each a small tile that repeats: fine grain, then short fibers like the mix in handmade paper.
const PAPER={grain:2,tile:220,fibers:150,length:13,width:.55,dark:9,curl:.5,sheet:620};
function paper(o,night){
 const S=2,rng=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7),ink=night?[255,246,228]:[58,46,28];
 const g=document.createElement('canvas');g.width=g.height=o.tile*S;const c=g.getContext('2d'),d=c.createImageData(g.width,g.height);
 for(let i=0;i<d.data.length;i+=4){const v=rng()+rng()-1;d.data[i]=ink[0];d.data[i+1]=ink[1];d.data[i+2]=ink[2];d.data[i+3]=Math.round(Math.max(0,v)*o.grain*2.55*3.2)}
 c.putImageData(d,0,0);
 const f=document.createElement('canvas');f.width=f.height=o.sheet*S;const x=f.getContext('2d');x.scale(S,S);x.lineCap='round';
 for(let i=0;i<o.fibers;i++){const px=rng()*o.sheet,py=rng()*o.sheet,a=rng()*Math.PI*2,l=o.length*(.35+rng()*1.1),b=(rng()-.5)*l*o.curl,dx=Math.cos(a)*l/2,dy=Math.sin(a)*l/2;
  x.strokeStyle=`rgba(${ink},${(o.dark/100*(.45+rng()*.75)*(night?.8:1)).toFixed(3)})`;x.lineWidth=o.width*(.6+rng()*.8);
  // drawn again across each edge, so the tile has no seam
  for(const ox of[-o.sheet,0,o.sheet])for(const oy of[-o.sheet,0,o.sheet]){x.beginPath();x.moveTo(px-dx+ox,py-dy+oy);x.quadraticCurveTo(px-dy/l*b*2+ox,py+dx/l*b*2+oy,px+dx+ox,py+dy+oy);x.stroke()}}
 return{grain:g,fibers:f}}
