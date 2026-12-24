// jeep-style SUV
const car=new THREE.Group();car.position.set(-7.6,G0,7.3);S.add(car);
box(4,.7,1.8,0x3d352f,0,.85,0,car);box(2.6,.8,1.76,0x3d352f,.55,1.6,0,car);box(2.75,.1,1.86,0x26211d,.55,2.05,0,car);box(1.2,.2,1.7,0x3d352f,-1.35,1.28,0,car);
for(const x of[-.28,.55,1.38])for(const z of[-.89,.89])box(.68,.46,.03,0x8fa8b8,x,1.66,z,car);box(.05,.5,1.6,0x8fa8b8,-.76,1.66,0,car);
for(const x of[-1.35,1.35])for(const z of[-.9,.9])wheel(.45,.3,x,.45,z,car);
const sw=cyl(.42,.42,.22,0x17171a,2.12,1.2,0,car);sw.rotation.z=Math.PI/2;
for(const z of[-.6,.6]){box(.05,.16,.28,0xfff0c0,-2.02,1,z,car);box(.05,.3,.14,0xc02818,2.02,1.1,z*1.3,car)}
// the man you control: jointed, smooth-bodied
const man=new THREE.Group();man.position.set(.3,G0,15.5);S.add(man);
const std=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.75},o));
const skin=std(0xb57a57,{roughness:.6}),hair=std(0x15100d,{roughness:.9}),pants=std(0x252830),shoe=std(0x1d130e,{roughness:.35}),lip=std(0x8a4a42),eyeW=std(0xeeeae4),iris=std(0x24140c,{roughness:.2});
const plaid=canvasTex(128,128,(c,w)=>{c.fillStyle='#2f4a72';c.fillRect(0,0,w,w);for(let i=0;i<w;i+=32){c.fillStyle='rgba(160,40,40,.65)';c.fillRect(i,0,11,w);c.fillRect(0,i,w,11);c.fillStyle='rgba(225,225,235,.5)';c.fillRect(i+20,0,2,w);c.fillRect(0,i+20,w,2)}});
plaid.wrapS=plaid.wrapT=THREE.RepeatWrapping;plaid.repeat.set(3,2);const shirt=std(0xffffff,{map:plaid});
function part(geo,m,x,y,z,p,sx=1,sy=1,sz=1){const o=new THREE.Mesh(geo,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;p.add(o);return o}
const orb=(r,m,x,y,z,p,sx,sy,sz)=>part(new THREE.SphereGeometry(r,24,18),m,x,y,z,p,sx,sy,sz);
const lathe=(pts,m,x,y,z,p,sx,sz)=>part(new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(q[0],q[1])),28),m,x,y,z,p,sx,1,sz);
const joint=(x,y,z,p)=>{const g=new THREE.Group();g.position.set(x,y,z);p.add(g);return g};
function seg(len,r1,r2,m,p){part(new THREE.CylinderGeometry(r1,r2,len,20,1,true),m,0,-len/2,0,p);orb(r1,m,0,0,0,p);orb(r2,m,0,-len,0,p)}
const hips=joint(0,.92,0,man),chest=joint(0,0,0,hips);
orb(.155,pants,0,0,0,hips,1.05,.8,.72);
lathe([[.148,0],[.14,.1],[.155,.22],[.185,.36],[.19,.43],[.15,.5],[.065,.54]],shirt,0,0,0,chest,1.08,.68);
lathe([[.153,0],[.153,.045]],std(0x1a1210),0,0,0,chest,1.08,.7);
const neck=joint(0,.52,0,chest);part(new THREE.CylinderGeometry(.052,.062,.11,20),skin,0,.04,0,neck);
for(const d of[-1,1]){const c=part(new THREE.BoxGeometry(.075,.018,.05),shirt,d*.045,.025,.058,neck);c.rotation.set(.4,0,d*.45)}
for(let i=0;i<5;i++)orb(.008,eyeW,0,.08+i*.085,[.106,.099,.113,.128,.13][i],chest);
const head=joint(0,.19,.005,neck);
orb(.105,skin,0,0,0,head,.92,1.14,.98);orb(.07,skin,0,-.055,.028,head,1.05,.85,1);
part(new THREE.SphereGeometry(.112,28,18,0,Math.PI*2,0,Math.PI*.42),hair,0,.014,-.008,head,.95,1.15,1.02).rotation.x=-.3;
orb(.1,hair,0,.012,-.028,head,.98,1.08,.9);
for(const d of[-1,1]){orb(.025,skin,d*.099,-.006,0,head,.45,1.1,.75);orb(.016,eyeW,d*.036,.012,.09,head,1.15,.68,.6);orb(.0075,iris,d*.036,.012,.1,head);
 part(new THREE.BoxGeometry(.043,.009,.012),hair,d*.037,.038,.1,head).rotation.z=-d*.08;orb(.022,hair,d*.02,-.047,.099,head,1.35,.38,.45)}
const nose=part(new THREE.CylinderGeometry(.008,.02,.055,12),skin,0,-.012,.104,head);nose.rotation.x=-.28;orb(.018,skin,0,-.033,.108,head);
orb(.022,lip,0,-.066,.093,head,1.35,.32,.45);
function leg(d){const h=joint(d*.085,-.02,0,hips);seg(.42,.082,.058,pants,h);const k=joint(0,-.42,0,h);seg(.41,.058,.043,pants,k);const f=joint(0,-.41,0,k);
 orb(.06,shoe,0,-.025,.045,f,.95,.68,2.05);part(new THREE.BoxGeometry(.11,.022,.245),shoe,0,-.058,.045,f);return{h,k,f}}
