// ---------- controls and actions ----------
let th=0,ph=.2,r=30,mode='house',roofOn=true,t=new THREE.Vector3();
const el=R.domElement,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),$=i=>document.getElementById(i),PI=Math.PI;
man.rotation.order='YXZ';
let spd=0,state='walk',seat=null,back=null,ride=null,run=false,vy=0,jump=0,gesture=null,gT=0,mainOpen=false,hallOpen=true;
// vehicles: f = which way the front points along local x
const jeepDoor=new THREE.Group();jeepDoor.position.set(-.55,0,.93);car.add(jeepDoor);box(.8,.95,.05,0x4a413a,.4,1.15,0,jeepDoor);box(.66,.4,.06,0x9ab4c4,.4,1.38,0,jeepDoor);box(.14,.04,.08,0xc8c8cc,.62,1.05,.02,jeepDoor);let doorT=0;
const V=[{g:car,name:'jeep',f:-1,L:1.25,r:.95,max:24,hide:true},{g:tr,name:'tractor',f:-1,L:1.1,r:1.1,max:13,seat:[1,1.78,0]}].concat(BIKES.map(g=>({g,name:'bike',f:1,L:.6,r:.3,max:28,seat:[-.22,.88,0]})));
V.forEach(v=>v.v=0);
function solid(x,z,rad,skip){
 const court=x>-13.05+rad&&x<16.15-rad&&z>.2+rad&&z<(x<8.8?28.85:27.2)-rad;
 const g=Math.min(rad,.9),gate=mainOpen&&x>11.6+g&&x<15.7-g&&z>26&&z<29.6+g;
 const out=x>-555&&x<225&&z<225&&z>-225&&(z<-10.6-rad||z>29.25+rad||x>16.45+rad||x<-13.35-rad||(z>27.5+rad&&x>8.95+rad));
 const hall=Math.abs(x)<5.85-rad&&z<-.35&&z>-10+rad,door=hallOpen&&Math.abs(x)<1.2-rad&&z>-.7&&z<.55+rad;
 if(!(court||gate||out||hall||door))return true;
 if(blocks.some(b=>x>b[0]-rad&&x<b[1]+rad&&z>b[2]-rad&&z<b[3]+rad))return true;
 return V.some(v=>{if(v===skip)return false;const c=Math.cos(v.g.rotation.y),s=Math.sin(v.g.rotation.y);return[-v.L,0,v.L].some(o=>Math.hypot(x-v.g.position.x-o*c,z-v.g.position.z+o*s)<rad+v.r*.85)})}
const vehicleHits=(v,x,z,yaw)=>[-v.L,0,v.L].filter(o=>solid(x+o*Math.cos(yaw),z-o*Math.sin(yaw),v.r,v)).length;
// places to sit and lie
const sit=(x,z,top,yaw)=>({type:'sit',x,z,top,yaw}),lie=(x,z,top,yaw)=>({type:'lie',x,z,top,yaw});
const SPOTS=[sit(-3,13,-.085,2.1),sit(-2.9,11.9,-.085,.8),sit(2,13.6,-.085,.1),sit(-5.5,-2.8,-.085,PI/2),sit(3.5,.75,.72,0),sit(5.05,.75,.72,0),sit(9.6,26.35,-.11,PI),
 lie(1.6,8,.02,PI/2),lie(-3.6,8.3,.02,PI/2),lie(-4.6,17.2,.02,PI/2),lie(3.6,9.8,.02,PI/2),lie(-9,1.2,.87,PI/2),lie(5.35,-4.3,.08,0)];
function near(){const p=man.position;if(state==='drive')return{label:'Get out',go:getOut};if(state!=='walk')return{label:'Stand up',go:stand};
 let best=null,bd=9;const add=(d,max,label,go)=>{if(d<max&&d-max<bd){bd=d-max;best={label,go}}};
 V.forEach(v=>add(Math.hypot(p.x-v.g.position.x,p.z-v.g.position.z),v.L+v.r+1,'Drive '+(v.title||v.name),()=>getIn(v)));
 SPOTS.forEach(q=>add(Math.hypot(p.x-q.x,p.z-q.z),q.type==='lie'?1.5:1.1,q.type==='lie'?'Lie down':'Sit',()=>rest(q)));
 DOORS.forEach(d=>add(Math.hypot(p.x-d.x,p.z-d.z),1.2,d.open?'Close door':'Open door',()=>d.open=!d.open));
 add(Math.hypot(p.x,p.z-.1),2.2,hallOpen?'Close gate':'Open gate',()=>{if(!(hallOpen&&Math.abs(p.x)<1.4&&p.z<.7&&p.z>-1.6))hallOpen=!hallOpen});
 add(Math.hypot(p.x-13.65,p.z-27.3),3.6,mainOpen?'Close main gate':'Open main gate',()=>{const busy=V.some(v=>Math.abs(v.g.position.x-13.65)<3&&Math.abs(v.g.position.z-27.3)<2.5)||(Math.abs(p.z-27.3)<.6&&Math.abs(p.x-13.65)<2.2);if(!(mainOpen&&busy))mainOpen=!mainOpen});
 walkers.forEach(w=>{if(w.down<=0)add(Math.hypot(p.x-w.g.position.x,p.z-w.g.position.z),2.4,'🗣 '+w.name+' से बात करें',()=>talk(w))});
 EXTRA.forEach(q=>add(Math.hypot(p.x-q.x,p.z-q.z),q.r,q.label(),q.go));
 return best}
