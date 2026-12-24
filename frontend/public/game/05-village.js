// ---------- village outside the walls ----------
G=S;const PI2=Math.PI/2;
let sv=11;const rv=(a=1,b=0)=>b+(sv=(sv*16807)%2147483647)/2147483647*a;
// lanes (world x,z), traced loosely from the map views
const LANES=[
 {w:7,c:'#a89478',p:[[-500,44],[-230,44],[-120,42],[-60,37],[0,39],[34,39],[70,33],[120,12],[232,0]]},
 {w:4.5,c:'#a08c70',p:[[30,39],[31,10],[28,-20],[34,-52],[60,-70],[232,-96]]},
 {w:4,c:'#9c8a6e',p:[[-34,38],[-33,8],[-40,-24],[-70,-48],[-232,-80]]},
 {w:3.5,c:'#998668',p:[[-6,40],[-4,66],[-18,94],[-20,150],[-8,232]]},
 {w:3.5,c:'#998668',p:[[-33,-20],[0,-30],[30,-24]]},
 {w:10,c:'#77756f',p:[[-232,66],[-90,106],[40,160],[150,232]]}];
function laneDist(x,z){let best=99;for(const l of LANES)for(let i=1;i<l.p.length;i++){const[ax,az]=l.p[i-1],[bx,bz]=l.p[i],dx=bx-ax,dz=bz-az,u=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)));best=Math.min(best,Math.hypot(x-ax-u*dx,z-az-u*dz)-l.w/2)}return best}
const home=(x,z,m)=>x>-13-m&&x<16+m&&z>-11-m&&z<29+m,core=(x,z)=>Math.hypot(x/78,(z-18)/70)<1;
// patchwork fields painted on the ground, like the satellite view
const hedges=[];
const landT=canvasTex(2048,2048,(c)=>{const K=2048/480,X=x=>(x+240)*K;c.fillStyle='#8b7a58';c.fillRect(0,0,2048,2048);
 const cols=['#3f6b34','#4d7c3a','#35592f','#6d5844','#574636','#8a7650','#5c7f3c','#7d8a48'];
 for(let z=-240;z<240;){const h=rv(22,20);for(let x=-240;x<240;){const w=rv(34,22),k=cols[Math.floor(rv(8))];c.fillStyle=k;c.fillRect(X(x),X(z),w*K,h*K);c.strokeStyle='rgba(0,0,0,.16)';c.lineWidth=2;const v=rv()>.5;for(let q=3;q<(v?w:h)*K;q+=9){c.beginPath();if(v){c.moveTo(X(x)+q,X(z));c.lineTo(X(x)+q,X(z+h))}else{c.moveTo(X(x),X(z)+q);c.lineTo(X(x+w),X(z)+q)}c.stroke()}
   c.strokeStyle='#a2906c';c.lineWidth=5;c.strokeRect(X(x),X(z),w*K,h*K);if(rv()>.45)for(let q=0;q<w;q+=rv(5,3))hedges.push([x+q,z+rv(2,-1)]);x+=w}z+=h}
 for(let i=0;i<5000;i++){const a=rv(6.283),r=Math.sqrt(rv());c.fillStyle=['rgba(160,138,104,.5)','rgba(130,110,82,.45)','rgba(175,155,122,.4)'][i%3];c.beginPath();c.arc(X(Math.cos(a)*r*74),X(18+Math.sin(a)*r*66),rv(18,6),0,7);c.fill()}
 c.lineCap=c.lineJoin='round';for(const l of LANES){for(const[k,extra]of[['#6f624c',1.6],[l.c,0]]){c.strokeStyle=k;c.lineWidth=(l.w+extra)*K;c.beginPath();l.p.forEach((q,i)=>i?c.lineTo(X(q[0]),X(q[1])):c.moveTo(X(q[0]),X(q[1])));c.stroke()}}});
