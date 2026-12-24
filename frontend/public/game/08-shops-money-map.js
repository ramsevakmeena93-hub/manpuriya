// ---------- game: money, shops, job, map, sound ----------
const G2={money:2000,energy:100,fuel:80,sack:false,bag:[],look:{}};
try{Object.assign(G2,JSON.parse(localStorage.getItem('manpura-save'))||{})}catch(e){}
const save=()=>{try{localStorage.setItem('manpura-save',JSON.stringify(G2))}catch(e){}};
let toastT=0;function toast(m){$('toast').textContent=m;$('toast').hidden=false;toastT=2.5}
// things the man can wear
const hipsW=joint(0,0,0,hips),kurta=lathe([[.21,-.42],[.17,0],[.15,.08]],shirt,0,0,0,hipsW,1.1,.75);kurta.visible=false;
const pagdi=joint(0,.085,0,head),pagM=std(0xe86a10);part(new THREE.TorusGeometry(.092,.042,10,24),pagM,0,0,0,pagdi).rotation.x=Math.PI/2-.2;orb(.09,pagM,0,.03,-.01,pagdi,1,.7,1);pagdi.visible=false;
const glasses=joint(0,.012,.112,head),gm=std(0x0a0a0c,{roughness:.15});for(const d of[-1,1])part(new THREE.BoxGeometry(.048,.028,.008),gm,d*.038,0,0,glasses);part(new THREE.BoxGeometry(.03,.006,.006),gm,0,.006,0,glasses);glasses.visible=false;
const sackM=joint(0,.25,-.3,chest);orb(.28,std(0xb89a58,{roughness:1}),0,0,0,sackM,1,1.25,.8);
function dress(){const k=G2.look;if(k.shirt!=null){shirt.map=k.shirt==='plaid'?plaid:null;shirt.color.set(k.shirt==='plaid'?0xffffff:k.shirt);shirt.needsUpdate=true}kurta.visible=!!k.kurta;if(k.pants!=null)pants.color.set(k.pants);if(k.shoe!=null)shoe.color.set(k.shoe);pagdi.visible=!!k.pagdi;if(k.shirt!=null)shirt.color.convertSRGBToLinear();if(k.pants!=null)pants.color.convertSRGBToLinear();if(k.shoe!=null)shoe.color.convertSRGBToLinear();if(k.pagdi)pagM.color.set(k.pagdi).convertSRGBToLinear();glasses.visible=!!k.glasses}
const wear=o=>()=>{Object.assign(G2.look,o);dress()},eat=n=>()=>{G2.energy=Math.min(100,G2.energy+n)},stash=n=>()=>G2.bag.push(n);
const SHOPS={cloth:[['लाल शर्ट · Red shirt',350,wear({shirt:'#b02a2a',kurta:false})],['नीली शर्ट · Blue shirt',350,wear({shirt:'#1f5aa8',kurta:false})],['चेक शर्ट · Check shirt',400,wear({shirt:'plaid',kurta:false})],['सफ़ेद कुर्ता · White kurta',600,wear({shirt:'#f2efe6',kurta:true,pants:'#e8e4da'})],['केसरिया कुर्ता · Saffron kurta',650,wear({shirt:'#e8761a',kurta:true,pants:'#f2efe6'})],['जींस · Jeans',500,wear({pants:'#2a4a7a'})],['काली पैंट · Black pants',450,wear({pants:'#1c1d22'})],['केसरिया पगड़ी · Saffron pagdi',200,wear({pagdi:'#e86a10'})],['लाल पगड़ी · Red pagdi',200,wear({pagdi:'#b01c2c'})],['पगड़ी उतारें · Remove pagdi',0,wear({pagdi:null})],['काला चश्मा · Sunglasses',150,wear({glasses:true})]],
 shoe:[['काले जूते · Black shoes',300,wear({shoe:'#141012'})],['भूरे जूते · Brown shoes',320,wear({shoe:'#7a4a20'})],['सफ़ेद जूते · White sneakers',450,wear({shoe:'#eeeeee'})]],
 sweet:[['जलेबी · Jalebi',40,eat(30)],['लड्डू · Laddoo',30,eat(20)],['रबड़ी · Rabdi',60,eat(45)]],
 food:[['बर्गर · Burger',60,eat(40)],['पिज़्ज़ा · Pizza',120,eat(70)],['केक · Cake',80,eat(35)]],
 tea:[['चाय · Chai',10,eat(12)],['समोसा · Samosa',15,eat(20)],['पोहा · Poha',25,eat(30)]],
 kirana:[['आटा 5 kg',220,stash('आटा')],['चावल 1 kg',60,stash('चावल')],['तेल 1 L',140,stash('तेल')],['शक्कर 1 kg',45,stash('शक्कर')]],
 medical:[['ORS',20,eat(15)],['Band-aid',10,stash('Band-aid')]]};
