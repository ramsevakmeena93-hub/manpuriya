// ---------- graphics ----------
R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.08;R.setPixelRatio(Math.min(devicePixelRatio,1.6));
const lin=c=>c.convertSRGBToLinear(),texDone=new Set(),matMap=new Map();
function upgrade(m){if(matMap.has(m))return matMap.get(m);let n=m;
 if(m.map&&!texDone.has(m.map)){texDone.add(m.map);m.map.encoding=THREE.sRGBEncoding;m.map.needsUpdate=true}
 if(m.isMeshLambertMaterial){n=new THREE.MeshStandardMaterial({color:m.color.clone(),map:m.map,roughness:.82,metalness:0,side:m.side,alphaTest:m.alphaTest,transparent:m.transparent,opacity:m.opacity});if(m.emissive)n.emissive.copy(m.emissive)}
 if(n.color)lin(n.color);if(n.emissive)lin(n.emissive);if(n.isMeshBasicMaterial||n.isSpriteMaterial)n.toneMapped=false;matMap.set(m,n);matMap.set(n,n);return n}
S.traverse(o=>{if(o.material&&!Array.isArray(o.material))o.material=upgrade(o.material);if(o.isInstancedMesh&&o.instanceColor){const a=o.instanceColor.array,c=new THREE.Color();for(let i=0;i<a.length;i+=3){lin(c.fromArray(a,i));c.toArray(a,i)}o.instanceColor.needsUpdate=true}});
for(const m of[shirt,pants,shoe,pagM]){matMap.set(m,m)}
// sky with sun, soft haze in the distance
const skyM=new THREE.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{sd:{value:new THREE.Vector3(.45,.55,.7).normalize()}},
 vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 sd;varying vec3 d;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(vec3(.80,.86,.90),vec3(.22,.47,.82),pow(y,.55));vec2 p=v.xz/(y+.12)*1.6;float k=n(p)*.55+n(p*2.3)*.3+n(p*5.1)*.15;c=mix(c,vec3(1.),smoothstep(.52,.82,k)*smoothstep(.02,.18,y)*.9);float s=max(dot(v,sd),0.);c+=vec3(1.,.82,.55)*(pow(s,500.)*1.6+pow(s,8.)*.18);gl_FragColor=vec4(c,1.);}'});
const dome=new THREE.Mesh(new THREE.SphereGeometry(900,24,16),skyM);S.add(dome);C.far=2000;C.updateProjectionMatrix();clouds.forEach(c=>c.visible=false);
S.fog=new THREE.Fog(new THREE.Color(0xc4d4e0).convertSRGBToLinear(),70,520);
S.children.forEach(o=>{if(o.isHemisphereLight){o.intensity=.62;lin(o.color.set(0xcfe2ff));lin(o.groundColor.set(0x8a7456))}});
lin(sun.color.set(0xffe4bc));sun.intensity=1.55;Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:70});sun.shadow.camera.updateProjectionMatrix();sun.shadow.mapSize.set(2048,2048);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;sun.shadow.radius=2.5;
// grass tufts that follow the player through open ground
const bladeT=canvasTex(128,128,c=>{for(let i=0;i<46;i++){const x=20+rv(88),l=rv(70,40);c.strokeStyle=['#5d7a2e','#7c9638','#98a84a','#4f6a28'][i%4];c.lineWidth=rv(3,2);c.beginPath();c.moveTo(x,128);c.quadraticCurveTo(x+rv(20,-10),128-l*.6,x+rv(44,-22),128-l);c.stroke()}});bladeT.encoding=THREE.sRGBEncoding;
const tuft=new THREE.PlaneGeometry(.7,.5);tuft.translate(0,.25,0);{const n=tuft.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0)}
{const ix=Array.from(tuft.index.array);for(let i=0,n=ix.length;i<n;i+=3)ix.push(ix[i],ix[i+2],ix[i+1]);tuft.setIndex(ix)}
const GN=1400,grass=new THREE.InstancedMesh(tuft,new THREE.MeshStandardMaterial({map:bladeT,alphaTest:.45,roughness:1}),GN);grass.receiveShadow=true;grass.frustumCulled=false;S.add(grass);
let gx=1e9,gz=1e9;const gd=new THREE.Object3D(),hh=(a,b)=>{const q=Math.sin(a*127.1+b*311.7)*43758.5453;return q-Math.floor(q)};
function regrass(px,pz){gx=px;gz=pz;let n=0;const ST=1.15,cx=Math.round(px/ST),cz=Math.round(pz/ST);
 for(let i=-22;i<=22&&n<GN;i++)for(let j=-22;j<=22&&n<GN;j++){const a=cx+i,b=cz+j,x=a*ST+hh(a,b)*1.1,z=b*ST+hh(b,a)*1.1;if(hh(a+7,b)>.62||home(x,z,1.5)||laneDist(x,z)<.5||(x<-240&&x>-500&&z>-80&&z<165)||Math.hypot(i,j)>22)continue;
  gd.position.set(x,-.64,z);gd.rotation.y=hh(a,b+3)*3.14;gd.scale.setScalar(.55+hh(a+1,b+1)*.8);gd.updateMatrix();grass.setMatrixAt(n++,gd.matrix)}grass.count=n;grass.instanceMatrix.needsUpdate=true}
// dust behind running feet and wheels
const dustT=canvasTex(64,64,c=>{const g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(196,170,130,.8)');g.addColorStop(1,'rgba(196,170,130,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});
const dust=Array.from({length:36},()=>{const d=new THREE.Sprite(new THREE.SpriteMaterial({map:dustT,transparent:true,depthWrite:false,opacity:0}));d.userData.t=0;S.add(d);return d});let di=0,dt0=0;
let slow=0,frames=0,ratio=Math.min(devicePixelRatio,1.6);
function fx(dt){const p=state==='drive'?ride.g.position:man.position;if(Math.hypot(p.x-gx,p.z-gz)>5)regrass(p.x,p.z);
 dt0-=dt;const v=state==='drive'?Math.abs(ride.v):state==='walk'&&jump<=0?spd:0;
 if(v>4&&dt0<=0&&!(Math.abs(p.x-1.5)<15&&p.z<28&&p.z>-11)){dt0=.06;const d=dust[di++%36];d.position.set(p.x+rv(.6,-.3),-.4,p.z+rv(.6,-.3));d.userData.t=1;d.userData.s=state==='drive'?2.2:.8}
 dust.forEach(d=>{if(d.userData.t>0){d.userData.t-=dt*1.3;d.scale.setScalar(d.userData.s*(1.8-d.userData.t));d.position.y+=dt*.5;d.material.opacity=Math.max(0,d.userData.t*.7)}});
 dome.position.copy(C.position)}
// lower the resolution on slower phones so controls stay smooth
function quality(raw){slow+=raw;frames++;if(frames>=60){const fps=frames/slow;frames=0;slow=0;if(fps<26&&ratio>.9){ratio-=.2;R.setPixelRatio(ratio);size()}}}
R.setAnimationLoop(()=>{const raw=clock.getDelta(),dt=Math.min(raw,.05);frame(dt);fx(dt);quality(raw);R.render(S,C)});
