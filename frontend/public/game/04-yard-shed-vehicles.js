// ---------- far side: cattle shed ----------
const farG=new THREE.Group();S.add(farG);G=farG;
box(22,3.8,.25,0xe9e6df,-2.2,1.3,29);box(21.6,.12,3.8,0x4a4540,-2.3,3,27.3);for(let i=0;i<44;i++)box(.07,.05,3.9,0x6a6560,-13+i*.5,3.09,27.3);
for(const x of[-13,-8,-2.5,3,8.4]){cyl(.06,.06,3.6,0x6a4030,x,1.2,25.6)}
box(21.4,.03,3.4,0x9a7a58,-2.3,-.575,27.3);
G=S;
function sack(x,y,z,c){const m=ball(.42,c,x,y,z);m.scale.set(1.35,.55,.85);return m}
for(let r=0;r<5;r++)for(let i=0;i<6-Math.floor(r/2);i++)sack(3.4+i*.85+(r%2)*.35,-.35+r*.4,28.2,[0xd8c860,0x7fb070,0xc8d8d0,0xe4ddc8,0xb8a878][(i+r*2)%5]);
for(let i=0;i<5;i++)ball(.45,0xeeeae0,8+Math.sin(i*2)*.5,-.3+(i>2?.35:0),27.6+Math.cos(i*3)*.5);
function cow(x,z,ry,c){const g=new THREE.Group();g.position.set(x,H0,z);g.rotation.y=ry;S.add(g);const o=(r,a,b,d,sx,sy,sz,col=c)=>{const m=ball(r,col,a,b,d,g);m.scale.set(sx,sy,sz);return m};
 o(.45,0,.95,0,1.6,.95,.85);o(.3,-.25,1.3,0,1.2,.8,.8);o(.2,.75,1.2,0,1.3,1.4,.8).rotation.z=-.6;o(.19,1.02,1.45,0,1.2,1,.9);o(.11,1.22,1.34,0,1.4,.9,.9,0x5a4034);
 for(const d of[-.17,.17]){cyl(0,.04,.2,0xe8dcc0,.96,1.68,d,g,8).rotation.x=d*2;o(.09,.93,1.53,d*1.5,.6,.5,1.6);ball(.025,0x14100e,1.15,1.5,d*.85,g)}
 for(const a of[-.48,.45])for(const b of[-.22,.22]){cyl(.1,.055,.72,c,a,.4,b,g,10);cyl(.065,.07,.09,0x2a2018,a,.045,b,g,10)}
 cyl(.02,.015,.8,c,-.75,.75,0,g,8).rotation.z=-.15;o(.07,-.82,.33,0,1,2,1,0x4a3020)}