function openShop(id,name){$('shopName').textContent=name;const list=$('items');list.textContent='';SHOPS[id].forEach(([label,price,fn])=>{const b=document.createElement('button');b.innerHTML='<span></span><b></b>';b.firstChild.textContent=label;b.lastChild.textContent=price?'₹'+price:'free';b.onclick=()=>{if(G2.money<price)return toast('पैसे कम हैं! Sell धनिया at the mandi.');G2.money-=price;fn();save();hud();toast('खरीदा: '+label.split(' · ')[0])};list.appendChild(b)});$('shop').hidden=false;jx=jy=0;knob.style.transform='';man.visible=true;if(mode!=='walk')set('walk');th=man.rotation.y+.35;ph=.12;r=4}
$('shopX').onclick=()=>$('shop').hidden=true;
function refuel(){if(G2.fuel>=99)return toast('Tank is full');if(G2.money<200)return toast('पैसे कम हैं!');G2.money-=200;G2.fuel=Math.min(100,G2.fuel+50);save();hud();toast('पेट्रोल भर दिया ⛽')}
function load(){if(G2.sack)return;G2.sack=true;save();hud();toast('धनिया loaded. Take it to Kumbhraj mandi.')}
function sell(){if(!G2.sack)return toast('Load धनिया from your cattle shed first');G2.sack=false;G2.money+=600;save();hud();toast('धनिया बिक गया! +₹600')}
function hud(){$('money').textContent='₹'+G2.money;$('en').style.width=G2.energy+'%';$('fu').style.width=G2.fuel+'%';$('job').textContent=G2.sack?'🌿 धनिया → मंडी':(G2.bag.length?'🛍 '+G2.bag.length:'');sackM.visible=G2.sack}
// horn, brake, engine sound
let AC=null,eng=null,engG=null,braking=false;
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();eng=AC.createOscillator();eng.type='sawtooth';engG=AC.createGain();engG.gain.value=0;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=320;eng.connect(f);f.connect(engG);engG.connect(AC.destination);eng.start()}catch(e){AC=null}}
addEventListener('pointerdown',audio);
function horn(){audio();if(!AC)return;for(const hz of[370,466]){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=hz;g.gain.value=.06;o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.45)}}
press('horn',horn);$('brake').onpointerdown=e=>{e.preventDefault();braking=true;$('brake').setPointerCapture(e.pointerId)};$('brake').onpointerup=$('brake').onpointercancel=()=>braking=false;
// mini map
const mm=$('mini').getContext('2d');
function mini(){const p=state==='drive'?ride.g.position:man.position,k=.65,c=65;mm.fillStyle='#4a5a34';mm.fillRect(0,0,130,130);const X=x=>c+(x-p.x)*k,Z=z=>c+(z-p.z)*k;mm.lineCap='round';
 mm.strokeStyle='#cbb894';for(const l of LANES){if(!l.w)continue;mm.lineWidth=Math.max(2,l.w*k);mm.beginPath();l.p.forEach((q,i)=>i?mm.lineTo(X(q[0]),Z(q[1])):mm.moveTo(X(q[0]),Z(q[1])));mm.stroke()}
 mm.fillStyle='#fff';mm.fillRect(X(-13),Z(-10),29*k,39*k);for(const[x,z,col]of MARKS){mm.fillStyle=col;mm.fillRect(X(x)-2.5,Z(z)-2.5,5,5)}
 const a=state==='drive'?Math.atan2(ride.f*Math.cos(ride.g.rotation.y),-ride.f*Math.sin(ride.g.rotation.y)):man.rotation.y;mm.save();mm.translate(c,c);mm.rotate(-a+Math.PI);mm.fillStyle='#ff3030';mm.beginPath();mm.moveTo(0,-8);mm.lineTo(5,6);mm.lineTo(-5,6);mm.fill();mm.restore();
 mm.fillStyle='#fff';mm.font='bold 11px sans-serif';mm.textAlign='center';mm.fillText(p.x<-235?'कुंभराज':'मानपुरा',c,13)}
let mt=0;
function tick(dt){const driving=state==='drive';
 if(!driving&&state==='walk'&&spd>4)G2.energy=Math.max(0,G2.energy-dt*1.2);if(state==='sit'||state==='lie')G2.energy=Math.min(100,G2.energy+dt*5);
 if(driving){G2.fuel=Math.max(0,G2.fuel-Math.abs(ride.v)*dt*.03);if(braking)ride.v*=Math.max(0,1-dt*5);if(G2.fuel<=0){ride.v=clamp(ride.v,-2,2);if(toastT<=0)toast('⛽ Fuel empty. Go slowly to the petrol pump.')}}else braking=false;
 if(engG){engG.gain.value=driving?.025+Math.abs(ride.v)*.0012:0;eng.frequency.value=driving?45+Math.abs(ride.v)*6:40}
 for(const id of['run','jump','emo'])$(id).hidden=driving;if(driving)$('emotes').hidden=true;$('horn').hidden=$('brake').hidden=!driving;
 if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').hidden=true}
 mt-=dt;if(mt<=0){mt=.1;mini();hud()}}
dress();hud();
press('menu',()=>$('bar').hidden=!$('bar').hidden);$('bar').addEventListener('pointerup',e=>{if(e.target.dataset.v)$('bar').hidden=true});
press('emo',()=>$('emotes').hidden=!$('emotes').hidden);
for(const id of['dance','salute','clap'])press(id,()=>{if(state!=='walk')stand2();follow();gesture=id;gT=id==='dance'?8:3;th=man.rotation.y+.3;$('emotes').hidden=true});
for(const id of['wave','nam'])$(id).addEventListener('pointerup',()=>$('emotes').hidden=true);