function rest(q){back=man.position.clone();seat=q;state=q.type;vy=jump=0;gesture=null}
function stand(){man.position.copy(back);man.rotation.x=0;state='walk';seat=null}
function getIn(v){spd=0;ride=v;state='drive';gesture=null;jump=0;if(v.name==='jeep')doorT=1.3;mode='walk';ph=.3;r=v.name==='bike'?5:8.5;th=v.g.rotation.y-v.f*PI/2}
function getOut(){const v=ride,c=Math.cos(v.g.rotation.y),s=Math.sin(v.g.rotation.y),p=v.g.position;
 for(const[a,b]of[[0,v.r+.7],[0,-v.r-.7],[v.L+v.r+.6,0],[-v.L-v.r-.6,0]]){const x=p.x+a*c+b*s,z=p.z-a*s+b*c;if(!solid(x,z,.25)){man.position.set(x,G0,z);v.v=0;state='walk';ride=null;man.visible=mode!=='eyes';r=4.2;if(v.name==='jeep')doorT=1.3;return}}}
let current=null;const press=(id,fn)=>{const b=$(id);b.onpointerdown=e=>{e.preventDefault();fn()};b.onclick=e=>{if(e.detail===0)fn()}};
press('act',()=>current&&current.go());
press('run',()=>{run=!run;$('run').style.background=run?'#1f8a3a':'';follow()});
press('jump',()=>{if(state!=='walk'){if(state!=='drive')stand();else return}follow();if(jump<=0){vy=5.4;jump=.001}});
press('wave',()=>{if(state==='lie'||state==='drive')stand2();follow();gesture='wave';gT=2.8});
press('nam',()=>{if(state==='lie'||state==='drive')stand2();follow();gesture='nam';gT=2.8});
function stand2(){if(state==='drive')getOut();else stand()}
function set(v){if(v==='inside'&&state==='drive')return;mode=v==='bazaar'?'walk':v;roofOn=v!=='top';const k=Math.tan(C.fov*PI/360)*C.aspect;
 if(v==='bazaar'){if(state==='drive'){ride.g.position.set(-252,-.6,45);ride.g.rotation.y=ride.f<0?0:Math.PI;ride.v=0}else{if(state!=='walk')stand();man.position.set(-258,-.6,44);man.rotation.y=-Math.PI/2}mode='walk';th=Math.PI/2;ph=.22;r=state==='drive'?9:6;t.set(man.position.x,1,man.position.z)}
 else if(v==='village'){th=.15;ph=.95;t.set(0,0,10);r=clamp(52/k,110,240)}
 else if(v==='house'){th=0;ph=.23;t.set(0,1.4,5);r=clamp(13.5/k,20,44)}
 else if(v==='top'){th=0;ph=1.3;t.set(0,0,14);r=clamp(22/k,30,85)}
 else if(v==='yard'){th=PI;ph=.2;t.set(2,1,25);r=16}
 else if(v==='inside'){if(state!=='walk')stand();hallOpen=true;man.position.set(0,G0,-4.4);man.rotation.y=PI;mode='walk';th=0;ph=.14;r=3.8;t.set(0,G0+1.15,-4.4)}
 else if(v==='eyes'){th=man.rotation.y+PI;ph=0}
 else{ph=state==='drive'?.22:.13;r=state==='drive'?8:3.6}
 man.visible=v!=='eyes'&&!(ride&&ride.hide);C.near=v==='eyes'?.05:.1;C.updateProjectionMatrix()}
