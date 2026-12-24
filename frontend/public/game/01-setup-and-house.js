const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;document.body.appendChild(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0xb9d3ea);
const C=new THREE.PerspectiveCamera(60,1,.1,1500);
S.add(new THREE.HemisphereLight(0xffffff,0xd6c8b4,.82));
const sun=new THREE.DirectionalLight(0xfff2dd,.45);sun.position.set(10,20,14);sun.castShadow=true;sun.shadow.mapSize.set(3072,3072);
Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22});sun.shadow.bias=-.001;S.add(sun);
let G=new THREE.Group();G.rotation.y=-Math.PI/2;G.position.x=1.8;S.add(G);
const M={};const mat=c=>M[c]||(M[c]=new THREE.MeshLambertMaterial({color:c}));
function mesh(g,c,x,y,z,p=G){const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m}
const box=(w,h,d,c,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),c,x,y,z,p);
const cyl=(a,b,h,c,x,y,z,p,n=20)=>mesh(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,p);
const ball=(r,c,x,y,z,p)=>mesh(new THREE.SphereGeometry(r,16,12),c,x,y,z,p);
function rod(a,b,r,c){const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A);const m=cyl(r,r,d.length(),c,0,0,0,G,8);m.position.copy(A).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return m}
const CREAM=0xf1dfae,BROWN=0x3b2a20,GOLD=0xc9a23f,WHITE=0xf4f2ec,GREY=0xaaa8a4,SILVER=0xc4c4c4,WOOD=0x6a4a35,RED=0x82203a;

// ground, platform, left wall, back wall
box(5.6,.6,11,GREY,2.7,-.3,-5);
box(5.62,.55,.05,0x6e625a,2.7,-.33,.52);
const left=new THREE.Group();G.add(left);
box(.2,4.6,11,CREAM,-.1,1.7,-5,left);
for(const z of[.35,.25])box(.03,4.6,.04,BROWN,.01,1.7,z,left);
box(.05,.32,.22,WHITE,.02,1.75,-1.7,left);
box(.04,.5,.35,0x8a7a5a,.01,3.2,-1.6,left);
rod([.07,1.7,-1.75],[.55,.85,-2.3],.008,WHITE);
box(5.6,4.6,.2,CREAM,2.7,1.7,-10.5);

// ceiling (hidden when looking from above)
const roof=new THREE.Group();G.add(roof);
box(5.6,.1,11,WHITE,2.7,4.05,-5,roof);
for(const z of[.3,-3.3,-7.2]){box(5.4,.3,.3,CREAM,2.7,3.85,z,roof);for(const d of[-.3,.3])box(5,.04,.14,BROWN,2.6,3.98,z+d,roof)}
for(const x of[.2,5])box(.16,.04,11,BROWN,x,3.98,-5,roof);
[[1.05,0x2b2118],[.95,0xe6c84a],[.82,0x2b2118],[.72,0x3f9bd1],[.55,0x8cbf4a],[.4,0xe8813a],[.25,0x3f9bd1]].forEach((r,i)=>cyl(r[0],r[0],.02,r[1],2.6,3.99-i*.006,-5,roof,40));
for(let i=0;i<24;i++){const a=i*Math.PI/12;ball(.08,[0x3f9bd1,0xe8813a,0x8cbf4a][i%3],2.6+Math.cos(a)*1.17,3.99,-5+Math.sin(a)*1.17,roof).scale.y=.2}
const fans=[[2.6,-5,0x3a2a22],[2.6,-1,0xbbb8b0]].map(([x,z,c])=>{cyl(.03,.03,.4,c,x,3.8,z,roof);const f=new THREE.Group();f.position.set(x,3.6,z);roof.add(f);cyl(.16,.16,.1,c,0,0,0,f);for(let i=0;i<3;i++){const g=new THREE.Group();g.rotation.y=i*2.094;f.add(g);box(.75,.02,.17,c,.5,0,0,g)}return f});