cow(1.6,27,-1.9,0x9a5a30);cow(-3.6,27.2,.5,0xb07038);cow(-8.6,26.9,2.6,0xa0622c);
G=farG;for(const x of[-5.5,.5]){cyl(.02,.02,.3,0x333333,x,2.8,27);for(let i=0;i<3;i++){const m=box(.7,.02,.12,0x3a3a3a,x+Math.cos(i*2.09)*.4,2.62,27+Math.sin(i*2.09)*.4);m.rotation.y=-i*2.09}}
G=S;
// mango tree, plant pots, drum
rod([-9.5,-.6,21],[-9.2,2.4,21],.16,0x7a6450);rod([-9.3,1.5,21],[-10.3,3.4,20.6],.08,0x7a6450);rod([-9.25,2,21],[-8.4,3.8,21.4],.08,0x7a6450);
for(let i=0;i<420;i++){const u=rn()*6.283,v=Math.acos(2*rn()-1),r=Math.cbrt(rn());const m=ball(.22,[0x4f8a35,0x6aa042,0x86b04c,0x3f7530][i%4],-9.3+Math.sin(v)*Math.cos(u)*1.8*r,3.4+Math.cos(v)*1.7*r,21+Math.sin(v)*Math.sin(u)*1.8*r);m.scale.set(.5,1,.35);m.rotation.set(rn(),rn()*6,rn()-.5)}
for(let i=0;i<8;i++){const x=-10.8+i*.45,z=21.9+(i%2)*.4;cyl(.17,.12,.3,i%3?0xe8e4da:0xb8603a,x,-.45,z);for(let k=0;k<6;k++)ball(.11,k%2?0x4f8a35:0x86b04c,x+Math.sin(k*2)*.13,-.18+(k%3)*.07,z+Math.cos(k*2)*.13)}
cyl(.48,.48,1.15,0x2a86d8,-6.8,-.03,21.3);for(const y of[.2,.45])cyl(.5,.5,.05,0x2270b8,-6.8,y,21.3);for(const x of[-7.7,-8.2])cyl(.2,.2,.45,WHITE,x,-.38,21.2);
// charpai and metal cot
yardCot(-4.6,17.2);yardCot(3.6,9.8);box(.5,.14,.7,0x5a7a74,4.3,.06,9.8);
// main gate with canopy
G=farG;
box(2.75,3.8,.25,0xf1e6c0,10.22,1.3,27.3);box(.35,3.8,.25,0xf1e6c0,16.15,1.3,27.3);
for(const d of[1,-1]){const g=new THREE.Group();g.position.set(13.65-d*2.05,-.6,27.35);farG.add(g);for(const y of[.25,1.5,2.75])box(2,.12,.08,0x2a1c18,d*1.02,y,0,g);for(let i=0;i<12;i++)box(.06,2.7,.05,i%3?0x2a1c18:0xb08a40,d*(.08+i*.172),1.5,0,g);box(2,1,.04,0x3a241c,d*1.02,.75,0,g);MAINGATE.push({g,d})}
for(const x of[11.45,15.85]){box(.35,4.6,.45,0xf1e6c0,x,1.7,27.2);const m=cyl(.55,.16,.9,0xf1e6c0,x,3.7,27.2,S,4);m.rotation.y=Math.PI/4}
box(5.3,.28,1.5,0xf1e6c0,13.65,4.3,27.1);box(5.6,.16,1.7,0x6a4a35,13.65,4.52,27.1);
G=S;
// yellow bench under a small tin cover
box(2,.08,.6,0xe8c830,9.6,-.15,26.4);box(2,.6,.08,0xe8c830,9.6,.25,26.7);for(const x of[8.7,10.5])cyl(.04,.04,2.8,0xd8d8d8,x,.8,26.6);box(2.4,.08,1.3,0x9aa2a8,9.6,2.2,26.4);
// blue farm tractor
const tr=new THREE.Group();tr.position.set(10.6,H0,18.5);tr.rotation.y=-.25;S.add(tr);const BL=0x1f4fa8;
for(const z of[-1,1]){wheel(.95,.5,1,.95,z*.85,tr);wheel(.55,.3,-1.5,.55,z*.8,tr);for(const[x,r]of[[1,.56],[-1.5,.3]]){const h=cyl(r,r,.06,WHITE,x,x>0?.95:.55,z*(x>0?1.12:.97),tr);h.rotation.x=Math.PI/2;const q=cyl(r*.3,r*.3,.09,BL,x,x>0?.95:.55,z*(x>0?1.14:.99),tr);q.rotation.x=Math.PI/2}
 box(1.3,.12,.55,0xd8dade,1,2.02,z*.95,tr)}
box(1.7,.55,.75,BL,-1,1.45,0,tr);box(1.8,.55,.6,0x1a3a78,-.6,.95,0,tr);box(.08,.5,.6,0x222222,-1.87,1.42,0,tr);box(.9,.5,.9,0xd8dade,.45,1.45,0,tr);box(.45,.12,.45,0x222222,1,1.75,0,tr);box(.1,.45,.45,0x222222,1.22,1.98,0,tr);
cyl(.07,.07,1.3,0x222222,-.9,2.3,.25,tr);const st=mesh(new THREE.TorusGeometry(.22,.035,8,24),0x222222,.45,2.05,0,tr);st.rotation.set(Math.PI/2,.5,0);
for(const x of[.3,1.5])for(const z of[-.75,.75])cyl(.035,.035,1.55,0x2a2a2a,x,2.6,z,tr);box(1.8,.1,1.8,0x7a8078,.9,3.4,0,tr);
sign3=new THREE.Mesh(new THREE.PlaneGeometry(1,.16),new THREE.MeshBasicMaterial({map:canvasTex(256,40,word('FARMTRAC','#fff',34)),transparent:true}));sign3.position.set(-1,1.58,.39);tr.add(sign3);
// rotavator and covered cage
box(.7,.45,2.4,0xd8641c,15.5,0,12);for(let i=0;i<11;i++){const t2=mesh(new THREE.TorusGeometry(.24,.04,6,10),0x2a2a2a,15.1,-.33,10.95+i*.21);t2.rotation.y=Math.PI/2}rod([15.3,.2,11.4],[15.6,.9,12],.05,0x2a2a2a);rod([15.3,.2,12.6],[15.6,.9,12],.05,0x2a2a2a);
for(let i=0;i<=8;i++){cyl(.02,.02,1.3,0x222222,14.9,.05,14.5+i*.3);cyl(.02,.02,1.3,0x222222,15.9,.05,14.5+i*.3)}
const camo=canvasTex(128,128,(c,w)=>{c.fillStyle='#d8d8d0';c.fillRect(0,0,w,w);for(let i=0;i<160;i++){c.fillStyle=['#55584e','#9a9c90','#2e302c'][i%3];c.beginPath();c.ellipse(rn()*w,rn()*w,3+rn()*8,2+rn()*4,rn()*3,0,7);c.fill()}});
const cv=new THREE.Mesh(new THREE.BoxGeometry(1.15,.5,2.6),new THREE.MeshLambertMaterial({map:camo}));cv.position.set(15.4,.55,15.7);cv.castShadow=true;S.add(cv);
// motorcycles
function bike(x,z,ry,c){const g=new THREE.Group();BIKES.push(g);g.position.set(x,H0,z);g.rotation.y=ry;S.add(g);for(const a of[-.65,.65]){mesh(new THREE.TorusGeometry(.3,.075,10,28),0x151517,a,.37,0,g);mesh(new THREE.TorusGeometry(.17,.02,6,20),SILVER,a,.37,0,g)}
 box(.55,.28,.24,0x333336,0,.45,0,g);const tk=ball(.2,c,.12,.82,0,g);tk.scale.set(1.5,.8,.85);box(.62,.1,.24,0x17171a,-.32,.8,0,g);box(.3,.16,.2,c,-.7,.76,0,g);
 for(const d of[-.09,.09]){const f=cyl(.025,.025,.8,SILVER,.55,.68,d,g);f.rotation.z=.3}box(.06,.05,.6,0x222222,.43,1.08,0,g);ball(.1,SILVER,.52,.96,0,g);const ex=cyl(.05,.06,.8,SILVER,-.35,.32,.17,g);ex.rotation.z=Math.PI/2}
