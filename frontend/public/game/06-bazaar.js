// ---------- Kumbhraj town and bazaar ----------
const EXTRA=[],MARKS=[];
const townT=canvasTex(1024,1152,c=>{const K=3.2,X=x=>(x+560)*K,Z=z=>(z+150)*K;c.fillStyle='#96846a';c.fillRect(0,0,1024,1152);
 for(let i=0;i<2600;i++){c.fillStyle=['rgba(120,104,80,.35)','rgba(178,162,134,.35)','rgba(90,110,60,.25)'][i%3];c.beginPath();c.arc(rv(1024),rv(1152),rv(14,3),0,7);c.fill()}
 const road=(w,col,a,b)=>{c.strokeStyle=col;c.lineWidth=w*K;c.lineCap='round';c.beginPath();c.moveTo(X(a[0]),Z(a[1]));c.lineTo(X(b[0]),Z(b[1]));c.stroke()};
 road(11,'#66635e',[-500,44],[-240,44]);for(const x of[-262,-340,-400,-470])road(6,'#7d766a',[x,-80],[x,170]);for(const z of[-20,110])road(5,'#8a8072',[-500,z],[-250,z]);
});for(let x=-496;x<-244;x+=6)box(2.4,.01,.16,0xe8e2c8,x,-.62,44);
const tl=new THREE.Mesh(new THREE.PlaneGeometry(320,360),new THREE.MeshLambertMaterial({map:townT}));tl.rotation.x=-Math.PI/2;tl.position.set(-400,-.635,30);tl.receiveShadow=true;S.add(tl);
const reserved=[];const keep=(x,z,w,d)=>reserved.push([x-w/2,x+w/2,z-d/2,z+d/2]);
function sboard(w,h,x,y,z,ry,bg,t1,t2,p){return board(w,h,x,y,z,ry,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.strokeStyle='#ffd766';c.lineWidth=12;c.strokeRect(10,10,W-20,H-20);line(c,t1,W/2,t2?H*.38:H/2,H*(t2?.4:.5),'#fff',W*.9);if(t2)line(c,t2,W/2,H*.76,H*.2,'#ffe9a8',W*.9)},p)}
function person2(p,x,z,c,cap){const g=new THREE.Group();g.position.set(x,0,z);p.add(g);cyl(.14,.12,.8,0x2a2a30,0,.4,0,g);cyl(.22,.28,.7,c,0,1.15,0,g);ball(.16,0xa8704e,0,1.68,0,g);ball(.17,cap,0,1.77,-.02,g).scale.y=.65;return g}
// shops: id, name, line under it, colour, what they sell
function shop(x,z,ry,name,sub,col,id){const g=new THREE.Group();g.position.set(x,-.6,z);g.rotation.y=ry;S.add(g);
 box(9,.12,5,0xb8b0a0,0,.06,-2,g);box(9,4,.25,0xe8dcc0,0,2,-4.4,g);for(const a of[-4.4,4.4])box(.25,4,4.6,0xe8dcc0,a,2,-2.2,g);box(9.4,.25,5.2,0x8a8478,0,4.1,-2,g);
 box(9.4,.1,1.6,col,0,3.15,1,g).rotation.x=.2;sboard(9,1.5,0,4.95,.25,0,'#'+col.toString(16).padStart(6,'0'),name,sub,g);
 box(6,1,.7,0x6a4a30,-.6,.5,0,g);box(6.2,.1,.85,0xd8c8a8,-.6,1.05,0,g);person2(g,-1,-1.1,col,0x1c1712);
 for(let j=0;j<3;j++){box(8.2,.08,.6,0x6a4a30,0,1.1+j*.8,-4,g);for(let i=0;i<14;i++){const c=[0xd8402a,0x2a78c8,0xe8b830,0x3a9a50,0x9a3a9a,0xf0ece0][(i*3+j+x)%6|0]||0x2a78c8;
   if(id==='cloth')box(.42,.55,.14,c,-3.9+i*.6,1.45+j*.8,-3.95,g);else if(id==='sweet')ball(.2,[0xe8a020,0xd86a10,0xf0d890][i%3],-3.9+i*.6,1.34+j*.8,-4,g);else cyl(.16,.16,.42,c,-3.9+i*.6,1.36+j*.8,-4,g,10)}}
 if(id==='cloth')for(const[a,c]of[[3.1,0xc81e5a],[3.9,0x1e7ac8]]){cyl(.04,.04,1.2,0x555555,a,.6,.9,g);cyl(.18,.36,.9,c,a,1.6,.9,g);ball(.16,0xd8c0a0,a,2.25,.9,g)}
 if(id==='shoe')for(let i=0;i<8;i++)box(.34,.16,.55,[0x1d130e,0x7a4a20,0xf0f0f0,0x8a1a1a][i%4],-3+i*.6,1.2,.05,g);
 const f=new THREE.Vector3(-.6,0,1.5).applyAxisAngle(new THREE.Vector3(0,1,0),ry),cn=Math.abs(Math.cos(ry)),sn=Math.abs(Math.sin(ry)),o=new THREE.Vector3(0,0,-2.1).applyAxisAngle(new THREE.Vector3(0,1,0),ry),hw=(9.2*cn+4.9*sn)/2,hd=(9.2*sn+4.9*cn)/2;
 blocks.push([x+o.x-hw,x+o.x+hw,z+o.z-hd,z+o.z+hd]);keep(x,z-2*Math.cos(ry),12,9);
 EXTRA.push({x:x+f.x,z:z+f.z,r:3,label:()=>'Shop: '+name,go:()=>openShop(id,name)});MARKS.push([x,z,'#ffd23a'])}