landT.anisotropy=8;
const land=new THREE.Mesh(new THREE.PlaneGeometry(480,480),new THREE.MeshLambertMaterial({map:landT}));land.rotation.x=-PI2;land.position.y=-.64;land.receiveShadow=true;S.add(land);
// village houses: flat roofs with parapets, tin sheds, verandas
const placed=[];
function house(x,z,w,d,h,c,ry){const g=new THREE.Group();g.position.set(x,-.6,z);g.rotation.y=ry;S.add(g);box(w,h,d,c,0,h/2,0,g);
 const tin=rv()>.72;
 if(tin){const t=box(w+.6,.08,d+.8,0x8f9498,0,h+.3,0,g);t.rotation.x=.12;for(let i=-4;i<5;i++)box(.05,.04,d+.8,0x6f7478,i*w/9,h+.36,0,g).rotation.x=.12}
 else{box(w+.3,.18,d+.3,0xaaa69c,0,h+.09,0,g);for(const a of[-1,1]){box(w+.3,.45,.14,c,0,h+.4,a*(d/2+.08),g);box(.14,.45,d,c,a*(w/2+.08),h+.4,0,g)}if(rv()>.6){cyl(.45,.45,.8,0x1d1f22,w/4,h+.6,-d/4,g);box(1.6,1.5,1.4,c,-w/4,h+.9,-d/4,g)}}
 box(1.1,2,.08,[0x4a2c1c,0x2c5a6a,0x2f6a3a][Math.floor(rv(3))],0,1,d/2+.03,g);box(1.4,.12,.1,0xe8e0d0,0,2.08,d/2+.04,g);
 for(const a of[-w/3,w/3]){box(.85,.8,.08,0x26323e,a,1.55,d/2+.03,g);box(.06,.8,.1,0xd8d0c0,a,1.55,d/2+.04,g)}
 box(w,.35,1.3,0x8a7c68,0,.17,d/2+.65,g);if(rv()>.4){box(w+.2,.1,1.5,0x9a5a40,0,2.45,d/2+.7,g);for(const a of[-w/2+.2,0,w/2-.2])cyl(.08,.08,2.1,0xe8e0d0,a||w/4,1.4,d/2+1.25,g,8)}
 const cs=Math.abs(Math.cos(ry)),sn=Math.abs(Math.sin(ry)),hw=(w*cs+d*sn)/2,hd=(w*sn+d*cs)/2;blocks.push([x-hw,x+hw,z-hd,z+hd]);placed.push([x,z,Math.max(hw,hd)])}
const HC2=[0xd9d2c4,0xc9c4ba,0xf0d9a8,0xd9e4ea,0xf2c4a8,0xb8785a,0xcfe0b8,0xf3efe2];
const free2=(x,z,r)=>!home(x,z,r+3)&&laneDist(x,z)>r+.8&&!placed.some(p=>Math.hypot(x-p[0],z-p[1])<r+p[2]+1.2)&&!(Math.hypot(x+56,z-39)<9)&&!(x>18&&x<30&&z>44&&z<56);
for(let i=0,n=0;i<1400&&n<46;i++){const x=rv(150,-75),z=rv(130,-50),w=rv(5,5),d=rv(4,4),r=Math.max(w,d)/2+.8;if(!core(x,z)||!free2(x,z,r))continue;house(x,z,w,d,rv(1.2,2.7),HC2[n%8],Math.round(rv(3))*PI2+rv(.3,-.15));n++}
// trees, drawn as instances so there can be hundreds
const spots=[];
for(let i=0;i<900&&spots.length<190;i++){const x=rv(190,-95),z=rv(170,-70);if(free2(x,z,1.6))spots.push([x,z,rv(.6,.8)])}
hedges.forEach(([x,z])=>{if(spots.length<900&&!core(x,z)&&laneDist(x,z)>2&&!home(x,z,6))spots.push([x,z,rv(.6,.6)])});
{const dm=new THREE.Object3D(),col=new THREE.Color();const trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.28,2.8,6),mat(0x5e4a3a),spots.length),crown=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),new THREE.MeshLambertMaterial({color:0xffffff}),spots.length*5);
 spots.forEach(([x,z,k],i)=>{dm.position.set(x,-.6+1.4*k,z);dm.scale.setScalar(k);dm.rotation.set(0,0,0);dm.updateMatrix();trunk.setMatrixAt(i,dm.matrix);
  for(let q=0;q<5;q++){dm.position.set(x+Math.sin(q*2.4)*1.1*k*(q?1:0),-.6+(3.1+(q%3)*.45)*k,z+Math.cos(q*2.4)*1.1*k*(q?1:0));dm.scale.set(k*rv(.5,1),k*rv(.4,.8),k*rv(.5,1));dm.rotation.set(rv(3),rv(3),rv(3));dm.updateMatrix();crown.setMatrixAt(i*5+q,dm.matrix);crown.setColorAt(i*5+q,col.setHex([0x2f5a2a,0x3f6e32,0x4d7f38,0x365f30,0x5a8a40][Math.floor(rv(5))]))}
  if(Math.abs(x)<100&&Math.abs(z)<100)blocks.push([x-.2,x+.2,z-.2,z+.2])});S.add(trunk,crown)}