bike(-4.3,6.2,.4,0x1a1a1e);bike(5.5,25,1.2,0x1f4fa8);bike(7,25.2,1.6,0x222228);
// cot with checked cover on the left veranda, trunk, steel pot
box(2.4,.18,1,0x26262a,-9,.75,1.2);for(let i=0;i<12;i++)box(.1,.19,1.01,0xe4e4e4,-10.1+i*.2,.75,1.2);box(2.4,.14,1,0x7a2f28,-9,.6,1.2);for(const a of[-1,1])for(const b of[-.4,.4])cyl(.07,.05,.55,0x7a2f28,-9+a*1.05,.28,1.2+b);
box(.9,.3,.45,0xb8bab4,-9.2,.15,2.4);ball(.25,0xd0d4d8,-7.9,.22,2.3);cyl(.1,.13,.14,0xd0d4d8,-7.9,.5,2.3);
// grandmother sitting at the veranda edge
const am=new THREE.Group();am.position.set(-3.1,0,5.15);S.add(am);box(.75,.25,.7,0x6a1828,0,.13,.05,am);cyl(.2,.3,.6,0x7a1c30,0,.55,0,am);ball(.14,0xa87050,0,1.02,.02,am);ball(.145,0xa8a4a0,0,1.07,-.03,am);ball(.08,0x9a9692,0,1.02,-.16,am);
box(.16,.7,.06,0x7a1c30,.1,.6,.22,am).rotation.z=.5;for(const d of[-1,1])cyl(.055,.045,.5,0xa87050,d*.27,.48,.1,am).rotation.z=d*.3;
// things he cannot walk through: [x1,x2,z1,z2]
const blocks=[[-3.4,-2.6,11.5,13.4],[1.6,2.4,13.2,14],[-1,-.2,12.6,13.4],[.6,2.6,7.5,8.5],[-4.6,-2.6,7.8,8.8],[2.6,4.6,9.3,10.3],[-5.6,-3.6,16.7,17.7],[-11.4,-10.2,8,9.2],
 [-13,-11.6,.2,4.7],[-10.3,-7.7,.6,2.7],[-5.3,-3.3,1,2],[-3.6,-2.6,4.7,5.5],[10.2,12.4,5.3,6.6],[2.7,6,0,1.3],[4.8,6.2,2.1,4.1],[8.5,9.9,1.4,3.4],[11,12.4,0,4.8],
 [14.7,16.2,10.7,17.2],[-9.9,-8.8,20.6,21.4],[-11.1,-6.2,20.8,22.6],[3,9,27.2,29],[.6,2.6,26.4,27.6],[-4.6,-2.6,26.6,27.8],[-9.6,-7.6,26.3,27.5],[8.6,10.6,26,27],
 [4.6,6,-5.6,-3.1],[-6,-5.2,-3.3,-1],[-3.7,-2.3,-10,-9.3],[2.3,4.8,-10,-9.2],[-1.45,-1.1,-1.5,-.3],[1.1,1.45,-1.5,-.3]];
for(const x of[-12.3,-9.8,-7,-4.1,-1.75,1.75,4.1,7,9.8,12.2])blocks.push([x-.25,x+.25,5,5.5]);
const floorAt=(x,z)=>z>.2&&Math.abs(x)>1.8&&x>-12.35&&x<12.35&&z<5.52?0:(x>8.5&&x<10.1&&z<6.1&&z>=5.52?-.3:G0);
const free=(x,z)=>(z>.45?x>-12.8&&x<15.9&&z<28.6:z>-.6?Math.abs(x)<1.05:Math.abs(x)<5.75&&z>-9.8)&&!blocks.some(b=>x>b[0]-.25&&x<b[1]+.25&&z>b[2]-.25&&z<b[3]+.25);