function arm(d){const sh=joint(d*.212,.425,0,chest);sh.rotation.z=d*.085;seg(.29,.058,.042,shirt,sh);const e=joint(0,-.29,0,sh);seg(.14,.042,.036,shirt,e);
 const fo=joint(0,-.14,0,e);seg(.13,.031,.025,skin,fo);const hand=joint(0,-.16,0,fo);orb(.035,skin,0,-.015,0,hand,.6,1.35,1);
 for(let i=0;i<4;i++)part(new THREE.CylinderGeometry(.007,.006,.055,8),skin,0,-.078,-.024+i*.016,hand);
 part(new THREE.CylinderGeometry(.009,.007,.045,8),skin,-d*.006,-.035,.036,hand).rotation.x=-.6;return{sh,e}}
const legs=[leg(-1),leg(1)],arms=[arm(-1),arm(1)];
let gait=0;
function animate(step,amt,time){gait+=(amt-gait)*.15;const g=gait;
 legs.forEach((L,i)=>{const q=step+i*Math.PI,th2=-Math.sin(q)*.48*g,kn=(Math.max(0,Math.cos(q))*.95+.06)*g;L.h.rotation.x=th2;L.k.rotation.x=kn;L.f.rotation.x=-(th2+kn)*.8});
 arms.forEach((A,i)=>{const q=step+i*Math.PI;A.sh.rotation.x=Math.sin(q)*.42*g;A.e.rotation.x=-.14-Math.max(0,-Math.sin(q))*.45*g});
 hips.position.y=.92+(Math.abs(Math.cos(step))*.035-.025)*g;chest.rotation.y=Math.sin(step)*.09*g;hips.rotation.y=-Math.sin(step)*.07*g;chest.rotation.x=.04*g;
 const br=Math.sin(time*1.8);chest.scale.z=1+br*.012*(1-g);head.rotation.y=Math.sin(time*.45)*.35*(1-g);head.rotation.x=br*.02}
const ring=new THREE.Mesh(new THREE.RingGeometry(.4,.52,32),new THREE.MeshBasicMaterial({color:0xffd23a,side:2}));ring.rotation.x=-Math.PI/2;ring.position.y=.03;man.add(ring);

const BIKES=[],HALLGATE=[],MAINGATE=[],DOORS=[];
// ---------- painted textures ----------
function medallion(x,y,z,d,cols,p){const tx=canvasTex(512,512,(c)=>{c.translate(256,256);const disc=(r,f)=>{c.fillStyle=f;c.beginPath();c.arc(0,0,r,0,7);c.fill()};disc(254,cols[0]);disc(226,'#f4f0e6');
 [[220,184,20,1],[172,140,24,0],[128,92,14,2],[82,46,10,3]].forEach(([o,i,n,k])=>{for(let q=0;q<n;q++){c.fillStyle=cols[1+(q+k)%4];c.beginPath();c.arc(0,0,o,q*6.283/n+.02,(q+1)*6.283/n-.02);c.arc(0,0,i,(q+1)*6.283/n-.02,q*6.283/n+.02,true);c.fill()}});disc(40,cols[0]);disc(18,'#d9793a')});
 const m=new THREE.Mesh(new THREE.CircleGeometry(d/2,48),new THREE.MeshLambertMaterial({map:tx,emissive:0x333333,emissiveMap:tx}));m.rotation.x=Math.PI/2;m.position.set(x,y,z);p.add(m)}
const VC=['#2b2118','#8cbf4a','#2f7fc4','#f0d23c','#e8813a'],HC=['#8e2f28','#e8c838','#b9a6d8','#8cbf4a','#d9d0e8'];
[-1.4,-5,-8.6].forEach(z=>medallion(2.6,3.96,z,2.3,VC,rightRoof));[-9.8,-5.8,-1].forEach(x=>medallion(x,3.97,2.7,2.3,VC,roof2));
// pillar brackets
const br=new THREE.Shape();br.moveTo(0,0);br.lineTo(.55,0);br.bezierCurveTo(.62,-.2,.36,-.14,.36,-.26);br.bezierCurveTo(.36,-.4,.2,-.3,.18,-.46);br.lineTo(0,-.46);
const brG=new THREE.ExtrudeGeometry(br,{depth:.2,bevelEnabled:false});
[-12.3,-9.8,-7,-4.1,-1.75,1.75,4.1,7,9.8,12.2].forEach(x=>{for(const d of[1,-1]){const m=mesh(brG,0xd6d6d8,x+d*.14,2.93,5.25-d*.1);m.rotation.y=d>0?0:Math.PI}});
// iron grille windows on the beam
const grille=canvasTex(256,110,(c,w,h)=>{c.fillStyle='#e9dcb4';c.fillRect(0,0,w,h);c.strokeStyle='#241a12';c.lineWidth=5;for(let i=0;i<=8;i++){c.beginPath();c.moveTo(i*32,0);c.lineTo(i*32,h);c.stroke()}c.strokeRect(2,2,w-4,h-4);for(let i=0;i<4;i++){const x=32+i*64;c.beginPath();c.ellipse(x,h/2,22,38,0,0,7);c.stroke();c.beginPath();c.arc(x,h/2,12,0,7);c.stroke()}});
for(const x of[-11,-8.4,-5.6,-2.9,3.3,6.1,8.9,11.2]){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,.43),new THREE.MeshLambertMaterial({map:grille}));m.position.set(x,3.4,5.14);m.rotation.y=Math.PI;S.add(m)}