// right side: beam, windows, pillars
box(.3,1.1,11,CREAM,5.3,3.45,-5);
for(const z of[-1.6,-4.6,-7.6]){box(.05,.45,1,BROWN,5.14,3.45,z);for(let i=-3;i<4;i++){box(.04,.45,.03,GOLD,5.11,3.45,z+i*.14);const t=mesh(new THREE.TorusGeometry(.06,.012,8,16),GOLD,5.1,3.45,z+i*.14);t.rotation.y=Math.PI/2}}
for(const z of[-2.3,-5.2,-8]){box(.5,.4,.5,SILVER,5.25,.2,z);cyl(.16,.18,2.2,0x55453c,5.25,1.5,z);for(const y of[.45,2.25,2.45])cyl(.21,.21,.08,GOLD,5.25,y,z);box(.36,.45,.36,SILVER,5.25,2.7,z);for(const d of[-.27,.27])box(.3,.22,.18,SILVER,5.25,2.82,z+d)}
const cur=cyl(.12,.3,2.6,0x14907a,5.05,1.5,-7.75,G,10);cur.scale.x=.6;
const clk=cyl(.22,.22,.08,0x8a5030,5.1,2.85,-4);clk.rotation.z=Math.PI/2;

// stairs: lower flight rises leftwards, upper flight rises rightwards
for(let i=0;i<12;i++){const x=4.3-i*.29,h=(i+1)*.19;box(.3,.19,.95,BROWN,x,h-.095,-9.9);box(.3,.05,.97,CREAM,x,h-.21,-9.9)}
for(let i=0;i<3;i++)box(1,.19*(3-i),.3,0x2f3b30,4.4,.095*(3-i),-9.3+i*.3);
box(1.2,.14,1.4,BROWN,.6,2.3,-9.7);
for(let i=0;i<8;i++){const x=1.3+i*.3,y=2.45+i*.19;box(.31,.19,.9,BROWN,x,y,-9.6);box(.31,.07,.92,WHITE,x,y-.12,-9.6)}

// deity figures on the ledge, TV, speaker, pipe
for(const[x,c]of[[.75,0x55b88a],[1.1,0xe86a8a]]){cyl(.08,.18,.45,c,x,2.6,-9.2);ball(.1,0xf0c8a0,x,2.93,-9.2);cyl(0,.09,.14,GOLD,x,3.07,-9.2)}
box(.9,.09,.35,0x8a3a2a,.92,2.33,-9.2);
box(1.35,.8,.07,0x111114,.85,1.5,-10.36);
const sp=cyl(.2,.2,.1,0x333333,4.3,2.85,-10.35);sp.rotation.x=Math.PI/2;
rod([3.9,.75,-8.8],[5,.25,-9],.06,WHITE);

// sofas with ruffled skirt
function sofa(z){box(.95,.3,1.35,RED,.55,.45,z);box(.95,.3,1.35,0x6e1c36,.55,.15,z);
 for(let i=0;i<14;i++)cyl(.04,.06,.3,0x6e1c36,1.03,.15,z-.63+i*.097);
 box(.3,.75,1.35,RED,.2,.95,z).rotation.z=.08;
 for(const d of[-.57,.57]){box(.95,.35,.22,RED,.55,.72,z+d);const a=cyl(.14,.14,.95,RED,.55,.88,z+d);a.rotation.z=Math.PI/2}
 box(.66,.14,.9,0x8f2844,.67,.65,z);
 for(let i=0;i<9;i++)for(let j=0;j<4;j++)ball(.035,0x8f2844,1.02,.33+j*.11,z-.55+i*.137)}
sofa(-1.7);sofa(-3.25);
for(let i=0;i<6;i++)box(.09,.05,.34,i%2?0x2a52b8:0xee8a52,.45+i*.09,1.04,-1.13);
for(let i=0;i<6;i++)box(.09,.34,.04,i%2?0x2a52b8:0xee8a52,.45+i*.09,.86,-.98);

// cots
function cot(x,z,w,d){for(const a of[-1,1])for(const b of[-1,1]){const lx=x+a*(w/2-.08),lz=z+b*(d/2-.08);cyl(.055,.045,.6,WOOD,lx,.3,lz);for(const y of[.14,.36])ball(.07,WOOD,lx,y,lz)}
 box(w,.1,d,WOOD,x,.56,z);box(w-.08,.1,d-.08,0x252a55,x,.66,z)}
function quilt(x,y,z,w,h,d,c,l){box(w,h,d,c,x,y,z);for(let i=-3;i<4;i++){box(.02,h+.006,d+.006,l,x+i*w/7,y,z);box(w+.006,.012,.012,l,x,y,z+d/2)}}
cot(2.7,-3.7,2,1);
quilt(2.9,.77,-3.7,1.45,.12,.92,0x6d6248,0xb0a47c);quilt(2.95,.9,-3.7,1.4,.14,.85,0x8a2a48,0xe0884a);quilt(2.85,1.02,-3.75,1.3,.1,.75,0x1f2244,0x343a6a);
quilt(1.9,.73,-3.7,.35,.06,.8,0xc06070,0xf0c0b0);
cot(1.9,-7.4,2,1);quilt(1.6,.74,-7.4,1.3,.06,.95,0x7a2a3a,0xd09050);
for(let i=0;i<9;i++)ball(.2,[0x4a1f1c,0x8a3428,0x2e1a18][i%3],2.3+(i%3)*.22,.8+(i>5?.14:0),-7.6+Math.floor(i/3)*.2).scale.y=.6;