shop(-274,54,Math.PI,'मानपुरा वस्त्र भंडार','कपड़े · पगड़ी · चश्मा',0xb0205a,'cloth');
shop(-286,34,0,'श्री बालाजी मिठाई','जलेबी · लड्डू',0xc8500c,'sweet');
shop(-288,54,Math.PI,"Mom's Fastfood & Bakery",'मॉम\'स फास्टफूड एंड बेकरी',0xd8801a,'food');
shop(-300,34,0,'शिव ट्रेडर्स','SHIV TRADERS · किराना',0x1c5a9a,'kirana');
shop(-312,54,Math.PI,'जूता घर','जूते · चप्पल',0x5a3a20,'shoe');
shop(-324,34,0,'चाय की टपरी','चाय · समोसा',0x2f7a3a,'tea');
shop(-326,54,Math.PI,'राम मेडिकल स्टोर','दवाइयाँ',0x108a70,'medical');
// welcome arch, petrol pump
for(const d of[-6.5,6.5]){box(1.2,7,1.2,0xf1e2b8,-246,2.9,44+d);cyl(0,.8,1.2,0xe8b030,-246,7,44+d);blocks.push([-246.6,-245.4,44+d-.6,44+d+.6])}
sboard(12.5,2.6,-246,6.2,44,Math.PI/2,'#c8400c','कुंभराज बाज़ार','धनिया की नगरी · जिला गुना');
box(9,.3,8,0xf0f0ee,-222,4,58);box(9.2,.5,8.2,0xc81e1e,-222,4.3,58);for(const a of[-3.5,3.5]){cyl(.2,.2,4.6,0xd8d8d8,-222+a,1.7,58);blocks.push([-222+a-.3,-222+a+.3,57.7,58.3])}
for(const a of[-1.4,1.4]){box(.8,1.6,.6,0x1c4a9a,-222+a,.2,58);box(.82,.4,.62,0xc81e1e,-222+a,.8,58);blocks.push([-222+a-.4,-222+a+.4,57.7,58.3])}
sboard(8,1.4,-222,5.3,53.8,Math.PI,'#12338a','हिंदुस्तान पेट्रोलियम','पेट्रोल पंप · कुंभराज');keep(-222,58,14,12);MARKS.push([-222,58,'#ff4040']);
EXTRA.push({x:-222,z:55.5,r:4.5,label:()=>'Fill petrol ₹200',go:()=>refuel()});
// dhaniya mandi
keep(-372,84,46,40);box(34,.15,12,0xb0a890,-372,-.53,94);for(let x=-388;x<=-356;x+=8){cyl(.15,.15,5,0x6a6a70,x,1.9,89);cyl(.15,.15,5,0x6a6a70,x,1.9,99)}box(36,.2,14,0x3a6ab0,-372,4.5,94);
for(let i=0;i<70;i++){const k=ball(.55,[0xb8a060,0xc8b070,0x8a9a50][i%3],-386+(i%14)*2.1,-.25+(i>55?.55:0),93+Math.floor((i%56)/14)*1.6);k.scale.set(1.3,.7,.9)}
for(let i=0;i<12;i++){const x=-388+i*3,z=75+(i%3)*3;cyl(0,1,.7,0x7a8a40,x,-.25,z)}
sboard(16,3,-372,6.4,87,Math.PI,'#2f6a2a','कृषि उपज मंडी, कुंभराज','धनिया मंडी');blocks.push([-389,-355,92,101]);MARKS.push([-372,84,'#60e060']);
EXTRA.push({x:-372,z:86,r:6,label:()=>G2.sack?'Sell धनिया (+₹600)':'Mandi: bring धनिया from home',go:()=>sell()});
EXTRA.push({x:5,z:25,r:2.4,label:()=>G2.sack?'धनिया already loaded':'Load धनिया sack',go:()=>load()});
// landmarks from the map
function temple(x,z,name,c){keep(x,z,14,14);box(8,.6,8,0xd8d4cc,x,-.3,z);box(5,3.6,5,0xf4efe4,x,1.8,z);const k=cyl(.3,3,5,c,x,6.1,z,S,4);k.rotation.y=Math.PI/4;cyl(.05,.05,2.5,0x555555,x,9.6,z);box(1.4,.8,.04,0xff6a14,x+.7,10.4,z);box(1.3,2.2,.1,0x5a1c10,x,1.1,z-2.52);sboard(5,1,x,3.9,z-2.65,Math.PI,'#b8290c',name);blocks.push([x-4,x+4,z-4,z+4]);MARKS.push([x,z,'#ff9a1f'])}
temple(-322,92,'गायत्री मंदिर',0xe8a83a);temple(-438,96,'शनि मंदिर',0x3a3a50);temple(-285,135,'टेकरी मंदिर',0xe86a2a);
function block2(x,z,w,d,h,c,name,sub,bg){keep(x,z,w+6,d+6);box(w,h,d,c,x,h/2-.6,z);box(w+.6,.4,d+.6,0x9a9488,x,h-.4,z);for(let a=-w/2+2;a<w/2-1;a+=3){box(1.2,1.4,.1,0x2a3a50,x+a,1.4,z+d/2+.04);box(1.2,1.4,.1,0x2a3a50,x+a,3.8,z+d/2+.04)}sboard(Math.min(w,14),1.8,x,h+.9,z+d/2,0,bg,name,sub);blocks.push([x-w/2,x+w/2,z-d/2,z+d/2]);MARKS.push([x,z,'#ffffff'])}
block2(-376,14,20,12,6,0xf4f4f0,'शासकीय अस्पताल','Government Hospital, कुम्भराज','#b01c2c');box(2.2,.6,.1,0xd01c2c,-376,4.9,20.1);box(.6,2.2,.1,0xd01c2c,-376,4.9,20.1);
block2(-296,-36,24,10,6,0xf0dca8,'सरस्वती विद्या मंदिर','हाई स्कूल, कुम्भराज','#1c4a8a');
block2(-372,-52,26,10,6,0xe8d0c0,'शासकीय कन्या उ.मा. विद्यालय','कुम्भराज','#7a2a5a');
block2(-208,104,26,14,7,0xc8ccd0,'गीतांजलि कोल्ड स्टोरेज','Geetanjali Cold Storage','#3a5a6a');
keep(-424,14,18,16);box(12,4.5,9,0xeaf2e6,-424,1.6,14);ball(3,0x3a9a6a,-424,3.9,14).scale.y=.9;for(const a of[-6.5,6.5]){cyl(.6,.7,10,0xeaf2e6,-424+a,4.4,18);ball(.8,0x3a9a6a,-424+a,9.6,18)}sboard(6,1.2,-424,3,18.7,0,'#1c6a4a','जामा मस्जिद');blocks.push([-431,-417,9.5,19]);MARKS.push([-424,14,'#ffffff']);
keep(-455,-32,40,34);cyl(17,17,.1,0x3a6a6a,-455,-.58,-32,S,40);for(let i=0;i<60;i++)cyl(.7,.7,.04,0x4a8a3a,-455+Math.cos(i*2.4)*rv(14,2),-.5,-32+Math.sin(i*2.4)*rv(14,2),S,9);blocks.push([-470,-440,-47,-17]);
// dense town houses, drawn as instances
{const list=[];for(let x=-500;x<-246;x+=8.5)for(let z=-80;z<160;z+=8.5){const hx=x+rv(1.6,-.8),hz=z+rv(1.6,-.8);
 if(Math.abs(hz-44)<12||[-262,-340,-400,-470].some(v=>Math.abs(hx-v)<6.5)||[-20,110].some(v=>Math.abs(hz-v)<6)||reserved.some(b=>hx>b[0]-3&&hx<b[1]+3&&hz>b[2]-3&&hz<b[3]+3)||rv()>.86)continue;list.push([hx,hz,rv(2.5,5),rv(2,5.5),rv(2.5,4.5),Math.floor(rv(8))])}
 const dm=new THREE.Object3D(),col=new THREE.Color(),mk=()=>new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshLambertMaterial({color:0xffffff}),list.length),body=mk(),roof=mk(),door=mk();
 list.forEach(([x,z,w,h,d,k],i)=>{const put=(m,px,py,pz,sx,sy,sz,c)=>{dm.position.set(px,py,pz);dm.scale.set(sx,sy,sz);dm.updateMatrix();m.setMatrixAt(i,dm.matrix);m.setColorAt(i,col.setHex(c))};
  put(body,x,h/2-.6,z,w+1,h,d+1,HC2[k]);put(roof,x,h-.5,z,w+1.4,.22,d+1.4,[0xaaa69c,0x9a968c,0x5a7aa8,0xb8b2a4][k%4]);put(door,x,.4,z+(z<44?1:-1)*(d+1.05)/2,1.1,2,.1,[0x4a2c1c,0x2c5a6a,0x2f6a3a][k%3]);blocks.push([x-(w+1)/2,x+(w+1)/2,z-(d+1)/2,z+(d+1)/2])});S.add(body,roof,door)}
// crowd in the bazaar
LANES.push({w:0,c:'#000',p:[[-350,42],[-252,42]]},{w:0,c:'#000',p:[[-262,48],[-350,48]]});
for(let i=0;i<10;i++){const g=new THREE.Group();S.add(g);const lg=[-.11,.11].map(x=>{const h=new THREE.Group();h.position.set(x,.8,0);g.add(h);cyl(.09,.07,.8,0x33333a,0,-.4,0,h,8);return h});cyl(.2,.27,.7,[0xf2efe6,0x7a1c50,0x2c5a8a,0xc8502a,0x3a6a3a][i%5],0,1.15,0,g);ball(.15,0xa8704e,0,1.68,0,g);ball(.17,[0x1a1a1a,0xe06a10,0x8a2050][i%3],0,1.78,-.02,g).scale.y=.65;walkers.push({g,lg,l:LANES[LANES.length-1-i%2],d:i*23,v:.7+(i%4)*.2})}