// wells, haystacks, poles with wires
function well(x,z){const m=mesh(new THREE.CylinderGeometry(1.5,1.5,.8,24,1,true),0x9a948a,x,-.2,z);m.material=new THREE.MeshLambertMaterial({color:0x9a948a,side:2});const w=cyl(1.45,1.45,.05,0x1f3038,x,-.5,z);const rim=mesh(new THREE.TorusGeometry(1.5,.12,8,24),0xb8b2a6,x,.2,z);rim.rotation.x=PI2;blocks.push([x-1.6,x+1.6,z-1.6,z+1.6])}
well(42,52);well(-52,-12);
for(const[x,z]of[[20,-24],[24,-27],[-45,14],[50,18],[-12,-42],[44,-30]]){cyl(1.3,1.5,1.3,0xc8a850,x,.05,z);cyl(0,1.45,1.2,0xb89840,x,1.3,z);blocks.push([x-1.5,x+1.5,z-1.5,z+1.5])}
for(let x=-100;x<=100;x+=25){const z=x<-40?32:x>50?44:44.5;cyl(.1,.14,6.5,0x8a8a86,x,2.65,z);box(1.4,.1,.1,0x6a6a66,x,5.7,z);blocks.push([x-.2,x+.2,z-.2,z+.2]);if(x<100){const nz=x+25<-40?32:x+25>50?44:44.5;for(const o of[-.6,.6])rod([x+o,5.75,z],[x+25+o,5.75,nz],.015,0x222222)}}
// ---------- Manpura name boards ----------
function board(w,h,x,y,z,ry,draw,p){const tex=canvasTex(1024,Math.round(1024*h/w),draw),g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;(p||S).add(g);
 for(const a of[0,Math.PI]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tex}));m.rotation.y=a;m.position.z=a?-.04:.04;g.add(m)}return g}