// people (simple, no faces)
function person(x,y,z,body,cap,sit){const g=new THREE.Group();g.position.set(x,y,z);G.add(g);
 if(sit){box(.7,.18,.5,0x2a2a35,0,.09,.1,g)}else{for(const d of[-.1,.1])cyl(.08,.07,.7,0xd8d4cc,d,.35,0,g)}
 const b=sit?.15:.68;cyl(.19,.27,.65,body,0,b+.33,0,g);ball(.15,0xb07a58,0,b+.82,0,g);ball(.17,cap,0,b+.9,-.01,g).scale.y=.75;
 for(const d of[-1,1])cyl(.065,.05,.55,body,d*.27,b+.33,.06,g).rotation.z=d*.22}
person(1.55,.7,-7.45,0x2c3558,0x151518,true);

// shelf rack, small items, bottles
for(const y of[.25,.55,.85]){cyl(.2,.16,.14,0x2a62b0,.45,y,-6.3,G,12)}
for(const a of[-.18,.18])for(const b of[-.18,.18])cyl(.012,.012,1,0x222222,.45+a,.5,-6.3+b);
box(.3,.08,.25,0xe89030,.45,.96,-6.3);cyl(.12,.16,.3,SILVER,.3,.85,-5.6);box(.4,.7,.4,WOOD,.3,.35,-5.6);
cyl(.2,.2,.13,0xd8c4c8,.3,.07,-.35);cyl(.21,.21,.03,0xc8c0d0,.3,.15,-.35);
cyl(.09,.09,.36,0x3a1a10,1,.18,-.05);cyl(.092,.092,.13,0xd84a30,1,.12,-.05);cyl(.035,.09,.08,0x3a1a10,1,.4,-.05);cyl(.04,.04,.05,0xf06020,1,.46,-.05);
for(const[x,z]of[[5.05,-1.2],[5.25,-1.4],[5.2,-.95]]){cyl(.11,.11,.36,WHITE,x,.18,z);cyl(.112,.112,.15,0xe8803a,x,.15,z);cyl(.05,.07,.09,WHITE,x,.4,z)}
ball(.2,0x8a8478,4.6,.07,-2).scale.set(1.4,.4,1);

// cooler
box(.7,1.2,.7,0x33363a,5.5,.5,-6.3);
for(let i=-4;i<5;i++){box(.02,.8,.02,SILVER,5.5+i*.07,.65,-5.93);box(.62,.015,.02,SILVER,5.5,.65+i*.09,-5.93)}


