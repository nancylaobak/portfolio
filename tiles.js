// See-through magnetic tiles. Hover moves the light, drag to build, click to turn.
{
const c=document.querySelector('.tiles canvas'),box=c.parentNode,g=c.getContext('2d'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const DAY={r:'#e11f25',p:'#ec7391',y:'#ddc953',b:'#4aa4e1',l:'#c0dedf'},NIGHT={r:'#a3242a',p:'#a5546a',y:'#8f8340',b:'#35709a',l:'#4f6a6c'};
let W=0,H=0,L=70,T=[],held=null,mouse=null,lamp={x:0,y:0},quiet=0,touched=false,t0=performance.now();
const rnd=(a,b)=>a+Math.random()*(b-a),mid=p=>{let x=0,y=0;for(const q of p){x+=q[0];y+=q[1]}return p.map(q=>[q[0]-x/p.length,q[1]-y/p.length])};
// every straight edge is magnetic. edges of different lengths line up at a corner
const KIND={square:()=>mid([[0,0],[1,0],[1,1],[0,1]]),tri:()=>mid([[0,0],[1,0],[.5,.866]]),tall:()=>mid([[0,0],[1,0],[.5,1.75]]),corner:()=>mid([[0,0],[1,0],[0,1]]),
 fan:()=>{const p=[[0,0],[1,0]];for(let i=1;i<=10;i++)p.push([Math.cos(i*Math.PI/20),Math.sin(i*Math.PI/20)]);return p.map(q=>[q[0]-.42,q[1]-.42])}};
const SET=[['square','r'],['square','b'],['square','y'],['square','p'],['tri','b'],['tri','p'],['tri','y'],['tall','r'],['corner','l'],['corner','b'],['fan','y'],['fan','p'],['square','l'],['tri','r'],['tall','b'],['fan','l'],['corner','p'],['square','b']];
const at=(o,x=o.x,y=o.y,a=o.a)=>{const C=Math.cos(a),S=Math.sin(a);return o.p.map(q=>[x+(q[0]*C-q[1]*S)*L,y+(q[0]*S+q[1]*C)*L])};
const inside=(P,x,y)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[u,v]=P[j];if((b>y)!==(v>y)&&x<(u-a)*(y-b)/(v-b)+a)r=!r}return r};
const shrink=P=>{let x=0,y=0;for(const q of P){x+=q[0]/P.length;y+=q[1]/P.length}return P.map(q=>[x+(q[0]-x)*.93,y+(q[1]-y)*.93])};
const hit=(A,B)=>{for(const P of[A,B])for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],nx=b[1]-a[1],ny=a[0]-b[0];let a0=1e9,a1=-1e9,b0=1e9,b1=-1e9;for(const q of A){const d=q[0]*nx+q[1]*ny;a0=Math.min(a0,d);a1=Math.max(a1,d)}for(const q of B){const d=q[0]*nx+q[1]*ny;b0=Math.min(b0,d);b1=Math.max(b1,d)}if(a1<=b0||b1<=a0)return false}return true};
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const len=(p,i)=>{const a=p[i],b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])},slides=(q,j,o,i)=>{const d=(len(q.p,j)-len(o.p,i))/2*L;return Math.abs(d)<1?[0]:[d,-d]};
// the nearest way this tile could click onto another one
const pull=(o,x,y,a,reach)=>{let best=null;for(const q of T){if(q===o||Math.hypot(q.tx-x,q.ty-y)>L*2.6)continue;const Q=at(q,q.tx,q.ty,q.ta);
  for(const j of q.e){const u=Q[j],v=Q[(j+1)%Q.length],an=Math.atan2(v[1]-u[1],v[0]-u[0]),mx=(u[0]+v[0])/2,my=(u[1]+v[1])/2;
   for(const i of o.e){const s=o.p[i],e=o.p[(i+1)%o.p.length],A=an+Math.PI-Math.atan2(e[1]-s[1],e[0]-s[0]),da=wrap(A-a),lx=(s[0]+e[0])/2*L,ly=(s[1]+e[1])/2*L,C=Math.cos(A),S=Math.sin(A),ss=slides(q,j,o,i);
    for(const k of ss){const X=mx+Math.cos(an)*k-(lx*C-ly*S),Y=my+Math.sin(an)*k-(lx*S+ly*C),d=Math.hypot(X-x,Y-y)+Math.abs(da)*L*.28+(k?L*.06:0);
    if(d<reach&&(!best||d<best.d)){if(X<L*.5||Y<L*.5||X>W-L*.5||Y>H-L*.5)continue;const P=shrink(at(o,X,Y,A));if(!T.some(z=>z!==o&&Math.hypot(z.tx-X,z.ty-Y)<L*2.4&&hit(P,shrink(at(z,z.tx,z.ty,z.ta)))))best={d,x:X,y:Y,a:a+da,q}}}}}}return best};