function size(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.fov=C.aspect<1?68:52;C.updateProjectionMatrix()}
onresize=size;size();set('walk');ph=.14;r=4;t.set(man.position.x,.6,man.position.z);
document.querySelectorAll('button[data-v]').forEach(b=>{b.onpointerdown=e=>{e.preventDefault();set(b.dataset.v)};b.onclick=e=>{if(e.detail===0)set(b.dataset.v)}});
$('roofb').onclick=()=>roofOn=!roofOn;
const P=new Map(),zoom=k=>r=clamp(r*k,2.5,420);let dragged=0;
el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);P.set(e.pointerId,[e.clientX,e.clientY])};
el.onpointerup=el.onpointercancel=e=>P.delete(e.pointerId);
el.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;
 if(P.size===1){th-=(e.clientX-o[0])*.006;ph=clamp(ph+(e.clientY-o[1])*.006,-.6,1.5);dragged=2}
 else{const q=[...P].find(([k])=>k!==e.pointerId)[1];const d1=Math.hypot(e.clientX-q[0],e.clientY-q[1]);if(d1>0)zoom(Math.hypot(o[0]-q[0],o[1]-q[1])/d1)}
 P.set(e.pointerId,[e.clientX,e.clientY])};
el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.001))},{passive:false});
const joy=$('joy'),knob=$('knob');let jx=0,jy=0,jid=null;
const follow=()=>{if(mode!=='walk'&&mode!=='eyes')set('walk')};
function stick(e){const b=joy.getBoundingClientRect();let x=(e.clientX-b.left-b.width/2)/40,y=(e.clientY-b.top-b.height/2)/40;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}jx=x;jy=y;knob.style.transform=`translate(${x*34}px,${y*34}px)`}
joy.onpointerdown=e=>{jid=e.pointerId;joy.setPointerCapture(jid);follow();stick(e)};
joy.onpointermove=e=>{if(e.pointerId===jid)stick(e)};
joy.onpointerup=joy.onpointercancel=()=>{jid=null;jx=jy=0;knob.style.transform=''};
const keys={};onkeydown=e=>{keys[e.key]=1;if(e.key.startsWith('Arrow')){e.preventDefault();follow()}if(e.key==='e'&&current)current.go();if(e.key===' '){e.preventDefault();$('jump').click()}};onkeyup=e=>keys[e.key]=0;
function pose(){const L=(th2,kn)=>legs.forEach(l=>{l.h.rotation.x=th2;l.k.rotation.x=kn;l.f.rotation.x=0}),A=(x,e,z)=>arms.forEach((a,i)=>{const d=i?1:-1;a.sh.rotation.x=x;a.e.rotation.x=e;a.sh.rotation.z=d*z});
 arms.forEach((a,i)=>{a.sh.rotation.z=(i?1:-1)*.085;a.e.rotation.z=0});
 if(state==='sit'){L(-1.35,1.35);A(-.35,-.75,.06);hips.position.y=.92;chest.rotation.set(0,0,0);hips.rotation.y=0}
 if(state==='drive'){L(ride.name==='bike'?-1.15:-1.35,ride.name==='bike'?1.2:1.3);A(-.95,-.45,.05);hips.position.y=.92;chest.rotation.set(ride.name==='bike'?.3:0,0,0);hips.rotation.y=0}
 if(state==='lie'){L(0,0);A(0,0,.14);hips.position.y=.92;chest.rotation.set(0,0,0);hips.rotation.y=0;head.rotation.set(0,0,0)}
 if(state==='walk'&&spd>4&&jump<=0){const k=Math.min(1,(spd-4)/3);chest.rotation.x=.04+.24*k;arms.forEach(a=>{a.e.rotation.x-=1.25*k;a.sh.rotation.x*=1+.7*k});legs.forEach(q=>{q.h.rotation.x*=1+.45*k;q.k.rotation.x*=1+.6*k})}
 if(jump>0){L(-.8,1.45);A(-1.3,-.6,.3)}
 if(gesture==='dance'){const q=performance.now()/170,u=Math.sin(q);arms.forEach((a,i)=>{const d=i?1:-1;a.sh.rotation.set(0,0,d*(2.3+Math.sin(q+i*3.14)*.45));a.e.rotation.set(0,0,d*(.5+Math.sin(q*2)*.35))});hips.position.y=.88+Math.abs(u)*.06;hips.rotation.y=u*.3;chest.rotation.set(0,-u*.35,u*.12);head.rotation.z=u*.15;legs.forEach((l,i)=>{const k=Math.max(0,Math.sin(q+i*3.14));l.h.rotation.x=-k*.7;l.k.rotation.x=k*1.2+.15})}
 if(gesture==='salute'){const a=arms[1];a.sh.rotation.set(-.35,0,1.35);a.e.rotation.set(-.4,0,2.05);chest.rotation.x=-.04}
 if(gesture==='clap'){const o=Math.abs(Math.sin(performance.now()/110))*.28;arms.forEach((a,i)=>{const d=i?1:-1;a.sh.rotation.set(-.75,0,-d*(.02-o));a.e.rotation.set(-1.15,-d*(.6-o),0)})}
 if(gesture==='wave'){const a=arms[1];a.sh.rotation.set(0,0,2.3);a.e.rotation.set(0,0,.5+Math.sin(performance.now()/110)*.45)}
 if(gesture==='nam'){arms.forEach((a,i)=>{const d=i?1:-1;a.sh.rotation.set(-.35,-d*.55,d*.05);a.e.rotation.set(-1.95,0,0)});head.rotation.x=.3}}