const line=(c,txt,x,y,px,col,max)=>{c.fillStyle=col;c.font='bold '+px+'px "Noto Sans Devanagari",sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,x,y,max)};
const brand=(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ff9a1f');g.addColorStop(1,'#c8400c');c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle='#ffd766';c.lineWidth=14;c.strokeRect(12,12,w-24,h-24);
 line(c,'॥ श्री राम ॥',w/2,h*.14,h*.11,'#fff3c4');line(c,'ग्राम मानपुरा',w/2,h*.45,h*.33,'#ffffff',w*.82);line(c,'में आपका हार्दिक स्वागत है',w/2,h*.71,h*.11,'#fff3c4',w*.9);line(c,'तहसील कुंभराज · जिला गुना (म.प्र.)',w/2,h*.87,h*.09,'#ffe9a8',w*.9);
 for(const x of[w*.07,w*.93])line(c,'ॐ',x,h*.45,h*.22,'#ffd766')};
// welcome arches on the front lane
for(const x of[-56,66]){const z=x<0?37.5:34.5;for(const d of[-5,5]){box(1.1,7,1.1,0xf1e2b8,x,2.9,z+d);for(const y of[.4,2.6,4.8])box(1.25,.3,1.25,0xb04a20,x,y,z+d);cyl(0,.75,1.1,0xe8b030,x,6.95,z+d);blocks.push([x-.6,x+.6,z+d-.6,z+d+.6])}
 box(.5,.5,11,0xb04a20,x,4.95,z);board(9,3.2,x,6.8,z,PI2,brand)}
// name board beside your gate, milestones, water tower, chaupal
board(5,2.2,6.5,1.9,33.6,0,brand);for(const d of[-2.3,2.3]){cyl(.1,.1,2,0x444444,6.5+d,.2,33.6);blocks.push([6.3+d,6.7+d,33.4,33.8])}
function stone(x,z,ry,a,b){const g=new THREE.Group();g.position.set(x,-.6,z);g.rotation.y=ry;S.add(g);box(1.3,1,.35,0xf2f0ea,0,.5,0,g);const t=cyl(.65,.65,.35,0xe8b820,0,1,0,g);t.rotation.x=PI2;board(1.2,.9,0,.6,.19,0,(c,w,h)=>{c.fillStyle='#f2f0ea';c.fillRect(0,0,w,h);line(c,a,w/2,h*.3,h*.32,'#111',w*.95);line(c,b,w/2,h*.72,h*.28,'#111')},g);blocks.push([x-.7,x+.7,z-.4,z+.4])}
stone(21,34.4,0,'मानपुरा','0 कि.मी.');stone(-70,44,PI2,'कुंभराज','2 कि.मी.');
for(const a of[-1.6,1.6])for(const b of[-1.6,1.6])cyl(.18,.22,9,0xb8b4a8,-48+a,3.9,-34+b);cyl(2.8,2.4,3,0xdcd6c8,-48,9.9,-34);cyl(0,2.9,.8,0xb04a20,-48,11.8,-34);blocks.push([-50,-46,-36,-32]);
for(let i=0;i<4;i++)board(3.4,1.2,-48+Math.sin(i*PI2)*2.83,9.9,-34+Math.cos(i*PI2)*2.83,i*PI2,(c,w,h)=>{c.fillStyle='#1d4f9a';c.fillRect(0,0,w,h);line(c,'मानपुरा',w/2,h/2,h*.7,'#fff',w*.9)});
// temple, hand pump, chaupal under a big tree
box(5,.4,5,0xd8d4cc,24,-.4,50);box(3,2.6,3,0xf4efe4,24,1.1,50);const sk=cyl(.2,1.9,3.4,0xe88a3a,24,4.1,50,S,4);sk.rotation.y=Math.PI/4;box(1,1.7,.1,0x5a1c10,24,.65,48.47);cyl(.04,.04,2,0x555555,24,6.7,50);box(1,.5,.03,0xff6a14,24.5,7.4,50);blocks.push([21.5,26.5,47.5,52.5]);
board(2.8,.6,24,2.75,48.4,Math.PI,(c,w,h)=>{c.fillStyle='#b8290c';c.fillRect(0,0,w,h);line(c,'जय श्री राम',w/2,h/2,h*.62,'#ffe9a8')});
cyl(.1,.12,1.1,0x555a60,9,-.05,44);rod([9,.5,44],[9.8,.75,44],.04,0x555a60);blocks.push([8.8,9.2,43.8,44.2]);
cyl(2.6,2.8,.7,0xc8bda8,-20,-.25,49);cyl(.45,.7,4,0x6a5040,-20,2,49);for(let i=0;i<16;i++)ball(1.3,[0x3f6e32,0x4d7f38][i%2],-20+Math.sin(i*2.4)*2.4*(i%3)/2,4.4+(i%4)*.5,49+Math.cos(i*2.4)*2.4*(i%3)/2);blocks.push([-22.8,-17.2,46.2,51.8]);
board(3,.8,-20,.9,46,Math.PI,(c,w,h)=>{c.fillStyle='#f4ead0';c.fillRect(0,0,w,h);line(c,'मानपुरा चौपाल',w/2,h/2,h*.6,'#8a2a10',w*.94)});
cow(5,45,1,0xb07038);cow(-9,33.5,4,0xd8d0c0);cow(40,42,2.5,0x3a2a22);
// villagers walking the lanes
const walkers=[[0,0xf2efe6,0x8a2a20],[1,0x7a1c50,0xd8b030],[2,0x2c5a8a,0x1a1a1a],[0,0xc8502a,0x8a2050],[3,0xe8e4da,0xe06a10],[1,0x3a6a3a,0x222222]].map(([li,c,cap],i)=>{const g=new THREE.Group();S.add(g);const lg=[-.11,.11].map(x=>{const h=new THREE.Group();h.position.set(x,.8,0);g.add(h);cyl(.09,.07,.8,0xe0dcd0,0,-.4,0,h,8);return h});cyl(.2,.27,.7,c,0,1.15,0,g);ball(.15,0xa8704e,0,1.68,0,g);ball(.17,cap,0,1.78,-.02,g).scale.y=.65;return{g,lg,l:LANES[li],d:i*37,v:.8+i*.08}});
function stroll(w,dt){const p=w.l.p,len=p.slice(1).map((q,i)=>Math.hypot(q[0]-p[i][0],q[1]-p[i][1])),L=Math.min(150,len.reduce((a,b)=>a+b,0));w.d+=dt*w.v;const m=w.d%(2*L),fwd=m<L;let u=fwd?m:2*L-m,i=0;while(i<len.length-1&&u>len[i])u-=len[i++];const a=p[i],b=p[i+1],f=Math.min(1,u/len[i]),dx=b[0]-a[0],dz=b[1]-a[1];
 w.g.position.set(a[0]+dx*f+dz/len[i]*(w.l===LANES[0]?4.2:1.1),-.62,a[1]+dz*f-dx/len[i]*(w.l===LANES[0]?4.2:1.1));w.g.rotation.y=Math.atan2(fwd?dx:-dx,fwd?dz:-dz);const s=Math.sin(w.d*4)*.45;w.lg[0].rotation.x=s;w.lg[1].rotation.x=-s}
// floating name for the sky view
const sky=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(1024,320,(c,w,h)=>{c.fillStyle='#d9560f';c.fillRect(20,20,w-40,h-70);c.beginPath();c.moveTo(w/2-40,h-52);c.lineTo(w/2,h-4);c.lineTo(w/2+40,h-52);c.fill();c.strokeStyle='#ffd766';c.lineWidth=10;c.strokeRect(34,34,w-68,h-98);line(c,'मानपुरा',w/2,h*.42,160,'#fff',w*.8)}),depthTest:false}));
sky.position.set(0,30,0);sky.scale.set(52,16,1);sky.visible=false;S.add(sky);
