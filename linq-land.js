// Baba LinQ on the big screen in BabaShakka Land: live open matches (or an exhibition), podiums, the buzzer light show, Daphnee's introductions, and DRONES over DIVINE.
(function(){
const L=window.LAND;if(!L)return;const {T,scene,renderer,SPOTS,camera,rig,APP_URL}=L,F=SPOTS.find(s=>s.id==='FEATURE'),C=SPOTS.find(s=>s.id==='SCREEN'); // the giant screen, and the community screen at eye level
if(!F||!F.mat)return;
const W=1280,H=720,cv=document.createElement('canvas');cv.width=W;cv.height=H;const x=cv.getContext('2d'),tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;
const FONT='"Dela Gothic One","Arial Black",sans-serif',BODY='"DM Sans",Inter,sans-serif';
{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=DM+Sans:wght@500;700&display=swap';document.head.appendChild(l);
 document.fonts&&Promise.all([document.fonts.load('40px "Dela Gothic One"'),document.fonts.load('700 30px "DM Sans"')]).then(()=>dirty=true).catch(()=>{});}
const logo=new Image();logo.onload=()=>dirty=true;logo.src='media/baba-linq.svg';
let m=null,waiting=0,dirty=true,demo=null,skew=0,shownKey='',line=0,lightT=-1,lightWho=0,dim=0,sound=false;
const daph=document.createElement('video');Object.assign(daph,{src:'media/daphnee-host.mp4',muted:true,loop:true,playsInline:true,preload:'none'});daph.setAttribute('playsinline','');

/* ---------- the screen ---------- */
const fit=(t,max,size,font=FONT,w='400')=>{do{x.font=`${w} ${size}px ${font}`;size-=2}while(x.measureText(t).width>max&&size>16)};
const wrap=(t,max)=>{const o=[];let l='';for(const w of t.split(' ')){if(x.measureText(l+' '+w).width>max&&l){o.push(l);l=w}else l=l?l+' '+w:w}o.push(l);return o};
const text=(t,cx,y,size,color='#fff',max=1180,font,w)=>{fit(t,max,size,font,w);x.fillStyle=color;x.textAlign='center';x.textBaseline='middle';x.fillText(t,cx,y)};
function bg(){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#c91a38');g.addColorStop(.75,'#4a0b1e');g.addColorStop(1,'#260713');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='rgba(38,7,19,.55)';for(let i=0;i<17;i++){const px=i*80+((i%2)*10);x.beginPath();x.arc(px,H-96,30,0,7);x.fill();x.beginPath();x.ellipse(px,H-6,50,66,0,0,7);x.fill()}}
function bar(){x.fillStyle='rgba(18,4,10,.88)';x.fillRect(0,0,W,104);x.textBaseline='middle';[0,1].forEach(i=>{const a=i?'right':'left',px=i?W-36:36,on=m.caller===i;x.textAlign=a;fit(m.names[i],380,40);x.textAlign=a;x.fillStyle=on?'#ffc93c':'#fff';x.fillText(m.names[i],px,38);x.font='400 34px '+FONT;x.fillText(String(m.pts[i]),px,80)});text('Baba LinQ',W/2,40,40,'#ffc93c');text(m.demo?'Exhibition match':'Link '+m.link,W/2,82,22,'#fff',300,BODY,'700')}
const left=()=>Math.max(0,Math.ceil((m.until-Date.now()-skew)/1000));
function paint(){
 bg();
 if(!m){if(logo.complete&&logo.naturalWidth)x.drawImage(logo,W/2-250,14,500,500*logo.naturalHeight/logo.naturalWidth);else text('Baba LinQ',W/2,190,170,'#ffc93c');text('Two stars. One chain. First to the buzzer.',W/2,440,42,'#fff',1100,BODY,'700');text(waiting?`${waiting} waiting at the podium`:'Tap the screen to play',W/2,520,46,'#ffc93c');tex.needsUpdate=true;return}
 bar();const mid=(W/2);
 if(m.st==='intro'){const v=daph.readyState>1;if(v){const vw=daph.videoWidth,vh=daph.videoHeight,s=Math.max(330/vw,440/vh);x.save();x.beginPath();x.rect(70,170,330,440);x.clip();x.drawImage(daph,70+(330-vw*s)/2,170+(440-vh*s)/2,vw*s,vh*s);x.restore();x.strokeStyle='#ffc93c';x.lineWidth=6;x.strokeRect(70,170,330,440)}
  const cx=v?830:mid;x.font='400 50px '+FONT;const ls=wrap(m.lines[Math.min(line,m.lines.length-1)]||'',v?800:1100);x.fillStyle='#fff';x.textAlign='center';ls.forEach((l,i)=>x.fillText(l,cx,390+(i-(ls.length-1)/2)*62));text('Daphnee De La Phoenix',v?235:mid,636,26,'#ffc93c',400,BODY,'700')}
 else if(m.st==='pick'){text('Contestants are picking',mid,300,64);text(m.names.map((n,i)=>m.locked[i]?`${n} is locked in`:`${n} is choosing`).join('   ·   '),mid,400,34,'#ffd9d0',1180,BODY,'700')}
 else if(m.st==='reveal')text(String(Math.max(1,Math.min(3,left()-1))),mid,380,330,'#ffc93c');
 else if(m.st==='over'){const w=m.left!=null?1-m.left:m.pts[0]>m.pts[1]?0:m.pts[1]>m.pts[0]?1:-1;text(w<0?'A tie':m.names[w],mid,290,120,'#ffc93c');text(w<0?'Respect to both':'wins Baba LinQ',mid,400,60);text(`${m.pts[0]} to ${m.pts[1]}`,mid,490,54)}
 else{const c=m.chain,sent=c&&c.conn.length+c.hops.length&&(c.busy||c.ref)||m.st==='result'&&(m.res.ref||m.path&&m.path.hops);
  if(!sent){text(m.picks[0],mid,220,86);text('to',mid,300,36,'#ffd9d0',200,BODY,'700');text(m.picks[1],mid,380,86);
   if(m.st==='think')text(String(left()),mid,520,130,left()<=10?'#ffc93c':'#fff');else text(m.st==='count'?`${m.names[m.caller]} takes the light`:m.st==='dare'?`${m.names[m.caller]} says ${m.n}. Challenge?`:m.st==='chain'?`${m.names[m.chain.who]} is laying out the chain`:m.res?m.res.msg:'',mid,520,48,'#ffc93c',1140)}
  else{const r=m.st==='result'?m.res.ref:null,names=r?r.names:m.st==='result'?[m.picks[0],...m.path.conn,m.picks[1]]:[m.picks[0],...c.conn,m.picks[1]],hops=r?r.hops:m.st==='result'?m.path.hops:c.hops,ref=r?r.ref:c&&c.ref,n=names.length+hops.length,h=Math.min(60,(m.st==='result'?400:500)/n);
   names.forEach((nm,i)=>{const y=136+h/2+i*2*h;x.fillStyle='#fff3ec';x.fillRect(240,y-h*.44,800,h*.88);text(nm,mid,y,h*.6,'#2a0711',760);if(hops[i]){const ok=ref&&ref.hops[i]?ref.hops[i].ok:null;text((ok===true?'✓ ':ok===false?'✗ ':'')+hops[i].v,mid,y+h,h*.5,ok===false?'#ffc93c':'#fff',900,BODY,'700')}});
   if(m.st==='result')text(m.res.who<0?'Nobody had it. Here is one way.':`${m.names[m.res.who]}  +${m.res.pts}`,mid,592,62,'#ffc93c')}}
 tex.needsUpdate=true}

/* ---------- podiums and the light rig ---------- */
const G=new T.Group();scene.add(G);const pods=[-1,1].map((s,i)=>{const g=new T.Group();g.position.set(s*2.75,0,-2.4);g.rotation.y=-s*.38;
  const b=new T.Mesh(new T.BoxGeometry(1.7,1.25,.7),new T.MeshStandardMaterial({color:0x7d0a20,roughness:.4,metalness:.3}));b.position.y=.62;const c=document.createElement('canvas');c.width=512;c.height=300;const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;
  const f=new T.Mesh(new T.PlaneGeometry(1.6,.94),new T.MeshBasicMaterial({map:t,toneMapped:false}));f.position.set(0,.64,.36);
  const buzz=new T.Mesh(new T.SphereGeometry(.2,20,12,0,7,0,1.57),new T.MeshStandardMaterial({color:0xffc93c,emissive:0xff6b00,emissiveIntensity:.5}));buzz.position.y=1.25;
  const ring=new T.Mesh(new T.RingGeometry(1.3,1.5,48),new T.MeshBasicMaterial({color:0xffc93c,transparent:true,opacity:.5,toneMapped:false}));ring.rotation.x=-1.5708;ring.position.set(0,.03,.2);g.add(b,f,buzz,ring);G.add(g);return{g,c,t,buzz,ring,x:s*2.75}});
function plates(){pods.forEach((p,i)=>{const k=p.c.getContext('2d');k.fillStyle='#160509';k.fillRect(0,0,512,300);k.fillStyle=m&&m.caller===i?'#ffc93c':'#fff';k.textAlign='center';k.textBaseline='middle';let s=78;do{k.font=`400 ${s}px ${FONT}`;s-=4}while(k.measureText(m?m.names[i]:'').width>470&&s>20);k.fillText(m?m.names[i]:'',256,100);k.font='400 110px '+FONT;k.fillText(m?String(m.pts[i]):'',256,218);p.t.needsUpdate=true})}
const beamMat=c=>new T.ShaderMaterial({uniforms:{c:{value:new T.Color(c)},a:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,vertexShader:'varying float h;void main(){h=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 c;uniform float a;varying float h;void main(){gl_FragColor=vec4(c*a*(.12+.88*h*h),1.);}'});
const beams=[],geo=new T.CylinderGeometry(.06,1.25,1,20,1,true);geo.translate(0,-.5,0);geo.rotateX(-1.5708); // points down +z once aimed
for(let i=0;i<14;i++){const mm=new T.Mesh(geo,beamMat([0x5a7dff,0xffc93c,0x9646ff][i%3])),a=(i-6.5)/6.5;mm.position.set(a*9,12.5-Math.abs(a)*2,-9.5+Math.abs(a)*3);mm.frustumCulled=false;mm.visible=false;G.add(mm);beams.push(mm)}
const lampsL=[];scene.traverse(o=>{if(o.isLight)lampsL.push([o,o.intensity])});const wall=window.__install;
const tv=new T.Vector3(),wv=new T.Vector3();
L.tick=(dt,t)=>{
 const on=!!m;G.visible=on;const e=lightT<0?99:t-lightT,big=e<5.2;const want=big?1:on?.35:0;dim+=(want-dim)*Math.min(1,dt*(big?7:2));
 lampsL.forEach(([o,v])=>o.intensity=v*(1-.88*dim));if(wall)wall.material.color.setScalar(1-.85*dim);renderer.toneMappingExposure=1-.86*dim;if(scene.fog)scene.fog.color.setRGB(.141*(1-dim),.086*(1-dim),.204*(1-dim));
 if(on){const lock=big?Math.min(1,Math.max(0,(e-.15)/.7)):0,k=1-Math.pow(1-lock,3),P=pods[lightWho];
  beams.forEach((b,i)=>{b.visible=true;const cl=i<9;wv.set(Math.sin(t*(big?2.4:.5)+i*1.7)*8,0,-4+Math.cos(t*(big?1.9:.4)+i)*5);if(cl)tv.set(P.x+Math.sin(t*2+i)*.3,0,-2.4);else tv.set((i-11)*1.6,3.4,-10.8);wv.lerp(tv,big?k:0);b.lookAt(wv);b.scale.set(1,1,b.position.distanceTo(wv)+1);b.material.uniforms.a.value=(big?.42+.12*Math.sin(t*5+i):.09)*Math.min(1,dim*2)});
  pods.forEach((p,i)=>{const hit=m.caller===i;p.buzz.material.emissiveIntensity=hit?2.2+Math.sin(t*8):.5;p.ring.material.opacity=hit?.75+.2*Math.sin(t*5):.35;p.ring.scale.setScalar(hit&&big?1+.12*Math.sin(t*5):1)})}
 if(m&&(m.st==='intro'||['think','reveal'].includes(m.st)&&Math.floor(t*4)!==L._q)){L._q=Math.floor(t*4);dirty=true}
 if(dirty){dirty=false;paint();plates()}
 if(F.mat.map!==tex&&holding()){F.mat.map=tex;F.mat.toneMapped=false;F.mat.needsUpdate=true;F.fit(W,H)}
 if(on&&C&&C.mat.map!==tex){C.mat.map=tex;C.mat.toneMapped=false;C.mat.needsUpdate=true;C.fit(W,H)}};
const release=()=>{if(!C)return;C.mat.toneMapped=true;L.showOn(C,C.live||null)};
// a live match always takes the big screen; between matches a host's recent item comes first, then Baba LinQ
const fresh=()=>F.live&&Date.now()-(F.live.at||0)<12*3600e3;   // something a host put up in the last 12 hours
const holding=()=>!!m||!fresh();let held=true;
setInterval(()=>{const h=holding();if(held&&!h&&F.live){F.mat.toneMapped=true;L.showOn(F,F.live)};held=h},700);

/* ---------- DRONES over DIVINE ---------- */
const divine=L.divine,btn=document.getElementById('divineBtn'),drones=new Audio('media/drones.mp3');drones.preload='none';const LOOP=34*2.52595;drones.addEventListener('timeupdate',()=>{if(drones.currentTime>LOOP-.12)drones.currentTime-=LOOP-.12});drones.addEventListener('ended',()=>{drones.currentTime=0;drones.play().catch(()=>{})});
let back=false,fadeT=null;const vol=(a,to,ms,then)=>{const f=a.volume,t0=performance.now();clearInterval(fadeT);fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);a.volume=Math.max(0,Math.min(1,f+(to-f)*k));if(k===1){clearInterval(fadeT);then&&then()}},40)};
const label=()=>{const p=!drones.paused;btn.setAttribute('aria-pressed',p);btn.textContent=p?'❚❚ DRONES':'▶ Play DRONES'};
const quiet=()=>divine.paused&&L.legacy.paused;
function musicIn(){if(!sound&&quiet()){label();return}sound=true;back=true;const go=()=>{divine.pause();try{L.legacy.pause()}catch(e){}divine.volume=1;drones.volume=.5;drones.play().then(label).catch(label)};if(!divine.paused)vol(divine,0,700,go);else go()}
function musicOut(){if(!drones.paused)vol(drones,0,1200,()=>{drones.pause();drones.currentTime=0;if(back)divine.play().then(()=>L.setD(true)).catch(()=>L.setD(false));back=false});L.setD(false)}
btn.addEventListener('click',e=>{if(!m)return;e.stopImmediatePropagation();if(drones.paused){sound=true;back=true;divine.pause();drones.volume=.5;drones.play().then(label).catch(label)}else{sound=false;back=false;drones.pause();LinqShow.hush();label()}},true);
const duck=d=>{if(!drones.paused)drones.volume=d?.16:.5};

/* ---------- following the match ---------- */
const note=document.createElement('div');note.className='linqnote';note.hidden=true;note.innerHTML='<b></b><button class="btn">Take me to the screen</button><button class="btn">Not now</button>';document.body.appendChild(note);
const st=document.createElement('style');st.textContent='.linqnote{position:fixed;left:50%;bottom:86px;transform:translateX(-50%);z-index:6;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;width:max-content;max-width:calc(100vw - 24px);background:#5b0a1c;border:2px solid #ffc93c;border-radius:14px;padding:12px 16px;color:#fff}.linqnote[hidden]{display:none}';document.head.appendChild(st);
note.children[1].onclick=()=>{note.hidden=true;stand();if(m&&drones.paused){sound=true;musicIn()}};note.children[2].onclick=()=>{note.hidden=true};
const stand=()=>L.view(0,innerWidth<innerHeight?6.2:4.2,0,.13);
async function speak(){const id=m.id;daph.play().catch(()=>{});duck(true);for(line=0;line<m.lines.length;line++){dirty=true;const l=m.lines[line];await Promise.all([sound?LinqShow.say(l,m.demo?null:`${APP_URL}/api/linq/voice/${id}/${line}`):0,new Promise(r=>setTimeout(r,Math.max(2000,l.length*46)))]);if(!m||m.id!==id||m.st!=='intro')break}LinqShow.hush();duck(false);daph.pause()}
function set(n){const k=n?n.id+n.st+n.at+n.rev:'';if(k===shownKey)return;shownKey=k;const o=m,first=n&&(!o||o.id!==n.id),step=n&&(first||o.st!==n.st||o.at!==n.at);m=n;dirty=true;
 if(n&&n.now)skew=n.now-Date.now();if(n&&n.demo)skew=0;
 if(first){line=0;if(!o)musicIn();if(!n.demo){note.children[0].textContent=`Baba LinQ is live: ${n.names[0]} against ${n.names[1]}`;note.hidden=false}}
 if(step&&n.st==='intro')speak();if(step&&n.st==='count'){lightWho=n.caller;lightT=L.clock.elapsedTime;if(sound)LinqShow.boom()}
 if(!n&&o){release();musicOut();note.hidden=true}}
async function poll(){if(demo||document.hidden)return;try{const s=await fetch(APP_URL+'/api/linq/stage',{cache:'no-store'}).then(r=>r.ok?r.json():Promise.reject());if(demo)return;if(waiting!==s.waiting){waiting=s.waiting;dirty=true}set(s.match)}catch(e){}}
(function loop(){poll().finally(()=>setTimeout(loop,m?1000:3000))})();

/* ---------- the exhibition: a scripted match anyone can watch ---------- */
async function exhibition(){if(demo)return;demo={};sound=true;stand();const w=s=>new Promise(r=>setTimeout(r,s*1000)),b={id:'exh'+Date.now(),demo:true,rev:0,link:1,names:['Baba Shakka','Twidget'],pts:[0,0],picks:['',''],locked:[false,false],caller:null,res:null,chain:null,
  lines:["Welcome to Baba LinQ, live from BabaShakka Land! I'm Daphnee De La Phoenix, your host tonight.","At the first podium, the Cultural Alchemist himself, make some noise for Baba Shakka!","And at the second podium, the android with all the receipts: Twidget!","Two stars. One chain. First to hit the buzzer takes the light. Let's LinQ!"]};
 const go=(s,sec,o={})=>{Object.assign(b,o,{st:s,at:Date.now(),until:Date.now()+sec*1000,rev:b.rev+1});set({...b})};
 let conn=['Denzel Washington','Mark Wahlberg'];let hops=[{t:'Movie',v:'Man on Fire'},{t:'Movie',v:'2 Guns'},{t:'Movie',v:'The Big Hit'}];const PROMO=/[?&]promo=1/.test(location.search);if(PROMO){conn=['Your Connector','Their Connector'];hops=[{t:'Movie',v:'A movie you both love'},{t:'TV',v:'A show the family binged'},{t:'Movie',v:'A classic from back when'}]} // promo cut: no performers' names
 const ok={ok:true,hops:hops.map(()=>({ok:true}))};
 go('intro',60);const t0=Date.now();while(line<b.lines.length-1||Date.now()-t0<9000)await w(.3);await w(3.6);
 go('pick',4);await w(1.4);b.locked=[true,false];go('pick',2);await w(1.4);b.locked=[true,true];b.picks=PROMO?['Your Star','Their Star']:['Dakota Fanning','Lou Diamond Phillips'];go('reveal',4);await w(3.6);go('think',90);await w(4.5);
 go('count',20,{caller:0});await w(5.2);go('dare',20,{n:2});await w(3);go('chain',60,{chain:{who:0,n:2,conn,hops,busy:true,ref:null}});await w(4);b.chain={...b.chain,ref:ok};go('chain',60);await w(2.6);
 go('result',10,{pts:[40,0],res:{who:0,pts:40,msg:'',ref:{names:[b.picks[0],...conn,b.picks[1]],hops,ref:ok}}});await w(5.5);go('over',9);await w(6);demo=null;set(null)}

{const b=document.createElement('button');b.textContent='★ Baba LinQ';b.style.cssText='background:#c91a38;border-color:#ffc93c;color:#fff';b.onclick=()=>{L.showCard()};btn.before(b)}
/* tapping the big screen */
window.LinqLand={exhibition,stand,get match(){return m},
 card(sp,media,acts,link){if(!L.force&&!(sp.id==='FEATURE'&&holding()||sp.id==='SCREEN'&&m))return false;const $=i=>document.getElementById(i);$('cTag').textContent=m?'Live now':'Free to play · prototype';$('cTitle').textContent='Baba LinQ';$('cSub').textContent=m?`${m.names[0]} against ${m.names[1]}`:'The live link game show';
  const i=document.createElement('img');i.src='media/linq-poster.jpg';i.alt='Baba LinQ: two stars, one chain, first to the buzzer';media.appendChild(i);
  $('cText').textContent='Connect two stars through movies, TV, family or music. Hit the buzzer first and prove your chain. Open matches play right here on the big screen. Baba LinQ™ © 2026 Shakka Siuung Hasberry, Life Matters Entertainment.';
  if(F.live&&F.live.url&&!m)link('Host’s earlier link',F.live.url);link('Play Twidget',APP_URL+'/linq/');link('Find an opponent',APP_URL+'/linq/online.html?go=queue');if(!m){const b=document.createElement('button');b.className='btn';b.textContent='Watch the exhibition';b.onclick=()=>{$('cClose').click();exhibition()};acts.appendChild(b)}return true}};
if(/^#(linq|feature)$/i.test(location.hash))setTimeout(stand,600);
if(/[?&]show=linq/.test(location.search))setTimeout(exhibition,900);
})();
