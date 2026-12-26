// LinQ show: the buzzer light show and Daphnee's introductions. Original lights and sounds, drawn in the browser.
(function(){
const css=document.createElement('style');css.textContent=`
.lshow{position:fixed;inset:0;z-index:60;background:rgba(6,2,16,.0);pointer-events:none;display:grid;place-items:center;transition:background .35s}
.lshow.on{background:rgba(6,2,16,.86)}.lshow canvas{position:absolute;inset:0;width:100%;height:100%}
.lshow b{position:relative;font:400 clamp(34px,9vw,92px)/1.02 "Dela Gothic One",sans-serif;color:#fff;text-align:center;text-wrap:balance;opacity:0;transform:scale(1.25);transition:opacity .25s .55s,transform .5s .55s;padding:0 20px;text-shadow:0 0 40px #5b7bff}
.lshow.on b{opacity:1;transform:none}.lshow small{display:block;font:700 18px/1.4 "DM Sans",sans-serif;color:#ffc93c;margin-top:12px}
.dintro{position:fixed;inset:0;z-index:55;background:radial-gradient(90% 70% at 50% 20%,#4b1470,#12051f 70%);display:grid;align-content:center;justify-items:center;gap:20px;padding:24px;text-align:center}
.dintro video,.dintro img{width:min(52vw,230px);aspect-ratio:3/4;object-fit:cover;border-radius:20px;border:3px solid #ffc93c;box-shadow:0 0 60px #ff6b3566}
.dintro p{font:400 clamp(22px,4.6vw,38px)/1.25 "Dela Gothic One",sans-serif;max-width:22ch;min-height:5em;color:#fff;text-wrap:balance;margin:0}
.dintro .who{color:#ffc93c;font:700 16px "DM Sans",sans-serif}
@media(prefers-reduced-motion:reduce){.lshow canvas{display:none}}`;document.head.appendChild(css);
const base=(document.currentScript||{}).src?new URL('.',document.currentScript.src).href:'';
let ac=null;const audio=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();return ac}catch(e){return null}};
addEventListener('pointerup',audio,{passive:true});
function boom(){const a=audio();if(!a)return;const t=a.currentTime,out=a.createGain();out.gain.value=.5;out.connect(a.destination);
  const tone=(type,f0,f1,s,d,g)=>{const o=a.createOscillator(),v=a.createGain();o.type=type;o.frequency.setValueAtTime(f0,t+s);o.frequency.exponentialRampToValueAtTime(f1,t+s+d);v.gain.setValueAtTime(.0001,t+s);v.gain.exponentialRampToValueAtTime(g,t+s+.02);v.gain.exponentialRampToValueAtTime(.0001,t+s+d);o.connect(v).connect(out);o.start(t+s);o.stop(t+s+d+.05)};
  tone('sawtooth',900,70,0,.6,.22);tone('sine',110,38,.5,1.6,.9);tone('sine',55,41,.5,2.1,.7);[1.35,1.75,2.3,2.7].forEach((s,i)=>tone('sine',62,40,s,.28,i%2?.35:.5))}
