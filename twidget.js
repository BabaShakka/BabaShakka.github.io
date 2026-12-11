/* Twidget: the City of Oneness android. Proprietary character of BTCLE / Baba Shakka.
   Every avatar in BabaShakka Land, the Railcar and Captain Tony's Arcade is built from this one design:
   Twidget.create(THREE, {body, trim, eyes, name}) returns a THREE.Group with .update(t) and .wave().
   Draft 1: shapes and colours are placeholders until Pharaoh's art and animation set the final look. */
(function(){
function eyeCanvas(color){
  const c=document.createElement('canvas');c.width=256;c.height=128;return {c,x:c.getContext('2d'),color};
}
function paintEyes(e,open,look){
  const x=e.x,w=256,h=128;x.fillStyle='#05040a';x.fillRect(0,0,w,h);
  x.fillStyle=e.color;x.shadowColor=e.color;x.shadowBlur=18;
  const eh=Math.max(6,46*open),ox=look*14;
  for(const cx of[82,174]){const ex=cx+ox-22,ey=64-eh/2;x.beginPath();
    if(x.roundRect)x.roundRect(ex,ey,44,eh,Math.min(16,eh/2));else x.rect(ex,ey,44,eh);x.fill();}
  x.shadowBlur=0;
}
function create(T,o={}){
  const body=o.body??0x6a22c8,trim=o.trim??0xe2bb65,glowC=o.eyes||'#7ff0ff',accent=o.accent??0xe4322b;
  const M=(c,p={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.35,metalness:.55},p));
  const g=new T.Group();g.name=o.name||'Twidget';
  const rig=new T.Group();g.add(rig);                       // everything that hovers and bobs
  // hover ring instead of legs: Twidget floats
  const ring=new T.Mesh(new T.TorusGeometry(0.32,0.05,12,40),new T.MeshStandardMaterial({color:0x7ff0ff,emissive:0x39d0e0,emissiveIntensity:1.4,roughness:.2}));
  ring.rotation.x=Math.PI/2;ring.position.y=0.18;rig.add(ring);
  const glow=new T.Mesh(new T.CircleGeometry(0.42,32),new T.MeshBasicMaterial({color:0x7ff0ff,transparent:true,opacity:.28,depthWrite:false}));
  glow.rotation.x=-Math.PI/2;glow.position.y=0.01;g.add(glow);
  // torso: a rounded capsule with a gold chest core
  const torso=new T.Mesh(new T.CapsuleGeometry(0.27,0.38,8,20),M(body));torso.position.y=0.72;rig.add(torso);
  const belt=new T.Mesh(new T.TorusGeometry(0.275,0.035,10,40),M(trim,{metalness:1,roughness:.25}));belt.rotation.x=Math.PI/2;belt.position.y=0.56;rig.add(belt);
  const core=new T.Mesh(new T.CircleGeometry(0.09,32),new T.MeshStandardMaterial({color:trim,emissive:trim,emissiveIntensity:.8}));core.position.set(0,0.82,0.272);rig.add(core);
  const coreRing=new T.Mesh(new T.RingGeometry(0.1,0.125,32),M(accent,{emissive:accent,emissiveIntensity:.4}));coreRing.position.set(0,0.82,0.271);rig.add(coreRing);
  // head: soft cube with a black visor; the eyes are a live screen so Twidget can blink, look and emote
  const head=new T.Group();head.position.y=1.28;rig.add(head);
  const skull=new T.Mesh(new T.SphereGeometry(0.3,32,20),M(body));skull.scale.set(1.15,0.92,1);head.add(skull);
  const e=eyeCanvas(glowC);paintEyes(e,1,0);const et=new T.CanvasTexture(e.c);if('encoding' in et)et.encoding=T.sRGBEncoding;
  const visor=new T.Mesh(new T.SphereGeometry(0.302,32,16,Math.PI/2-0.95,1.9,1.05,0.95),new T.MeshBasicMaterial({map:et,toneMapped:false}));visor.scale.set(1.15,0.92,1);head.add(visor);
  for(const s of[-1,1]){const ear=new T.Mesh(new T.CylinderGeometry(0.07,0.07,0.06,20),M(trim,{metalness:1,roughness:.25}));ear.rotation.z=Math.PI/2;ear.position.set(s*0.35,0,0);head.add(ear);}
  const ant=new T.Mesh(new T.CylinderGeometry(0.012,0.012,0.22,8),M(trim,{metalness:1}));ant.position.y=0.36;head.add(ant);
  const tip=new T.Mesh(new T.SphereGeometry(0.045,16,10),new T.MeshStandardMaterial({color:accent,emissive:accent,emissiveIntensity:1.6}));tip.position.y=0.48;head.add(tip);
  // arms: shoulder balls, capsule arms, glowing hands
  const arms=[];
  for(const s of[-1,1]){const sh=new T.Group();sh.position.set(s*0.34,0.98,0);rig.add(sh);
    const ball=new T.Mesh(new T.SphereGeometry(0.075,16,10),M(trim,{metalness:1,roughness:.25}));sh.add(ball);
    const arm=new T.Mesh(new T.CapsuleGeometry(0.055,0.3,6,12),M(body));arm.position.y=-0.22;sh.add(arm);
    const hand=new T.Mesh(new T.SphereGeometry(0.07,16,10),new T.MeshStandardMaterial({color:0xffffff,emissive:0x7ff0ff,emissiveIntensity:.35,roughness:.3}));hand.position.y=-0.43;sh.add(hand);
    sh.rotation.z=s*0.12;arms.push(sh);}
  let blinkAt=1.5,waveUntil=0,lastOpen=1,lastLook=0;
  g.wave=()=>{waveUntil=performance.now()/1000+2.2;};
  g.update=t=>{
    rig.position.y=0.06+Math.sin(t*1.8)*0.04;ring.rotation.z=t*1.5;glow.material.opacity=.22+Math.sin(t*1.8)*.06;
    core.material.emissiveIntensity=.7+Math.sin(t*3)*.3;tip.material.emissiveIntensity=1.2+Math.sin(t*6)*.6;
    head.rotation.y=Math.sin(t*0.6)*0.25;head.rotation.z=Math.sin(t*0.9)*0.04;
    let open=1;if(t>blinkAt){const k=(t-blinkAt)/0.16;open=k<1?Math.abs(1-2*k):1;if(k>=1)blinkAt=t+2+Math.random()*3;}
    const look=Math.sin(t*0.6)*-0.8;if(Math.abs(open-lastOpen)>0.04||Math.abs(look-lastLook)>0.05){paintEyes(e,open,look);et.needsUpdate=true;lastOpen=open;lastLook=look;}
    const waving=t<waveUntil;arms[1].rotation.z=waving?-2.5+Math.sin(t*12)*0.35:0.12+Math.sin(t*1.8)*0.05;arms[0].rotation.z=-0.12-Math.sin(t*1.8)*0.05;
  };
  return g;
}
window.Twidget={create};
})();
