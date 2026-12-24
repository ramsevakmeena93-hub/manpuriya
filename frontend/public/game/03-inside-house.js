// ---------- inside the house ----------
const PINK=0xf0d3da,MAR=0x742746,TEAK=0x8a5a26,ORG=0xeaa038,H0=-.6;
const hallF=new THREE.Mesh(new THREE.PlaneGeometry(12,10),new THREE.MeshLambertMaterial({map:floorTex,color:0x9a938a}));hallF.rotation.x=-Math.PI/2;hallF.position.set(0,H0+.01,-5.1);hallF.receiveShadow=true;S.add(hallF);
box(12.2,4.3,.2,PINK,0,1.5,-10.2);for(const x of[-6.1,6.1])box(.2,4.3,10,PINK,x,1.5,-5.2);
for(const x of[-3.65,3.65])box(4.7,4.2,.06,PINK,x,1.5,-.25);
const hr=new THREE.Group();roof2.add(hr);box(12.2,.1,10.2,0xeeeaf0,0,3.65,-5.2,hr);
for(const x of[-2,2])box(.35,.3,10,PINK,x,3.45,-5.2,hr);
for(const z of[-.45,-9.95]){box(12,.12,.1,MAR,0,3.53,z,hr);box(12,.05,.11,ORG,0,3.44,z,hr)}
for(const x of[-5.95,-2.22,2.22,5.95]){box(.1,.12,10,MAR,x,3.55,-5.2,hr);box(.11,.05,10,ORG,x,3.47,-5.2,hr)}
medallion(-4,3.59,-5,2.4,HC,hr);medallion(4,3.59,-5,2.4,HC,hr);medallion(0,3.59,-2.4,2.6,VC,hr);
// skylight with creeper
box(2.3,.02,2.3,MAR,0,3.59,-6,hr);box(1.9,.02,1.9,0xdfe8f0,0,3.575,-6,hr);for(let i=-4;i<5;i++){box(.04,.03,1.9,0x3a2a1c,i*.22,3.555,-6,hr);box(1.9,.03,.04,0x3a2a1c,0,3.55,-6+i*.22,hr)}
cyl(.008,.008,.8,0xcccccc,0,3.15,-5.6,hr);cyl(.2,.13,.28,0xd8d8d0,0,2.7,-5.6,hr);for(let i=0;i<40;i++)ball(.055,i%2?0x3f7530:0x6aa042,Math.sin(i*2.4)*.3*(1+(i%3)*.4),3.5-(i%9)*.12,-5.6+Math.cos(i*1.7)*.3,hr).scale.y=.45;
const bulb=new THREE.PointLight(0xfff1dc,.45,13);bulb.position.set(0,2.8,-5);S.add(bulb);
// doors and windows: built facing +z, then turned onto a wall
function opening(x,z,ry,door){const g=new THREE.Group();g.position.set(x,H0,z);g.rotation.y=ry;S.add(g);if(door){const pv=new THREE.Group();pv.position.set(-.42,0,.14);g.add(pv);box(.84,2.25,.05,0x7a4a20,.42,1.13,0,pv);for(const y of[.6,1.65])box(.6,.75,.02,0x9a6a30,.42,y,.035,pv);ball(.035,0xd0b040,.72,1.1,.07,pv);const c=new THREE.Vector3(0,0,.5).applyAxisAngle(new THREE.Vector3(0,1,0),ry);DOORS.push({pv,open:false,x:x+c.x,z:z+c.z})}
 if(door){box(1.35,2.85,.04,MAR,0,1.42,0,g);box(1.17,2.76,.06,0xf8eef0,0,1.38,.005,g);box(1,2.65,.08,TEAK,0,1.32,.01,g);box(.84,2.55,.1,0x1a1214,0,1.27,.015,g);for(let i=-3;i<4;i++)box(.03,.3,.02,0x1a1214,i*.12,2.45,.08,g);box(.84,.07,.03,TEAK,0,2.27,.08,g);
  for(let i=-6;i<7;i++){ball(.045,i%2?0xf08a20:0xe8c030,i*.065,2.22-Math.abs(i%3)*.04,.11,g);cyl(.02,0,.18,i%2?0xf4f0e8:0xc0402a,i*.065,2.08,.1,g,6)}}
 else{box(1.7,1.35,.04,MAR,0,1.55,0,g);box(1.54,1.2,.06,0xf8eef0,0,1.55,.005,g);box(1.4,1.06,.08,TEAK,0,1.55,.01,g);for(const a of[-.44,0,.44]){box(.36,.9,.1,0x17100e,a,1.55,.015,g);for(const k of[-.08,.08])box(.015,.9,.02,0x8a8a8a,a+k,1.55,.07,g)}}}