const rightRoof=roof;G=S;
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}
function sign(w,h,x,y,z,draw){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:canvasTex(256,Math.round(256*h/w),draw),transparent:true}));m.position.set(x,y,z);S.add(m);return m}
const word=(txt,col,px)=>(c,w,h)=>{c.fillStyle=col;c.font='bold '+px+'px serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,h/2,w)};

// cracked concrete courtyard
const floorTex=canvasTex(1024,1024,(c,w)=>{c.fillStyle='#bdb8ae';c.fillRect(0,0,w,w);let n=7;const r=()=>(n=(n*16807)%2147483647)/2147483647;
 for(let i=0;i<9000;i++){c.fillStyle=r()>.5?'rgba(90,80,70,.07)':'rgba(255,255,255,.08)';c.beginPath();c.arc(r()*w,r()*w,r()*6,0,7);c.fill()}
 c.strokeStyle='rgba(60,55,50,.35)';for(let i=0;i<5;i++){let x=r()*w,y=r()*w;c.beginPath();c.moveTo(x,y);for(let k=0;k<25;k++){x+=r()*30-10;y+=r()*30-15;c.lineTo(x,y)}c.stroke()}});
floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;floorTex.repeat.set(3,3);
const gnd=new THREE.Mesh(new THREE.PlaneGeometry(29.6,29.4),new THREE.MeshLambertMaterial({map:floorTex}));gnd.rotation.x=-Math.PI/2;gnd.position.set(1.55,-.6,13.2);gnd.receiveShadow=true;S.add(gnd);


// house back wall, centre and left wing
box(11.95,4.6,.2,CREAM,-7.22,1.7,-.1);box(.1,4.6,.2,CREAM,1.3,1.7,-.1);box(2.5,1.35,.2,CREAM,0,3.33,-.1);
box(14.1,.6,5.5,GREY,-5.25,-.3,2.75);
box(3.6,.04,5.6,0x9a968e,0,-.58,2.8);
const roof2=new THREE.Group();S.add(roof2);
box(10.9,.12,5.6,WHITE,-6.85,4.05,2.75,roof2);box(2.8,.12,5.6,WHITE,0,4.05,2.75,roof2);
box(11,1.1,.3,CREAM,-6.8,3.45,5.3);
function pillar(x){box(.5,.4,.5,SILVER,x,.2,5.25);cyl(.16,.18,2.2,0x3a2c26,x,1.5,5.25);for(const y of[.45,2.25,2.45])cyl(.21,.21,.08,GOLD,x,y,5.25);box(.36,.45,.36,WHITE,x,2.7,5.25);for(const d of[-.3,.3]){box(.3,.2,.2,WHITE,x+d,2.82,5.25);ball(.11,WHITE,x+d*.7,2.66,5.25)}}
[-12.3,-9.8,-7,-4.1,-1.75,1.75,12.2].forEach(pillar);
// front: central arch
const sh=new THREE.Shape();sh.moveTo(-1.55,0);sh.lineTo(1.55,0);sh.lineTo(1.55,1.1);sh.lineTo(-1.55,1.1);
const arch=new THREE.Path();arch.moveTo(-1.25,0);arch.lineTo(1.25,0);arch.bezierCurveTo(1.2,.85,-1.2,.85,-1.25,0);sh.holes.push(arch);
mesh(new THREE.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false}),CREAM,0,2.9,5.15);
// parapet, name and lucky signs
box(25,.14,.75,0x2a2624,0,4.06,5.35);box(25,.1,.35,BROWN,0,3.9,5.34);
sign(1.2,.32,0,3.72,5.48,word('श्रीराम','#2b1a12',58));
sign(.9,.55,-1.95,3.25,5.48,word('शुभ','#b8860b',110));sign(.9,.55,1.95,3.25,5.48,word('लाभ','#b8860b',110));
for(const x of[-10.9,-8.4,-5.9,-3.1,3.1,5.9,8.4,10.9])sign(1.4,.45,x,3.4,5.47,(c,w,h)=>{c.fillStyle='#211a16';c.fillRect(0,0,w,h);c.strokeStyle='#d8d0b8';c.lineWidth=3;c.strokeRect(5,5,w-10,h-10);for(const u of[.14,.28,.72,.86]){c.beginPath();c.moveTo(w*u,14);c.lineTo(w*u+11,h/2);c.lineTo(w*u,h-14);c.lineTo(w*u-11,h/2);c.closePath();c.stroke()}c.strokeStyle='#d4a93a';c.lineWidth=6;c.beginPath();c.arc(w/2,h/2,h*.26,0,7);c.stroke()});
for(const x of[-4.5,4.5])sign(1.15,1.15,x,3.38,5.49,(c,w)=>{c.translate(w/2,w/2);c.fillStyle='#fff';c.beginPath();for(let i=0;i<48;i++){const q=i*Math.PI/24,d=i%2?108:128;c.lineTo(Math.cos(q)*d,Math.sin(q)*d)}c.fill();c.fillStyle='#1d1713';c.beginPath();c.arc(0,0,98,0,7);c.fill();c.fillStyle='#e8b93a';c.font='bold 130px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ॐ',0,8)});
// left veranda furniture: water tank, cot
[[.9,0x8e9aa6,1.9],[2.4,0x8e9aa6,1.9],[4,0x23539c,2.4]].forEach(([z,c,h])=>{cyl(.65,.65,h,c,-12.3,h/2,z);for(const k of[.2,.5,.8])cyl(.67,.67,.07,0x4a86c8,-12.3,h*k,z)});
cot(-4.3,1.5,2,.9);quilt(-3.8,.8,1.5,.7,.18,.7,0x222228,0x44444c);
// right veranda steps and green curtain
for(let i=0;i<2;i++)box(1.6,.2,.3,0x55504a,9.3,-.3-i*.2,5.65+i*.3);
for(let i=0;i<14;i++)cyl(.11,.15,3.4,i%2?0x17604a:0x1d7358,10.4+i*.14,1.1,5.6+(i%2)*.06,S,8);
box(.7,1.7,.6,0x26282b,10.9,.25,6.2);box(1.2,.9,.8,0x7d8288,12.7,-.15,6.6);box(1,.3,.7,0xd8d4cc,12.7,.45,6.6);

