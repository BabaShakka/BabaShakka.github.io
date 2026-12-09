/* Daphnee, living portrait — her real photos with a slow breathing drift, soft expression cross-fades,
   and a gentle pulse while she speaks. Used by the Railcar and BabaShakka Land (three.js CanvasTexture). */
(function(){
const BASE=(document.currentScript&&document.currentScript.src||location.href).replace(/[^/]*$/,'');
const FRAMES={smile:'media/daphnee/smile.jpg',giggle:'media/daphnee/giggle.jpg',suggest:'media/daphnee/suggest.jpg',ears:'media/daphnee/ears.jpg',hug:'media/daphnee/hug.jpg',proud:'media/daphnee/proud.jpg'};
const imgs={};for(const k in FRAMES){const i=new Image();i.crossOrigin='anonymous';i.src=BASE+FRAMES[k];imgs[k]=i;}
function create(w,h){
  const cv=document.createElement('canvas');cv.width=w||720;cv.height=h||900;const cx=cv.getContext('2d');
  let cur='smile',prev=null,fadeAt=0,level=0,cycle=null,t0=performance.now();
  const P={canvas:cv,texture:null,expr:'smile',
    set(e){if(!imgs[e]||e===cur)return;prev=cur;cur=e;P.expr=e;fadeAt=performance.now();},
    pulse(v){level=Math.max(level*0.6,Math.min(1,v||0));},
    cycle(list,ms){clearInterval(cycle);if(!list){cycle=null;return}let i=0;cycle=setInterval(()=>{i=(i+1)%list.length;P.set(list[i]);},ms||5200);},
    draw(){const now=performance.now(),t=(now-t0)/1000,W=cv.width,H=cv.height;
      cx.fillStyle='#1a0b2e';cx.fillRect(0,0,W,H);
      const breathe=1.04+0.025*Math.sin(t*0.45)+level*0.018,dx=Math.sin(t*0.21)*W*0.012,dy=Math.cos(t*0.17)*H*0.01-level*H*0.004;
      const paint=(k,a)=>{const im=imgs[k];if(!im||!im.complete||!im.naturalWidth)return;const s=Math.max(W/im.naturalWidth,H/im.naturalHeight)*breathe,iw=im.naturalWidth*s,ih=im.naturalHeight*s;
        cx.globalAlpha=a;cx.drawImage(im,(W-iw)/2+dx,(H-ih)*0.42+dy,iw,ih);cx.globalAlpha=1;};
      const k=Math.min(1,(now-fadeAt)/700);if(prev&&k<1)paint(prev,1);paint(cur,prev&&k<1?k*k*(3-2*k):1);
      const g=cx.createRadialGradient(W/2,H*0.45,Math.min(W,H)*0.35,W/2,H/2,Math.max(W,H)*0.75);g.addColorStop(0,'rgba(26,11,46,0)');g.addColorStop(1,'rgba(26,11,46,0.55)');cx.fillStyle=g;cx.fillRect(0,0,W,H);   // soft vignette
      level*=0.9;if(P.texture)P.texture.needsUpdate=true;}};
  (function loop(){P.draw();requestAnimationFrame(loop);})();
  return P;}
// follow an <audio> element: mouth-time pulse plus expression cues at given seconds
function follow(P,audio,cues){let an=null,buf=null;
  // only tap the sound when audio is already unlocked; otherwise she still moves on cue with a soft speaking pulse
  try{const C=window.AudioContext||window.webkitAudioContext;const ac=follow.ac||(follow.ac=new C());
    if(ac.state==='running'||audio.__src){if(!audio.__src){audio.__src=ac.createMediaElementSource(audio);audio.__src.connect(ac.destination);}an=ac.createAnalyser();an.fftSize=512;audio.__src.connect(an);buf=new Uint8Array(an.fftSize);}else ac.resume().catch(()=>{});}catch(e){}
  const step=()=>{if(audio.paused||audio.ended){P.cycle(follow.idle||null);return;}
    if(an){an.getByteTimeDomainData(buf);let e=0;for(const v of buf)e+=(v-128)*(v-128);P.pulse(Math.sqrt(e/buf.length)/28);}else P.pulse(0.35+0.3*Math.sin(performance.now()/70));
    const tt=audio.currentTime;let ex=null;for(const c of cues||[])if(tt>=c[0])ex=c[1];if(ex)P.set(ex);requestAnimationFrame(step);};
  P.cycle(null);requestAnimationFrame(step);}
window.DaphPortrait={create,follow,frames:FRAMES,base:BASE};
})();