const JOINTS=[hips,chest,head,...legs.flatMap(l=>[l.h,l.k,l.f]),...arms.flatMap(a=>[a.sh,a.e])],prevQ=JOINTS.map(j=>j.quaternion.clone());
function blend(dt){const k=1-Math.exp(-dt*16);JOINTS.forEach((j,i)=>{prevQ[i].slerp(j.quaternion,k);j.quaternion.copy(prevQ[i])})}
const clock=new THREE.Clock();let step=0,acc=0;const look=new THREE.Vector3(),hp=new THREE.Vector3();S.add(sun.target);
const ease=(o,v,dt)=>o.rotation.y+=(v-o.rotation.y)*Math.min(1,dt*4);
function frame(dt){
 let x=jx+(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),y=jy+(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}
 let walking=0;const p=man.position;
 if(state==='walk'){
  const push=Math.min(l,1),top=push<.08?0:push<.6?3.2*push/.6:G2.energy<=0?3.2:run?11:7;
  spd+=(top-spd)*Math.min(1,dt*(top>spd?7:12));
  if(push>=.08){const want=Math.atan2(x*Math.cos(th)+y*Math.sin(th),-x*Math.sin(th)+y*Math.cos(th)),diff=Math.atan2(Math.sin(want-man.rotation.y),Math.cos(want-man.rotation.y));man.rotation.y+=diff*Math.min(1,dt*14);
   if(dragged<=0&&mode==='walk'&&y<-.6*push){const df=Math.atan2(Math.sin(man.rotation.y+PI-th),Math.cos(man.rotation.y+PI-th));th+=df*Math.min(1,dt*1.5)}}
  if(spd>.05){const n=Math.ceil(spd*dt/.15),d=spd*dt/n,vx=Math.sin(man.rotation.y)*d,vz=Math.cos(man.rotation.y)*d;for(let i=0;i<n;i++){if(!solid(p.x+vx,p.z,.25))p.x+=vx;if(!solid(p.x,p.z+vz,.25))p.z+=vz}
   step+=dt*Math.min(spd<3.5?spd*2.4:6+spd*.8,15);walking=spd<3.5?Math.min(1,spd/2.3):1+Math.min(.55,(spd-3.5)/8)}else step=0;
  const floor=floorAt(p.x,p.z);if(jump>0){vy-=14*dt;jump+=vy*dt;if(jump<=0){jump=0;p.y=floor}else p.y=floor+jump}else p.y+=(floor-p.y)*Math.min(1,dt*12)}
 JOINTS.forEach(j=>j.rotation.set(0,0,0));animate(step,walking,clock.elapsedTime);
 if(state==='sit'){p.set(seat.x,seat.top-.82,seat.z);man.rotation.y=seat.yaw}
 if(state==='lie'){man.rotation.y=seat.yaw;man.rotation.x=-PI/2;p.set(seat.x+Math.sin(seat.yaw)*.85,seat.top+.14,seat.z+Math.cos(seat.yaw)*.85)}
 if(state==='drive'){const v=ride,g=v.g,gas=-y;
  const want=Math.abs(gas)>.15?gas*(gas>0?v.max:v.max*.4):0;v.v+=(want-v.v)*Math.min(1,dt*(want?(Math.abs(want)>Math.abs(v.v)?1.1:3):1.4));
  const n=Math.ceil(Math.abs(v.v)*dt/.25)||1,ds=dt/n;for(let i=0;i<n;i++){
  const yaw=g.rotation.y-(Math.abs(x)>.15?x:0)*ds*1.8*clamp(v.v/4,-1,1)/(1+Math.abs(v.v)/30),fx=v.f*Math.cos(yaw),fz=-v.f*Math.sin(yaw),nx=g.position.x+fx*v.v*ds,nz=g.position.z+fz*v.v*ds;
  if(vehicleHits(v,nx,nz,yaw)<=vehicleHits(v,g.position.x,g.position.z,g.rotation.y)){
   let turn=yaw-g.rotation.y;g.rotation.y=yaw;g.position.x=nx;g.position.z=nz;if(!P.size&&mode==='walk'){if(dragged<=0){const goal=yaw-v.f*PI/2,df=Math.atan2(Math.sin(goal-th),Math.cos(goal-th));th+=df*Math.min(1,ds*3)}else th+=turn}}else{v.v=0;break}}
  const fx=v.f*Math.cos(g.rotation.y),fz=-v.f*Math.sin(g.rotation.y);
  const o=v.seat||[0,1.3,0],c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y);p.set(g.position.x+o[0]*c+o[2]*s,g.position.y+o[1]-.82,g.position.z-o[0]*s+o[2]*c);man.rotation.y=Math.atan2(fx,fz);man.visible=!v.hide&&mode!=='eyes'}
 dragged-=dt;ring.visible=state==='walk';
 if(gesture){gT-=dt;if(gT<=0)gesture=null}
 pose();blend(dt);
 jeepDoor.visible=true;doorT=Math.max(0,doorT-dt);ease(jeepDoor,doorT>.45?-1.25:0,dt*1.6);
 DOORS.forEach(d=>ease(d.pv,d.open?-1.9:0,dt));HALLGATE.forEach(o=>ease(o.g,o.d*(hallOpen?.18:PI/2),dt));MAINGATE.forEach(o=>ease(o.g,mainOpen?o.d*1.5:0,dt));
 const sh=mode==='walk'&&state==='walk'&&r<6?.45:0;
 if(mode==='walk')t.lerp(look.set(p.x+Math.cos(th)*sh,p.y+(state==='drive'?1.6:state==='lie'?.4:1.4),p.z-Math.sin(th)*sh),Math.min(1,dt*14));
 const under=mode==='walk'&&state!=='drive'&&p.z<5.6&&p.z>-10.2&&Math.abs(p.x)<12.4,rr=under?Math.min(r,4.5):r,p2=under?clamp(ph,-.1,.22):ph;
 C.position.set(t.x+rr*Math.cos(p2)*Math.sin(th),t.y+rr*Math.sin(p2),t.z+rr*Math.cos(p2)*Math.cos(th));C.position.y=Math.max(C.position.y,-.4);
 if(mode==='walk'&&p.z<-.3&&p.z>-10&&Math.abs(p.x)<6){C.position.x=clamp(C.position.x,-5.7,5.7);C.position.z=clamp(C.position.z,-9.8,-.4);C.position.y=clamp(C.position.y,0,3.1)}
 C.lookAt(t);
 const fast=state==='drive'?Math.abs(ride.v)/28:state==='walk'?Math.max(0,spd-3.5)/8:0,fov=(C.aspect<1?68:52)+(mode==='walk'||mode==='eyes'?14*Math.min(1,fast):0);if(Math.abs(C.fov-fov)>.05){C.fov+=(fov-C.fov)*Math.min(1,dt*5);C.updateProjectionMatrix()}
 const sp=$('speed');sp.hidden=state!=='drive';if(state==='drive')sp.textContent=Math.round(Math.abs(ride.v)*3.6)+' km/h';
 sky.visible=mode==='village'||mode==='top';walkers.forEach(w=>{if(w.talk>0){w.talk-=dt;w.g.rotation.y=Math.atan2(man.position.x-w.g.position.x,man.position.z-w.g.position.z);w.lg[0].rotation.x=w.lg[1].rotation.x=0}else if(!(w.down>0))stroll(w,dt)});life(dt);
 farG.visible=!(mode==='house'&&C.position.z>27.5);
 if(mode==='eyes'){head.getWorldPosition(hp);C.position.copy(hp);if(state==='drive'&&ride.hide)C.position.y+=.1;C.lookAt(hp.x-Math.sin(th),hp.y-Math.sin(ph),hp.z-Math.cos(th))}
 sun.position.set(p.x+10,20,p.z+14);sun.target.position.set(p.x,0,p.z);
 rightRoof.visible=roof2.visible=roofOn;fans.forEach(f=>f.rotation.y+=dt*3);clouds.forEach(c=>{c.position.x+=dt*.4;if(c.position.x>90)c.position.x=-90});
 flag.rotation.y=Math.sin(clock.elapsedTime*2)*.35;
 tick(dt);current=$('shop').hidden?near():null;const b=$('act');b.hidden=!current;if(current&&b.textContent!==current.label)b.textContent=current.label}