// boundary walls, roof items, flag, trees
box(.25,3.6,29,0xf1e6c0,-13.2,1.2,13);box(.25,2.6,28.5,0xf1e6c0,16.3,.7,13.2);box(3.8,4.6,.25,0xf1e6c0,14.4,1.7,-.1);
for(const x of[-2.6,-1.7,-.9,0,.8,2,3.6,4.8,6.6]){cyl(.2,.14,.25,x>4?0xd8b040:0xe8e4da,x,4.25,5.3);for(let i=0;i<5;i++)ball(.15,i%2?0x4f8a35:0x78a83f,x+(i-2)*.09,4.45+(i%3)*.08,5.3)}
cyl(.03,.03,4,0x555555,1.5,6,4.5);const fs=new THREE.Shape();fs.moveTo(0,0);fs.lineTo(-.95,-1.1);fs.lineTo(0,-1.5);
const flag=new THREE.Mesh(new THREE.ShapeGeometry(fs),new THREE.MeshBasicMaterial({color:0xe8501e,side:2}));flag.position.set(1.5,8,4.5);S.add(flag);
let sd=3;const rn=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(let i=0;i<190;i++){const x=rn()*44-22;ball(.8+rn()*1.1,[0x4f7a40,0x5f8c4a,0x446c38][i%3],x,2.2+rn()*2.6+(Math.abs(x)<8?1:0),-13-rn()*6)}
const clouds=[];for(let i=0;i<9;i++){const g=new THREE.Group();g.position.set(rn()*160-80,30+rn()*14,-70-rn()*40);S.add(g);for(let k=0;k<6;k++){const m=new THREE.Mesh(new THREE.SphereGeometry(2+rn()*3,10,8),new THREE.MeshBasicMaterial({color:0xf6f8fb,transparent:true,opacity:.75}));m.position.set(k*3,rn()*1.5,0);m.scale.y=.45;g.add(m)}clouds.push(g)}

// courtyard things
const G0=-.6;
function chair(x,z,c,ry){const g=new THREE.Group();g.position.set(x,G0,z);g.rotation.y=ry;S.add(g);box(.6,.07,.58,c,0,.48,0,g);for(const a of[-.25,.25])for(const b of[-.24,.24])cyl(.035,.03,.48,c,a,.24,b,g);
 for(const a of[-.26,0,.26])box(.06,.55,.05,c,a,.78,-.27,g);box(.6,.14,.06,c,0,1.02,-.27,g);box(.6,.07,.06,c,0,.78,-.27,g);for(const a of[-.3,.3]){box(.07,.06,.56,c,a,.72,0,g);box(.06,.24,.06,c,a,.6,.22,g)}}
chair(-3,13,0x8a4a30,2.1);chair(-2.9,11.9,0xe89098,.8);chair(2,13.6,0x2b3138,.1);
box(.8,.45,.6,0x6a2f20,-.6,-.2,13);box(.7,.08,.5,0x333030,-.6,.06,13);for(const a of[-.3,.3])for(const b of[-.2,.2])box(.07,.2,.07,0x4a2218,-.6+a,-.5,13+b);
function yardCot(x,z){const g=new THREE.Group();g.position.set(x,G0,z);S.add(g);for(const a of[-1,1])for(const b of[-.4,.4])cyl(.05,.04,.55,WOOD,a*.95,.27,b,g);box(2,.09,.9,WOOD,0,.52,0,g);box(1.9,.05,.8,0xb8bcc0,0,.59,0,g)}
yardCot(1.6,8);yardCot(-3.6,8.3);
ball(.35,0xe8d860,1.1,-.5,11.6).scale.set(1.3,.4,1);
cyl(.55,.55,.35,0x8a867e,-10.8,-.43,8.6);cyl(.2,.17,.35,WHITE,-9.8,-.43,9.3);

function wheel(r,w,x,y,z,p){const a=cyl(r,r,w,0x17171a,x,y,z,p,28);a.rotation.x=Math.PI/2;const h=cyl(r*.5,r*.5,w+.03,0xc4c4c8,x,y,z,p);h.rotation.x=Math.PI/2}
