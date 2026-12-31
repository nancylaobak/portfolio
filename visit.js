// A small visit log: which pages, in what order, for how long. The helper adds the IP address. No cookies, no names, nothing typed.
(()=>{if(!/^https?:$/.test(location.protocol)||navigator.webdriver)return;
let mine=false;try{const q=new URLSearchParams(location.search);if(q.has('mine'))localStorage.setItem('mine',1);mine=!!localStorage.getItem('mine')}catch{}if(mine)return;
const T='https://fortune-teller.sillynancy.workers.dev/visit',now=()=>Date.now(),short=s=>String(s).replace(/\s+/g,' ').trim().slice(0,60);
const page=()=>{const p=location.pathname.replace(/^\/portfolio(?=\/)/,'').replace(/index\.html$/,'').replace(/^\/+|\/+$/g,'').replace(/\.html$/,'');return p==='2027'?'play-2027':p?p+(p==='old'&&location.hash.length>1?location.hash:''):(location.hash.slice(1)||'home')};
let v;try{v=JSON.parse(sessionStorage.getItem('visit'))}catch{}
if(!v||!v.id||now()-v.last>18e5){let ref='';try{const r=new URL(document.referrer);if(r.host!==location.host)ref=r.host}catch{}v={id:crypto.randomUUID(),at:now(),ref,s:[],last:now()};if(/[?&]s\b/.test(location.search))ref||(v.ref='a shared 2027 picture')}
let mark=now(),seen=document.visibilityState==='visible',sent='',leaving=0;
const time=()=>{const l=v.s[v.s.length-1];if(l&&seen)l[1]+=Math.min(now()-mark,18e5);mark=now();v.last=now()},save=()=>{try{sessionStorage.setItem('visit',JSON.stringify(v))}catch{}};
const add=n=>{time();n=short(n);const l=v.s[v.s.length-1];if(!n||l&&l[0]===n||v.s.length>=60)return;v.s.push([n,0]);save()};
const send=()=>{time();save();if(now()<leaving)return;const k=v.s.map(x=>x[0]).join()+Math.floor(v.s.reduce((n,x)=>n+x[1],0)/6e4);if(k===sent)return;sent=k;
 fetch(T,{method:'POST',keepalive:true,headers:{'content-type':'text/plain'},body:JSON.stringify({id:v.id,at:v.at,ref:v.ref,w:innerWidth<700?1:0,s:v.s.map(([n,ms])=>[n,Math.round(ms/1000)])})}).catch(()=>{})};
add(page());addEventListener('hashchange',()=>add(page()));window.visitStep=add;
// a link to another page here carries the visit along, so it isn't sent twice
document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;let u;try{u=new URL(a.href)}catch{return}const same=u.host===location.host;
 if(same&&!/\.(pdf|png|jpg)$/i.test(u.pathname)&&!a.hasAttribute('download')&&a.target!=='_blank'){if(u.pathname!==location.pathname)leaving=now()+2500}
 else if(!same||/\.pdf$/i.test(u.pathname))add('> '+(u.protocol==='mailto:'?'email':u.protocol==='sms:'?'text a friend':/\.pdf$/i.test(u.pathname)?'resume':u.host.replace(/^www\./,'')))},true);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'){send();seen=false}else{mark=now();seen=true}});addEventListener('pagehide',send);addEventListener('pageshow',()=>{leaving=0})})();