const click=(o,q)=>{o.pop=1;q.pop=.7;const dx=q.tx-o.tx,dy=q.ty-o.ty,n=Math.hypot(dx,dy)||1;q.vx+=dx/n*2.2;q.vy+=dy/n*2.2};
const turn=o=>{const P=at(o,o.tx,o.ty,o.ta),m=(A,i)=>[(A[i][0]+A[(i+1)%A.length][0])/2,(A[i][1]+A[(i+1)%A.length][1])/2];
 for(const q of T)if(q!==o&&(o.mate===q||q.mate===o)){const Q=at(q,q.tx,q.ty,q.ta);for(const j of q.e){const u=Q[j],v=Q[(j+1)%Q.length],an=Math.atan2(v[1]-u[1],v[0]-u[0]),b=m(Q,j);
  for(const i of o.e){const a=m(P,i),w=P[i],z=P[(i+1)%P.length];if(Math.abs(wrap(Math.atan2(z[1]-w[1],z[0]-w[0])-an-Math.PI))>.05||!slides(q,j,o,i).some(k=>Math.hypot(a[0]-b[0]-Math.cos(an)*k,a[1]-b[1]-Math.sin(an)*k)<4))continue;
  const n=o.e.length,k=o.e.indexOf(i);
  for(let z=n-1;z>=0;z--){const f=o.e[(k+z)%n],s=o.p[f],e=o.p[(f+1)%o.p.length],A=an+Math.PI-Math.atan2(e[1]-s[1],e[0]-s[0]),lx=(s[0]+e[0])/2*L,ly=(s[1]+e[1])/2*L,C=Math.cos(A),S=Math.sin(A);
   for(const h of slides(q,j,o,f)){const X=b[0]+Math.cos(an)*h-(lx*C-ly*S),Y=b[1]+Math.sin(an)*h-(lx*S+ly*C),R=shrink(at(o,X,Y,A));
   if(T.some(t=>t!==o&&hit(R,shrink(at(t,t.tx,t.ty,t.ta)))))continue;let d=(A-o.ta)%(Math.PI*2);if(d<.05)d+=Math.PI*2;o.tx=X;o.ty=Y;o.ta+=d;o.pop=.8;q.pop=.5;return}}}}}
 o.ta+=o.p.length===4?Math.PI/4:Math.PI/6;o.pop=.8};
const loose=o=>!o.mate&&!T.some(q=>q.mate===o);
const deal=()=>{L=Math.max(54,Math.min(84,Math.sqrt(W*H)/8.2));const n=Math.min(SET.length,Math.max(10,Math.round(W*H/(L*L*4.6))));T=SET.slice(0,n).map(([k,col])=>{const p=KIND[k]();return{p,col,e:p.map((_,i)=>i).filter(i=>{const a=p[i],b=p[(i+1)%p.length];return Math.hypot(a[0]-b[0],a[1]-b[1])>.5}),x:W/2,y:H/2,a:0,vx:0,vy:0,va:0,up:0,pop:0,mate:null,s:rnd(0,9)}});
 const S=[];for(const o of T){let x,y,i=0;do{x=rnd(L*1.05,W-L*1.05);y=rnd(L*1.2,H-L*1.2)}while(S.some(q=>Math.hypot(q[0]-x,q[1]-y)<L*(1.35-i/1500))&&++i<900);S.push([x,y]);o.tx=x;o.ty=y;o.ta=rnd(-3,3);o.x=x+(x-W/2)*.25;o.y=y+(y-H/2)*.25;o.a=o.ta+rnd(-.6,.6)}};
