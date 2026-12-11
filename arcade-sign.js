/* The Captain Tony's Arcade sign, drawn in the browser (no image file needed).
   window.ARCADE_SIGN is a picture URL the Land stall, the Railcar frame and the arcade cards all use. */
(function(){
const W=1280,H=880,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
x.fillStyle='#0b0716';x.fillRect(0,0,W,H);
for(let i=0;i<260;i++){const r=rnd()<0.75?1:2;x.fillStyle=['#ffffff','#e2bb65','#b967ff'][Math.floor(rnd()*3)];x.beginPath();x.arc(rnd()*W,rnd()*H,r,0,Math.PI*2);x.fill();}
// tractor beam
x.save();x.filter='blur(18px)';x.fillStyle='rgba(120,240,255,.35)';x.beginPath();x.moveTo(W/2-120,430);x.lineTo(W/2+120,430);x.lineTo(W/2+260,H);x.lineTo(W/2-260,H);x.closePath();x.fill();x.restore();
// saucer glow, dome, hull, lights, emitter
x.save();x.filter='blur(40px)';x.fillStyle='rgba(185,103,255,.6)';x.beginPath();x.ellipse(W/2,385,430,85,0,0,Math.PI*2);x.fill();x.restore();
const ell=(cx,cy,rx,ry,fill,stroke,lw)=>{x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,Math.PI*2);if(fill){x.fillStyle=fill;x.fill();}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw;x.stroke();}};
ell(W/2,300,170,85,'#8a5cff','#d9c6ff',4);ell(W/2,385,400,65,'#2a2238','#e2bb65',6);
x.fillStyle='#14101e';x.fillRect(W/2-404,368,808,34);
for(let i=0;i<17;i++){ell(W/2-370+i*46.25,385,9,9,i%2?'#e4322b':'#e2bb65');}
ell(W/2,440,110,20,'#7ff0ff');
// lettering
const glowText=(t,y,font,fill,glow)=>{x.font=font;x.textAlign='center';x.textBaseline='middle';x.save();x.shadowColor=glow;x.shadowBlur=24;x.fillStyle=fill;x.fillText(t,W/2,y);x.restore();x.fillStyle=fill;x.fillText(t,W/2,y);};
const big='900 150px "Big Shoulders Display", Impact, "Arial Black", sans-serif';
glowText("CAPTAIN TONY'S",100,big,'#ffd76a','#ffc850');
glowText('ARCADE',640,big,'#ffffff','#7ff0ff');
glowText('BEAM UP TO THE MOTHERSHIP',790,'800 44px Inter, "Arial Black", sans-serif','#e2bb65','#e2bb65');
let url='';try{url=c.toDataURL('image/jpeg',0.88);}catch(e){}
window.ARCADE_SIGN=url;
})();