opening(-1,-10.08,0,true);opening(1,-10.08,0,true);opening(-4.9,-10.08,0,true);opening(-3,-10.08,0,false);opening(3.3,-10.08,0,false);opening(5,-10.08,0,true);
opening(-5.98,-7,Math.PI/2,false);opening(-5.98,-4.6,Math.PI/2,true);opening(5.98,-7.2,-Math.PI/2,true);
// washer, cooler, table, chair, shoe rack, clothes
box(1.1,1,.6,0x1f2430,-3,-.1,-9.7);box(1.2,.05,.7,0xdfe2e4,-3,.43,-9.7);
box(.85,1.5,.6,0xe6e8ea,4.2,.15,-9.65);box(.87,.3,.62,0x23478a,4.2,-.45,-9.65);for(let i=0;i<8;i++)box(.6,.03,.02,0x555a60,4.2,.1+i*.08,-9.33);
function table(x,z,w,d,ry){const g=new THREE.Group();g.position.set(x,H0,z);g.rotation.y=ry;S.add(g);box(w,.12,d,0x2a1a18,0,.62,0,g);for(const a of[-1,1])for(const b of[-1,1]){cyl(.07,.05,.57,0x3a2224,a*(w/2-.12),.28,b*(d/2-.12),g);ball(.09,0x3a2224,a*(w/2-.12),.34,b*(d/2-.12),g)}}
table(5.35,-4.3,2.2,1.1,Math.PI/2);cyl(.2,.17,.45,WHITE,5.4,-.37,-5.1);box(.3,.14,.18,0xd84a20,5.3,.14,-3.8);
chair(-5.5,-2.8,0x3a2a26,Math.PI/2);for(let j=0;j<4;j++){box(.4,.03,.9,0x222222,-5.75,-.45+j*.3,-1.6);for(let i=0;i<3;i++)box(.25,.12,.2,(i+j)%3?0xeeeeee:0x222222,-5.75,-.37+j*.3,-1.88+i*.28)}
box(1.6,.05,.05,0x6a4a30,3.2,.75,-9.55);for(let i=0;i<9;i++)box(.17,.65+(i%3)*.12,.08,[0x23304a,0x1c1c20,0x6a7a92,0xd8d8d8,0x1f8a8a][i%5],2.5+i*.18,.4,-9.52);
// ornate black gates, opened inwards
const gateTex=canvasTex(256,640,(c,w,h)=>{c.fillStyle='#141315';c.fillRect(0,0,w,h);const ln=(a,b,d,e)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};
 c.strokeStyle='#777b80';c.lineWidth=3;for(const[y0,y1]of[[250,325],[505,630]]){c.save();c.beginPath();c.rect(8,y0,240,y1-y0);c.clip();for(let x=-200;x<460;x+=22){ln(x,y0,x+130,y1);ln(x+130,y0,x,y1)}c.restore()}
 c.strokeStyle='#d9dade';c.lineWidth=8;for(const x of[30,226])for(let y=20;y<480;y+=38){if(y>230&&y<330)continue;c.beginPath();c.ellipse(x,y+19,8,17,0,0,7);c.stroke()}
 c.strokeStyle='#d7ad3c';c.lineWidth=9;for(const k of[0,1,2,3]){c.beginPath();c.arc(128+Math.cos(k*1.571)*30,125+Math.sin(k*1.571)*30,25,0,7);c.stroke()}
 c.fillStyle='#c4472c';c.fillRect(108,105,40,40);c.fillRect(118,380,20,80);c.beginPath();c.moveTo(78,345);c.lineTo(178,345);c.lineTo(128,410);c.fill();c.fillStyle='#d9dade';c.fillRect(70,325,116,20);c.beginPath();c.arc(128,465,28,Math.PI,0);c.fill();
 for(const x of[75,181]){c.strokeStyle='#c4472c';c.lineWidth=9;c.beginPath();c.arc(x,568,38,0,7);c.stroke();c.strokeStyle='#d7ad3c';c.lineWidth=4;for(let q=0;q<12;q++)ln(x,568,x+Math.cos(q*.524)*32,568+Math.sin(q*.524)*32)}
 c.strokeStyle='#b8bcc2';c.lineWidth=7;for(const y of[4,245,330,500,636])ln(0,y,w,y);ln(4,0,4,h);ln(252,0,252,h)});
for(const d of[-1,1]){const g=new THREE.Group();g.position.set(d*1.22,H0,-.3);g.rotation.y=d*.18;S.add(g);HALLGATE.push({g,d});
 for(const off of[-.026,.026]){const m=new THREE.Mesh(new THREE.PlaneGeometry(1.15,2.75),new THREE.MeshLambertMaterial({map:gateTex,side:2}));m.position.set(off,1.4,-.58);m.rotation.y=Math.PI/2;g.add(m)}
 box(.04,2.8,1.17,0x141315,0,1.4,-.58,g);for(let i=0;i<8;i++)cyl(0,.035,.22,0xd0d2d6,0,2.9,-.08-i*.14,g,8)}
sign(2.55,.36,0,2.83,.06,(c,w,h)=>{c.fillStyle='#d8d6cf';c.fillRect(0,0,w,h);c.fillStyle='#3a2420';c.fillRect(2,3,w-4,h-6);c.strokeStyle='#e8e6e0';c.lineWidth=2;for(let x=0;x<w;x+=12){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}c.fillStyle='#e8c24a';c.font='bold 17px serif';c.textAlign='center';c.textBaseline='middle';c.fillText('शुभे',22,h/2);c.fillText('लाभे',w-22,h/2);c.font='bold 30px serif';c.fillText('ॐ',w/2,h/2)});
box(2.9,.12,.06,0x6a5a40,0,3.12,.08);for(const x of[-1.4,1.4])box(.1,3.7,.06,0x6a5a40,x,1.25,.04);
