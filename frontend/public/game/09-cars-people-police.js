// ---------- cars with names, traffic, people, police ----------
function label(text,bg,fg,w=1.7){const t=canvasTex(512,128,c=>{c.fillStyle=bg;c.fillRect(0,0,512,128);c.strokeStyle='#ffd766';c.lineWidth=8;c.strokeRect(4,4,504,120);line(c,text,256,66,70,fg,470)});
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthWrite:false}));s.scale.set(w,w/4,1);return s}
function plate(text,sub,bg,fg){return canvasTex(512,192,c=>{c.fillStyle=bg;c.fillRect(0,0,512,192);c.strokeStyle=fg;c.lineWidth=8;c.strokeRect(6,6,500,180);line(c,text,256,sub?74:96,90,fg,480);if(sub)line(c,sub,256,152,44,fg,470)})}
// name painted on both sides and the back
function carName(v,title,y,half,back,bg='#f4f1e8',fg='#8a1c10'){v.title=v.base=title;v.plates=[];v.bg=bg;v.fg=fg;const num='MP 08 · '+(1001+V.indexOf(v)*111);v.num=num;
 const m=new THREE.MeshBasicMaterial({map:plate(title,num,bg,fg)});v.pm=m;
 for(const d of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(.9,.34),m);q.position.set(0,y,d*half);q.rotation.y=d>0?0:Math.PI;v.g.add(q)}
 const q=new THREE.Mesh(new THREE.PlaneGeometry(.72,.27),m);q.position.set(back,y,0);q.rotation.y=back>0?Math.PI/2:-Math.PI/2;v.g.add(q)}
function rename(v,title){v.title=title;const t=plate(title,v.num,v.bg,v.fg);t.encoding=THREE.sRGBEncoding;v.pm.map=t;v.pm.needsUpdate=true}
function makeCar(x,z,ry,col,style,title,max=26){const g=new THREE.Group();g.position.set(x,-.6,z);g.rotation.y=ry;S.add(g);
 const suv=style==='suv',h=suv?.62:.5;
 box(2.5,h,1.3,col,0,.35+h/2,0,g);box(suv?1.55:1.15,suv?.6:.46,1.24,col,suv?-.35:-.2,.35+h+(suv?.3:.23),0,g);
 box(suv?1.4:1,suv?.34:.28,1.27,0x2a3a4a,suv?-.35:-.2,.35+h+(suv?.32:.24),0,g);box(.04,.3,1.1,0x6a8aa0,suv?.43:.39,.35+h+.24,0,g);
 for(const a of[-.82,.82])for(const d of[-.66,.66]){cyl(.31,.31,.24,0x141416,a,.31,d,g).rotation.x=Math.PI/2;cyl(.15,.15,.26,0xc8c8cc,a,.31,d,g).rotation.x=Math.PI/2}
 for(const d of[-.45,.45]){box(.05,.14,.26,0xfff2b0,1.26,.35+h*.6,d,g);box(.05,.14,.22,0xc01818,-1.26,.35+h*.6,d,g)}
 box(.08,.18,1.3,0x222226,1.29,.42,0,g);box(.08,.18,1.3,0x222226,-1.29,.42,0,g);
 const v={g,name:'car',f:1,L:1.05,r:.85,max,hide:true,v:0};V.push(v);carName(v,title,.35+h*.6,.657,-1.34);return v}
V.forEach(v=>{if(v.name==='jeep')carName(v,'शेर 4×4',1.02,.96,1.45,'#111114','#ffd766')});
V.forEach(v=>{if(v.name==='tractor')carName(v,'किसान राजा',1.25,.72,1.3,'#1f4fa8','#ffffff')});
['रफ़्तार','बिजली','तूफ़ान'].forEach((n,i)=>{const v=V.filter(o=>o.name==='bike')[i];if(v){carName(v,n,.8,.2,-.9,'#111114','#ffd766');v.g.children.slice(-3).forEach(q=>q.scale.setScalar(.55))}});
makeCar(-240,37.6,Math.PI,0xf2f0ea,'suv','महाराजा SUV');
makeCar(-356,49,0,0xb01c2c,'hatch','मानपुरा रानी',24);
makeCar(-356,39,Math.PI,0x1f5ab0,'hatch','नीलकंठ GT',34);
makeCar(9,35.5,0,0xe8a810,'suv','देसी टाइगर');
// cars that drive by themselves on the main road, keeping left
const ROAD=LANES[0].p.filter(q=>q[0]>=-500&&q[0]<=120),SEG=ROAD.slice(1).map((q,i)=>Math.hypot(q[0]-ROAD[i][0],q[1]-ROAD[i][1])),RL=SEG.reduce((a,b)=>a+b,0);
function onRoad(d){const fwd=d%(2*RL)<RL;let u=d%(2*RL);u=fwd?u:2*RL-u;let i=0;while(i<SEG.length-1&&u>SEG[i])u-=SEG[i++];const a=ROAD[i],b=ROAD[i+1],f=clamp(u/SEG[i],0,1),s=fwd?1:-1,dx=(b[0]-a[0])/SEG[i]*s,dz=(b[1]-a[1])/SEG[i]*s;
 return{x:a[0]+(b[0]-a[0])*f+dz*1.8,z:a[1]+(b[1]-a[1])*f-dx*1.8,yaw:Math.atan2(-dz,dx)}}