function lights(label,sub,ms=3200){boom();const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const d=document.createElement('div');d.className='lshow';d.setAttribute('role','status');const cv=document.createElement('canvas'),b=document.createElement('b');b.textContent=label;if(sub){const s=document.createElement('small');s.textContent=sub;b.appendChild(s)}d.append(cv,b);document.body.appendChild(d);
  requestAnimationFrame(()=>d.classList.add('on'));
  if(!reduce){const x=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,N=12,t0=performance.now();(function f(n){const t=(n-t0)/1000;if(!d.isConnected)return;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
    const lock=Math.min(1,Math.max(0,(t-.1)/.55)),e=1-Math.pow(1-lock,3);
    for(let i=0;i<N;i++){const sx=W*(i+.5)/N,wild=sx+Math.sin(t*2.6+i*1.9)*W*.5,tx=wild+(W/2+(i-(N-1)/2)*W*.018*(1+.5*Math.sin(t*1.6))-wild)*e,ty=H*(1.05-.5*e),wd=W*(.05+.02*Math.sin(t+i)),g=x.createLinearGradient(sx,0,tx,ty),c=i%3==0?'255,201,60':i%3==1?'90,125,255':'150,70,255';
      g.addColorStop(0,`rgba(${c},.75)`);g.addColorStop(.7,`rgba(${c},.16)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.beginPath();x.moveTo(sx-3,0);x.lineTo(sx+3,0);x.lineTo(tx+wd,ty+H*.12);x.lineTo(tx-wd,ty+H*.12);x.fill()}
    const p=.5+.5*Math.sin(t*5),r=Math.min(W,H)*(.36+.03*p)*e;if(r>1){x.strokeStyle=`rgba(255,201,60,${.5+.3*p})`;x.lineWidth=5;x.beginPath();x.ellipse(W/2,H/2,r*1.25,r*.62,0,0,7);x.stroke()}
    requestAnimationFrame(f)})(t0)}
  return new Promise(r=>setTimeout(()=>{d.classList.remove('on');setTimeout(()=>{d.remove();r()},350)},ms))}
/* Daphnee's voice: a ready clip, then the app's voice for signed-in members, then the phone's own voice */
let cur=null;const auth=()=>{try{const s=JSON.parse(localStorage.getItem('fellowship')||'{}');return s.memberId?{'x-member':s.memberId,'x-token':s.token}:null}catch(e){return null}};
const hush=()=>{if(cur){try{cur.pause()}catch(e){}cur=null}try{speechSynthesis.cancel()}catch(e){}};
const play=src=>new Promise((ok,no)=>{const a=cur=new Audio(src);a.onended=()=>ok(true);a.onerror=()=>no();a.play().catch(no)});
const phone=text=>new Promise(ok=>{try{const u=new SpeechSynthesisUtterance(text);const v=speechSynthesis.getVoices().find(v=>/en/i.test(v.lang)&&/female|samantha|ava|aria|jenny|zira|karen/i.test(v.name));if(v)u.voice=v;u.rate=1;u.pitch=1.05;u.onend=()=>ok(true);u.onerror=()=>ok(false);speechSynthesis.speak(u)}catch(e){ok(false)}});
// Her show lines, recorded in Voice Four. A guest's name is on the screen in big letters; the recording calls for the noise.
const LINES={"Welcome to Baba LinQ, live from BabaShakka Land! I'm Daphnee De La Phoenix, your host tonight.": "g0", "Welcome to Baba LinQ, live from the City of Oneness! I'm Daphnee De La Phoenix, your host.": "g1", "Keeping score and checking every credit, the android with all the receipts: Twidget!": "g2", "Keeping you honest, the android with all the receipts: Twidget!": "g3", "And at the second podium, the android with all the receipts: Twidget!": "g4", "Two stars. One chain. First to hit the buzzer takes the light. Let's LinQ!": "g5", "At the first podium, make some noise for tonight's challenger!": "g6", "At the first podium, the Cultural Alchemist himself, make some noise for Baba Shakka!": "g7", "At the first podium, from the City of Oneness family, make some noise for Baba Shakka!": "g8", "And at the second podium, ready to connect anybody to anybody, it's Baba Shakka!": "g9"};
const clip=t=>{const n=LINES[t]||(/^At the first podium, from the City/.test(t)?'g10':/^And at the second podium, ready to connect/.test(t)?'g11':/^Taking the podiums tonight/.test(t)?'g12':null);return n&&(/github\.io$/.test(location.hostname)?'https://cityofoneness.com/':base+'../')+'daph/'+n+'.mp3'};
async function say(text,src){const rec=clip(text);text=text.replace(/LinQ/g,'Link');const max=new Promise(r=>setTimeout(r,9000));const go=async()=>{
  for(const u of [rec,src])if(u){try{return await play(u)}catch(e){}}
  const h=auth();if(h&&/cityofoneness\.com|localhost|127\./.test(location.hostname)){try{const r=await fetch('/api/daphnee/voice',{method:'POST',headers:{'content-type':'application/json',...h},body:JSON.stringify({text}),signal:AbortSignal.timeout(5000)});if(r.ok)return await play(URL.createObjectURL(await r.blob()))}catch(e){}}
  return phone(text)};await Promise.race([go(),max])}
// full-screen introductions; resolves when done or skipped
function intro(lines,{srcs=[],onSkip}={}){return new Promise(done=>{const d=document.createElement('div');d.className='dintro';d.innerHTML=`<video src="${base}../daphnee.mp4" poster="${base}../prod/daph-14-proud.jpg" muted autoplay loop playsinline></video><span class="who">Daphnee De La Phoenix, your host</span><p aria-live="polite"></p><button>Skip the introductions</button>`;document.body.appendChild(d);
  let off=false;const end=()=>{if(off)return;off=true;hush();d.remove();done()};d.querySelector('button').onclick=()=>{onSkip&&onSkip();end()};intro.stop=end;
  (async()=>{for(let i=0;i<lines.length&&!off;i++){d.querySelector('p').textContent=lines[i];await Promise.all([say(lines[i],srcs[i]),new Promise(r=>setTimeout(r,Math.max(1800,lines[i].length*48)))])}end()})()})}
/* DRONES, looped on the bar: 34 bars at 95 BPM, before the outro */
const LOOP=34*2.52595;
class Song{constructor(url){Object.assign(this,{url,on:true,vol:45,ac:null,src:null,buf:null,busy:false,open:true});try{Object.assign(this,JSON.parse(localStorage.getItem('linq-music'))||{})}catch(e){}}
  keep(){try{localStorage.setItem('linq-music',JSON.stringify({on:this.on,vol:this.vol}))}catch(e){}}
  mood(open=this.open,duck=this.duck){this.open=open;this.duck=duck;if(!this.ac)return;const t=this.ac.currentTime;this.lp.frequency.setTargetAtTime(open?18000:520,t,.25);this.g.gain.setTargetAtTime(this.on?.85*(this.vol/100)**1.6*(open?1:.75)*(duck?.3:1):0,t,.15)}
  async start(){if(this.busy)return;this.busy=true;try{if(!this.ac){const a=new (window.AudioContext||window.webkitAudioContext)();this.lp=a.createBiquadFilter();this.lp.type='lowpass';this.lp.frequency.value=18000;this.g=a.createGain();this.g.gain.value=0;this.lp.connect(this.g).connect(a.destination);this.ac=a}
    this.ac.resume();if(!this.buf){const r=await fetch(this.url);if(!r.ok)throw 0;const d=await r.arrayBuffer();this.buf=await new Promise((y,n)=>this.ac.decodeAudioData(d,y,n));const e=Math.round(LOOP*this.buf.sampleRate),k=Math.round(.006*this.buf.sampleRate);for(let c=0;c<this.buf.numberOfChannels;c++){const x=this.buf.getChannelData(c);for(let i=0;i<k;i++)x[e-1-i]*=i/k}}
    if(!this.src&&this.on){const b=this.ac.createBufferSource();b.buffer=this.buf;b.loop=true;b.loopStart=0;b.loopEnd=Math.min(LOOP,this.buf.duration);b.connect(this.lp);b.start();this.src=b}this.err=false;this.mood()}catch(e){this.err=true}this.busy=false}
  toggle(){if(this.src&&this.on){this.on=false;this.mood();setTimeout(()=>{if(!this.on)this.ac.suspend()},500)}else{this.on=true;return this.start()}}
  // tapping anywhere starts it (browsers need a tap); it pauses with the tab
  bind(btn,vol){const ui=()=>{btn.textContent=this.src&&this.on?'Pause music':'Play music';vol.value=this.vol};const first=e=>{if(e.target.closest&&e.target.closest('#'+btn.id))return;if(this.on&&!this.src)this.start().then(ui)};document.addEventListener('click',first);document.addEventListener('keydown',first);
    btn.addEventListener('click',async()=>{await this.toggle();this.keep();ui()});vol.addEventListener('input',()=>{this.vol=+vol.value;this.mood();this.keep()});document.addEventListener('visibilitychange',()=>{if(this.src)document.hidden||!this.on?this.ac.suspend():this.ac.resume()});ui()}}
window.LinqShow={lights,boom,intro,say,hush,Song};
})();
