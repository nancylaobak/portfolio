// The paper. Three layers, each a tile that repeats: pulp (soft, uneven, with a slight surface), fine grain, then short fibers like the mix in handmade paper.
const PAPER={
 light:{pulp:2.5,psize:110,relief:3,rsize:5,grain:2.5,gsize:0.75,gmany:50,gsoft:0,geven:0,gclump:0,fibers:390,length:11,width:0.75,dark:4,curl:0.2,sunk:0.1,tile:220,sheet:620,slab:840},
 night:{pulp:3,psize:100,relief:2,rsize:5,grain:3.5,gsize:0.75,gmany:30,gsoft:0.1,geven:0.1,gclump:0.1,fibers:120,length:17,width:0.75,dark:6,curl:0.5,sunk:0.4,tile:220,sheet:620,slab:840}};
function paper(o,night){
 const S=2,rng=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(7),ink=night?[255,246,228]:[58,46,28];
 // pulp: big soft clouds for how the fiber settled, plus a finer bumpy surface lit from the upper left
 const lift=night?.22:.36,N=o.slab,noise=size=>{const G=Math.max(2,Math.round(N/size)),q=Array.from({length:G*G},rng),z=new Float32Array(N*N),e=t=>t*t*t*(t*(t*6-15)+10);for(let y=0;y<N;y++){const b=y*G/N|0,v=e(y*G/N-b),b2=(b+1)%G;for(let x=0;x<N;x++){const a=x*G/N|0,u=e(x*G/N-a),a2=(a+1)%G,t=q[b*G+a]+(q[b*G+a2]-q[b*G+a])*u,w=q[b2*G+a]+(q[b2*G+a2]-q[b2*G+a])*u;z[y*N+x]=t+(w-t)*v-.5}}return z};
 const c1=noise(o.psize),c2=noise(o.psize*.43),c3=noise(o.psize*.19),h1=noise(o.rsize),h2=noise(o.rsize*.5),h3=noise(o.rsize*2.3);
 const u=document.createElement('canvas');u.width=u.height=N;const uc=u.getContext('2d'),ud=uc.createImageData(N,N),H=i=>h1[i]+h2[i]*.45+h3[i]*1.3;
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,j=((y+1)%N)*N+(x+1)%N,cl=c1[i]+c2[i]*.6+c3[i]*.35,rl=(H(j)-H(i))*o.rsize*.35*(night?-1:1),a=(o.pulp*(lift+cl*1.1)+o.relief*(lift+rl))*2.55/2,k=i*4;ud.data[k]=ink[0];ud.data[k+1]=ink[1];ud.data[k+2]=ink[2];ud.data[k+3]=Math.max(0,Math.min(255,Math.round(a)))}
 uc.putImageData(ud,0,0);
 // grain: a grid of specks. size is how big each one is, many is how much of the grid has one
 const n=Math.round(o.tile/o.gsize),v=new Float32Array(n*n);for(let i=0;i<v.length;i++){const x=rng()+rng()-1+(o.gmany-50)/50;v[i]=x>0?Math.min(1,x*(1-o.geven)+.33*o.geven):0}
 const G=9,low=Array.from({length:G*G},rng),mix=(a,b,t)=>a+(b-a)*t*t*(3-2*t),cloud=(x,y)=>{x*=G/n;y*=G/n;const a=x|0,b=y|0,p=(i,j)=>low[(j%G)*G+i%G];return mix(mix(p(a,b),p(a+1,b),x-a),mix(p(a,b+1),p(a+1,b+1),x-a),y-b)};
 const s=document.createElement('canvas');s.width=s.height=n;const sc=s.getContext('2d'),d=sc.createImageData(n,n);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=v[y*n+x];if(o.gsoft){let m=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)m+=v[(y+j+n)%n*n+(x+i+n)%n];a+=(m/9-a)*o.gsoft}
  if(o.gclump)a*=1-o.gclump+o.gclump*Math.max(0,cloud(x,y)*3-.7);const k=(y*n+x)*4;d.data[k]=ink[0];d.data[k+1]=ink[1];d.data[k+2]=ink[2];d.data[k+3]=Math.min(255,Math.round(a*o.grain*8.16))}
 sc.putImageData(d,0,0);const g=document.createElement('canvas');g.width=g.height=o.tile*S;const c=g.getContext('2d');c.imageSmoothingEnabled=false;c.drawImage(s,0,0,g.width,g.height);
 // fibers
 const f=document.createElement('canvas');f.width=f.height=o.sheet*S;const x=f.getContext('2d');x.scale(S,S);x.lineCap='round';
 for(let i=0;i<o.fibers;i++){const px=rng()*o.sheet,py=rng()*o.sheet,a=rng()*Math.PI*2,l=o.length*(.35+rng()*1.1),b=(rng()-.5)*l*o.curl,dx=Math.cos(a)*l/2,dy=Math.sin(a)*l/2;
  const deep=rng()<o.sunk?.35+rng()*.65:0,al=o.dark/100*(.45+rng()*.75)*(night?.8:1),wd=o.width*(.6+rng()*.8);
  // some fibers lie deeper in the sheet: wider, softer and fainter
  const pass=deep?[[3.4,.16],[2.2,.2],[1.2,.24]].map(([w,f])=>[wd*(1+(w-1)*deep*1.3),al*f*(1.2-deep*.4)]):[[wd,al]];
  // drawn again across each edge, so the tile has no seam
  for(const ox of[-o.sheet,0,o.sheet])for(const oy of[-o.sheet,0,o.sheet]){x.beginPath();x.moveTo(px-dx+ox,py-dy+oy);x.quadraticCurveTo(px-dy/l*b*2+ox,py+dx/l*b*2+oy,px+dx+ox,py+dy+oy);for(const[w,f]of pass){x.lineWidth=w;x.strokeStyle=`rgba(${ink},${f.toFixed(3)})`;x.stroke()}}}
 return{grain:g,fibers:f,pulp:u}}