[[60,0x2f7a3a,'suv','हरियाली'],[210,0xc8501a,'hatch','केसरी'],[430,0x6a2a7a,'hatch','सपना एक्सप्रेस'],[640,0x333338,'suv','काला घोड़ा']].forEach(([d,c,st,n])=>{const q=onRoad(d),v=makeCar(q.x,q.z,q.yaw,c,st,n);v.auto={d}});
function traffic(dt){for(const v of V){if(!v.auto||v===ride)continue;const p=v.g.position,q=onRoad(v.auto.d),fx=Math.cos(v.g.rotation.y),fz=-Math.sin(v.g.rotation.y);
 const ahead=(x,z)=>{const a=(x-p.x)*fx+(z-p.z)*fz;return a>0&&a<6&&Math.abs((x-p.x)*fz-(z-p.z)*fx)<1.6};
 const stop=(state!=='drive'&&Math.hypot(man.position.x-p.x,man.position.z-p.z)<4.5)||(state==='drive'&&ahead(ride.g.position.x,ride.g.position.z))||walkers.some(w=>ahead(w.g.position.x,w.g.position.z))||V.some(o=>o!==v&&o!==ride&&ahead(o.g.position.x,o.g.position.z));
 v.v+=((stop?0:7)-v.v)*Math.min(1,dt*(stop?6:1));v.auto.d+=v.v*dt;const n=onRoad(v.auto.d);p.x=n.x;p.z=n.z;v.g.rotation.y=n.yaw}}
// keep walkers beside the road so traffic can pass
LANES.slice(-2).forEach((l,i)=>l.p.forEach(q=>q[1]=i?50:38.5));
// people with names
const NAMES=['रामू काका','श्याम भैया','गीता काकी','मोहन दादा','सीता भाभी','भोला भाई','कमला बाई','हरिराम जी','गोपाल','राधा दीदी','बाबू लाल','देवी सिंह','पप्पू','सुरेश','मुन्नी काकी','किशन लाल'];
const SAYS=['राम-राम भैया! कैसे हो?','आज मंडी में धनिया के भाव अच्छे हैं।','चाय पी के जाना, भैया!','गाड़ी धीरे चलाना, गाँव है।','घर पे सब राजी-खुशी?','कुंभराज जा रहे हो? बाजार में भीड़ है।','खेत में पानी देना है, बाद में मिलते हैं।','जय श्री राम!'];
walkers.forEach((w,i)=>{w.name=NAMES[i%NAMES.length];w.tag=label(w.name,'#7a2410','#fff',1.5);w.tag.position.y=2.25;w.g.add(w.tag);w.down=0;w.talk=0;w.said=i});
function talk(w){w.talk=4;const p=man.position;man.rotation.y=Math.atan2(w.g.position.x-p.x,w.g.position.z-p.z);gesture='nam';gT=2;say(w.name+': '+SAYS[w.said++%SAYS.length],4)}
function say(m,s=3){toast(m);toastT=s}
// police station
const TX=-236,TZ=61;
{const g=new THREE.Group();g.position.set(TX,-.6,TZ);S.add(g);
 box(12,3.6,7,0xf0e6cc,0,1.8,0,g);box(12.4,.3,7.4,0x8a2a1c,0,3.75,0,g);box(12.05,.5,7.05,0x1c3a7a,0,.25,0,g);box(1.6,2.4,.1,0x4a2c1c,0,1.2,-3.52,g);
 for(const x of[-4,-2.3,2.3,4])box(1.1,1,.1,0x2a3a4a,x,1.9,-3.52,g);for(const x of[-1.4,1.4])cyl(.12,.12,3,0x8a2a1c,x,1.5,-4.4,g);box(3.6,.2,1.3,0x8a2a1c,0,3.05,-4,g);
 sboard(6,1.3,0,4.6,-3.6,Math.PI,'#1c3a7a','पुलिस थाना · कुंभराज','POLICE STATION',g);
 [['थानेदार शर्मा जी',-2.6],['सिपाही यादव',2.6]].forEach(([n,x])=>{const c=person2(g,x,-4.6,0x9a7c4a,0x8a6a38);const t=label(n,'#1c3a7a','#fff',1.6);t.position.y=2.25;c.add(t)});
 blocks.push([TX-6,TX+6,TZ-3.5,TZ+3.5]);MARKS.push([TX,TZ,'#3a7aff'])}