const size=()=>{const d=Math.min(2,devicePixelRatio||1),w=box.clientWidth,h=box.clientHeight,first=!W;if(!w||!h)return;if(first||Math.abs(w-W)>40||Math.abs(h-H)>90){W=w;H=h;deal()}c.width=w*d;c.height=h*d;W=w;H=h;g.setTransform(d,0,0,d,0,0);if(first){lamp={x:W*.3,y:H*.3}}};
new ResizeObserver(size).observe(box);let seen=false;new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!seen){seen=true;setTimeout(show,2200);requestAnimationFrame(tick)}else seen=v}).observe(box);
const pos=e=>{const r=c.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}},over=(x,y)=>{for(let i=T.length-1;i>=0;i--)if(inside(at(T[i]),x,y))return T[i]};
c.addEventListener('pointerdown',e=>{const m=pos(e),o=over(m.x,m.y);mouse=m;quiet=0;if(!o)return;touched=true;c.setPointerCapture(e.pointerId);held={o,dx:o.x-m.x,dy:o.y-m.y,a:o.ta,m:0,on:null,off:false};T.push(...T.splice(T.indexOf(o),1))});
addEventListener('pointermove',e=>{const m=pos(e);if(held&&mouse)held.m+=Math.hypot(m.x-mouse.x,m.y-mouse.y);mouse=m;quiet=0});
const drop=e=>{if(held){const{o,on,off}=held;if(!off){held=null;turn(o);if(e.pointerType!=='mouse')mouse=null;return}if(on)o.mate=on.q;else{const s=pull(o,o.tx,o.ty,held.a,L*1.15);if(s){o.tx=s.x;o.ty=s.y;o.ta=s.a;o.mate=s.q;setTimeout(click,110,o,s.q)}}o.tx=Math.max(L*.7,Math.min(W-L*.7,o.tx));o.ty=Math.max(L*.7,Math.min(H-L*.7,o.ty));held=null}if(e.pointerType!=='mouse')mouse=null};
c.addEventListener('pointerup',drop);c.addEventListener('pointercancel',drop);document.addEventListener('pointerleave',()=>{if(!held)mouse=null});
c.addEventListener('touchstart',e=>{const r=c.getBoundingClientRect(),t=e.touches[0];if(over(t.clientX-r.left,t.clientY-r.top))e.preventDefault()},{passive:false});
// left alone, two of them find each other, which is the only hint
let shown=0;const show=()=>{if(touched||shown>=3||calm)return;let b=null;for(const o of T)if(loose(o)){const s=pull(o,o.tx,o.ty,o.ta,L*1.5);if(s&&(!b||s.d<b.s.d))b={o,s}}if(b){const{o,s}=b;o.tx=s.x;o.ty=s.y;o.ta=s.a;o.mate=s.q;o.slow=true;shown++}if(seen)setTimeout(show,3800)};
const shape=(P,r)=>{g.beginPath();const n=P.length,l=P[n-1];g.moveTo((l[0]+P[0][0])/2,(l[1]+P[0][1])/2);for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n];g.arcTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2,n>6&&i>1&&i<n-1?1:r)}g.closePath()};
let last=0;const tick=t=>{if(!W)return void(seen&&requestAnimationFrame(tick));const n=Math.min(3,Math.max(1,Math.round((t-last)/16.7)));last=t;quiet+=n;const sec=(t-t0)/1000;
 // the light follows the mouse. with no mouse, it wanders
 const lx=mouse?mouse.x:W*(.5+.38*Math.sin(sec*.31)),ly=mouse?mouse.y:H*(.5+.38*Math.cos(sec*.23)),lk=mouse?.16:calm?0:.02;lamp.x+=(lx-lamp.x)*lk*n;lamp.y+=(ly-lamp.y)*lk*n;
 if(held&&mouse&&!held.off&&held.m>5){held.off=true;const o=held.o;for(const q of T)if(q.mate===o)q.mate=null;o.mate=null}
 if(held&&mouse&&held.off){const o=held.o,x=mouse.x+held.dx,y=mouse.y+held.dy,s=pull(o,x,y,held.a,held.on?L*.95:L*.78);if(s){if(!held.on||held.on.q!==s.q||Math.hypot(held.on.x-s.x,held.on.y-s.y)>3)setTimeout(click,90,o,s.q);held.a=s.a;o.tx=s.x;o.ty=s.y;o.ta=s.a}else{o.tx=x;o.ty=y;o.ta=held.a}held.on=s}
 const top=mouse&&!held?over(mouse.x,mouse.y):null;c.style.cursor=held?'grabbing':top?'grab':'default';
 for(let i=0;i<n;i++)for(const o of T){const h=held&&held.off&&held.o===o;let gx=0,gy=0;
  // loose tiles lean toward whatever is close: the mouse, or the tile in your hand
  if(mouse&&!h&&loose(o)){const m=held?held.o:mouse,dx=m.x-o.x,dy=m.y-o.y,d=Math.hypot(dx,dy)||1,f=Math.max(0,1-d/(L*2.4));gx=dx/d*f*f*L*.3;gy=dy/d*f*f*L*.3;if(top===o)gx=gy=0}
  const k=h?(held.on?.2:.34):o.slow?.012:.07,v=h?(held.on?.62:.5):o.slow?.84:.74;
  o.vx=(o.vx+(o.tx+gx-o.x)*k)*v;o.vy=(o.vy+(o.ty+gy-o.y)*k)*v;o.va=(o.va+(o.ta-o.a)*(o.slow?.014:.1))*(o.slow?.84:.7);o.x+=o.vx;o.y+=o.vy;o.a+=o.va;
  if(o.slow&&Math.hypot(o.tx-o.x,o.ty-o.y)<2&&Math.abs(o.ta-o.a)<.03){o.slow=false;click(o,o.mate||o)}
  o.up+=((h&&!held.on?1:top===o?.55:0)-o.up)*.16;o.pop*=.86}
 const night=document.documentElement.classList.contains('night'),F=night?NIGHT:DAY,cs=getComputedStyle(document.documentElement);
 g.globalCompositeOperation='source-over';g.fillStyle=cs.getPropertyValue('--bg')||'#fff';g.fillRect(0,0,W,H);
 g.globalCompositeOperation=night?'screen':'multiply';const D=Math.hypot(W,H);
 const P=T.map(o=>at(o));
 T.forEach((o,i)=>{const dx=o.x-lamp.x,dy=o.y-lamp.y,d=Math.hypot(dx,dy)||1,s=Math.min(1,d/(D*.5))*L*.05+1.2+o.up*L*.09,x=dx/d*s*Math.min(1,d/20),y=dy/d*s*Math.min(1,d/20),z=1+o.pop*.05;shape(P[i].map(q=>[o.x+(q[0]-o.x)*z+x,o.y+(q[1]-o.y)*z+y]),L*.07);g.fillStyle=F[o.col];g.fill()});
 g.globalCompositeOperation='source-over';g.strokeStyle=night?'#d6cfc0':'#141414';g.lineJoin='round';
 T.forEach((o,i)=>{shape(P[i],L*.07);g.lineWidth=1.5+o.up*.5+o.pop*1.2;g.stroke()});
 if(seen)requestAnimationFrame(tick)};

}