const police=makeCar(TX+9,TZ-6,Math.PI,0xf4f4f0,'suv','पुलिस',30);V.splice(V.indexOf(police),1);rename(police,'पुलिस');
const red=box(.3,.16,.5,0xd01818,-.35,1.72,-.3,police.g),blue=box(.3,.16,.5,0x1848d0,-.35,1.72,.3,police.g),HOME=police.g.position.clone();
let chase=0,siren=0;
function crime(w){w.down=6;w.g.rotation.x=-Math.PI/2;w.g.position.y=-.4;say('अरे! '+w.name+' को टक्कर लगी! 🚨 पुलिस आ रही है',3);
 if(!chase){chase=.01;const p=man.position;if(Math.hypot(police.g.position.x-p.x,police.g.position.z-p.z)>45){const h=state==='drive'?Math.atan2(ride.f*Math.cos(ride.g.rotation.y),-ride.f*Math.sin(ride.g.rotation.y)):man.rotation.y;police.g.position.set(p.x-Math.sin(h)*28,-.6,p.z-Math.cos(h)*28)}}}
function arrest(){chase=0;police.g.position.copy(HOME);police.g.rotation.y=Math.PI;const fine=Math.min(500,G2.money);G2.money-=fine;
 if(state==='drive'){ride.v=0;ride.g.position.set(TX-10,-.6,TZ-6);ride.g.rotation.y=0;ride=null;r=4.2}else if(state!=='walk')stand();state='walk';spd=0;jump=0;run=false;$('run').style.background='';
 man.position.set(TX,-.6,TZ-7);man.rotation.set(0,0,0);man.visible=mode!=='eyes';mode='walk';th=Math.PI;ph=.12;r=4.5;t.set(TX,.8,TZ-7);save();hud();say('थानेदार: लोगों को टक्कर मारना गलत है! जुर्माना ₹'+fine,6)}
function life(dt){traffic(dt);const me=state==='drive'?ride.g.position:man.position;
 for(const w of walkers){const q=w.g.position,d=Math.hypot(me.x-q.x,me.z-q.z);w.tag.visible=d<16;
  if(w.down>0){w.down-=dt;w.g.rotation.x=-Math.PI/2;q.y=-.4;if(w.down<=0){w.g.rotation.x=0;q.y=-.62;w.safe=3}continue}
  if(w.safe>0){w.safe-=dt;continue}
  if((state==='drive'&&Math.abs(ride.v)>3&&d<ride.r+.55)||(state==='walk'&&spd>7.5&&d<.65))crime(w)}
 if(chase){chase+=dt;const p=police.g.position,dx=me.x-p.x,dz=me.z-p.z,d=Math.hypot(dx,dz),s=Math.min(d,Math.min(18,6+chase*3)*dt);
  if(d>0){p.x+=dx/d*s;p.z+=dz/d*s;police.g.rotation.y=Math.atan2(-dz,dx)}
  red.visible=Math.floor(chase*6)%2===0;blue.visible=!red.visible;siren-=dt;if(siren<=0){siren=.5;beep(Math.floor(chase*2)%2?660:880)}
  if(d<3.2&&chase>1.5)arrest();else if(d>110){chase=0;p.copy(HOME);say('पुलिस से बच गए! अगली बार ध्यान से।')}}
 else red.visible=blue.visible=true;
 const n=$('carname');n.hidden=state!=='drive'}
function beep(hz){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=hz;g.gain.value=.05;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.4)}
// write your own name on the car you are driving
press('carname',()=>{if(state!=='drive')return;$('nameIn').value=ride.title;$('namer').hidden=false});
function namerDone(ok){const t=$('nameIn').value.trim();if(ok&&t&&ride){rename(ride,t);(G2.cars||(G2.cars={}))[ride.num]=t;save()}$('namer').hidden=true;$('nameIn').blur()}
$('nameOk').onclick=()=>namerDone(true);$('nameNo').onclick=()=>namerDone(false);
V.forEach(v=>{const t=G2.cars&&G2.cars[v.num];if(t)rename(v,t)});
