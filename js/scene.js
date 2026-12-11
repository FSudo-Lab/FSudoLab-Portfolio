// 3D hero: shelf scene, Sudo mascot, art-style switching
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {DecalGeometry} from 'three/addons/geometries/DecalGeometry.js';
import {STYLES,STYLISE_FRAG,SUDO_LOOK} from './art-styles.js';

const canvas=document.getElementById('c'), box=canvas.parentElement;
let renderer;
try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,preserveDrawingBuffer:new URLSearchParams(location.search).has('debug')});}
catch(e){document.getElementById('loading').textContent='3D needs WebGL. The project list below still works.';throw e;}
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;

const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,.1,200);
const pmrem=new THREE.PMREMGenerator(renderer);
const envTex=pmrem.fromScene(new RoomEnvironment(),.04).texture;

// sky dome
const skyCv=document.createElement('canvas');skyCv.width=16;skyCv.height=256;
const skyTex=new THREE.CanvasTexture(skyCv);skyTex.colorSpace=THREE.SRGBColorSpace;
const sky=new THREE.Mesh(new THREE.SphereGeometry(90,32,16),new THREE.MeshBasicMaterial({map:skyTex,side:THREE.BackSide,fog:false,depthWrite:false}));
sky.userData.skip=true;scene.add(sky);
function paintSky(top,hor,ground){const g=skyCv.getContext('2d');const gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,top);gr.addColorStop(.5,hor);gr.addColorStop(.56,ground||hor);gr.addColorStop(1,ground||hor);g.fillStyle=gr;g.fillRect(0,0,16,256);skyTex.needsUpdate=true}

// lights
const hemi=new THREE.HemisphereLight(0xffffff,0xd9ccff,.6);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1e0,2.2);sun.position.set(5,9,6);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:1,far:30});sun.shadow.bias=-.0005;scene.add(sun);

// ground
const plane=new THREE.Mesh(new THREE.CircleGeometry(40,64),new THREE.MeshStandardMaterial({color:'#e4dbff',roughness:.95}));
plane.rotation.x=-Math.PI/2;plane.receiveShadow=true;plane.userData.plane=true;plane.userData.ground=true;scene.add(plane);
const stageDisc=new THREE.Mesh(new THREE.CylinderGeometry(6.2,6.4,.25,64),new THREE.MeshStandardMaterial({color:'#f6f3ff',roughness:.6}));
stageDisc.position.y=.125;stageDisc.receiveShadow=true;stageDisc.userData.ground=true;scene.add(stageDisc);

// hero blob
const blobGroup=new THREE.Group();scene.add(blobGroup);
const blobGeo=mergeVertices(new THREE.IcosahedronGeometry(1.25,5));const basePos=blobGeo.attributes.position.array.slice();
const blob=new THREE.Mesh(blobGeo,new THREE.MeshPhysicalMaterial({color:'#6b3cf5',roughness:.28,clearcoat:.8,clearcoatRoughness:.2}));
blob.castShadow=true;blob.userData.hero=true;blobGroup.add(blob);
const white=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.3}),black=new THREE.MeshStandardMaterial({color:'#15111f',roughness:.2});
for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.26,24,16),white);e.position.set(s*.42,.25,1.08);e.userData.hero=true;
 const p=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),black);p.position.set(0,-.02,.17);p.userData.hero=true;e.add(p);blobGroup.add(e)}
blobGroup.position.y=1.6;

// Sudo, the FSudoLab mascot (assets/sudo.glb + face atlas, from the FSudoLab site repo). Falls back to the plain blob above if it can't load.
const SUDO={ready:false,cell:7,blinkAt:2.4,hover:false,group:null,body:null,face:null,tex:null,halo:null,S:1.62};

function sudoCell(i){if(!SUDO.tex||SUDO.cell===i)return;SUDO.cell=i;SUDO.tex.offset.set((i%4)/4,1-(Math.floor(i/4)+1)/4);needFrame=true}
async function loadSudo(){
 try{
  const [mod,tex]=await Promise.all([import('../assets/sudo-glb.js'),new THREE.TextureLoader().loadAsync('assets/sudo-face.webp')]);
  const bin=Uint8Array.from(atob(mod.default),c=>c.charCodeAt(0)).buffer;
  const g=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(bin,'');
  let src=null;g.scene.traverse(o=>{if(!src&&o.isMesh)src=o});if(!src)return;
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',src.geometry.getAttribute('position').clone());if(src.geometry.index)geo.setIndex(src.geometry.index.clone());geo.computeVertexNormals();geo.computeBoundingBox();
  const mat=new THREE.ShaderMaterial({toneMapped:false,
   vertexShader:`varying vec3 vN;varying vec3 vObj;void main(){vObj=position;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
   fragmentShader:`varying vec3 vN;varying vec3 vObj;${SUDO_LOOK}
void main(){vec3 col=sudoShade(normalize(vN),(vObj.y+1.)*.5);
 if(vObj.z>0.){float b=(1.-smoothstep(.05,.075,length(vObj.xy-vec2(.283,.732))))*.14+(1.-smoothstep(.028,.044,length(vObj.xy-vec2(.378,.512))))*.12+(1.-smoothstep(.022,.038,length(vObj.xy-vec2(.441,.291))))*.1;col=mix(col,vec3(.933,.855,1.),clamp(b,0.,.22));}
 gl_FragColor=vec4(col,1.);}`});
  const body=new THREE.Mesh(geo,mat);body.castShadow=true;Object.assign(body.userData,{hero:true,accent:true,styleColor:'#8453f2'});
  const P=geo.attributes.position;let faceZ=.7;for(let v=0;v<P.count;v++){const x=P.getX(v),y=P.getY(v),z=P.getZ(v);if(Math.abs(x)<.1&&Math.abs(y-.43)<.06&&z>faceZ)faceZ=z}
  body.updateMatrixWorld(true);
  const dg=new DecalGeometry(body,new THREE.Vector3(0,(.0898+.6)/2,faceZ),new THREE.Euler(0,0,0),new THREE.Vector3(.8504,.5102,1.2));
  tex.colorSpace=THREE.SRGBColorSpace;tex.repeat.set(.25,.25);tex.anisotropy=4;SUDO.tex=tex;SUDO.cell=-1;sudoCell(7);
  const face=new THREE.Mesh(dg,new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:false}));
  face.userData.skip=true;face.renderOrder=3;
  const hc=document.createElement('canvas');hc.width=hc.height=128;const hg=hc.getContext('2d'),gr=hg.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(170,130,255,.55)');gr.addColorStop(.55,'rgba(170,130,255,.18)');gr.addColorStop(1,'rgba(170,130,255,0)');hg.fillStyle=gr;hg.fillRect(0,0,128,128);
  const ht=new THREE.CanvasTexture(hc);ht.colorSpace=THREE.SRGBColorSpace;
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:ht,depthWrite:false,transparent:true,toneMapped:false,fog:false}));halo.scale.set(3.6,3.6,1);halo.position.set(0,.05,-.9);halo.userData.skip=true;halo.renderOrder=-1;
  const grp=new THREE.Group();grp.add(halo,body,face);
  const S=SUDO.S;grp.scale.setScalar(S);grp.position.y=.32-1.6-geo.boundingBox.min.y*S;grp.userData.baseY=grp.position.y;
  blobGroup.children.forEach(c=>c.visible=false);blobGroup.add(grp);
  Object.assign(SUDO,{ready:true,group:grp,body,face,halo});
  applyStyle();styleLights();needFrame=true;
 }catch(e){console.warn('Sudo model not loaded, using the plain blob',e)}
}

// project toys
const P=window.PROJECTS, toys=[];
const geoFor={sphere:()=>new THREE.SphereGeometry(.42,32,20),torus:()=>new THREE.TorusGeometry(.36,.15,20,48),box:()=>new THREE.BoxGeometry(.66,.66,.66),cone:()=>new THREE.ConeGeometry(.42,.85,32),octa:()=>new THREE.OctahedronGeometry(.5),cyl:()=>new THREE.CylinderGeometry(.34,.34,.75,32),dodeca:()=>new THREE.DodecahedronGeometry(.46),knot:()=>new THREE.TorusKnotGeometry(.3,.1,96,14),capsule:()=>new THREE.CapsuleGeometry(.25,.45,8,20)};
const pedMat=new THREE.MeshStandardMaterial({color:'#f1edff',roughness:.5});
P.forEach((p,i)=>{
 const a=((i+.5)/P.length)*Math.PI*2+Math.PI/2, r=4.6;
 const g=new THREE.Group();g.position.set(Math.cos(a)*r,.25,Math.sin(a)*r*.82);scene.add(g);
 const ped=new THREE.Mesh(new THREE.CylinderGeometry(.55,.62,.5,32),pedMat);ped.position.y=.25;ped.castShadow=ped.receiveShadow=true;ped.userData.ground=true;g.add(ped);
 const t=new THREE.Mesh(geoFor[p.shape](),new THREE.MeshStandardMaterial({color:p.color,roughness:.35,metalness:.05}));
 t.position.y=1.05;t.castShadow=true;t.userData.toy=p.id;g.add(t);
 if(!p.url){const ring=new THREE.Mesh(new THREE.TorusGeometry(.62,.035,8,48),new THREE.MeshStandardMaterial({color:'#f0a020',emissive:'#a86000',emissiveIntensity:.3}));ring.rotation.x=Math.PI/2;ring.position.y=.52;g.add(ring)}
 toys.push({g,t,i,p});
});

/* ---------- many-artstyle ---------- */
const matCache=new Map(),gradCache={};
const snapU={value:new THREE.Vector2(150,150)};
function gradTex(n){if(gradCache[n])return gradCache[n];const d=new Uint8Array(n*4);for(let i=0;i<n;i++){const v=Math.round(255*Math.pow((i+.5)/n,.8));d.set([v,v,v,255],i*4)}const t=new THREE.DataTexture(d,n,1,THREE.RGBAFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return gradCache[n]=t}
const tmpHSL={};
function styledMat(o,s,mesh){
 const key=s.id+o.uuid+(mesh.userData.plane?'p':'');if(matCache.has(key))return matCache.get(key);
 const col=mesh.userData.styleColor?new THREE.Color(mesh.userData.styleColor):o.color?o.color.clone():new THREE.Color('#ffffff');
 if(mesh.userData.hero){col.getHSL(tmpHSL);if(tmpHSL.s>.2)col.setHSL(tmpHSL.h,tmpHSL.s,Math.max(tmpHSL.l,.3));}
 else if(!mesh.userData.plane){col.getHSL(tmpHSL);if(tmpHSL.l<.15)col.lerp(new THREE.Color('#c8c8c8'),.18);}
 if(mesh.userData.plane&&s.plane)col.set(s.plane);
 let m;
 if(s.mat==='toon')m=new THREE.MeshToonMaterial({color:col,gradientMap:gradTex(s.steps||3)});
 else if(s.mat==='basic')m=new THREE.MeshBasicMaterial({color:col});
 else if(s.mat==='ink'){const isGround=mesh.userData.ground||mesh.userData.plane;m=new THREE.MeshBasicMaterial({color:isGround?s.paper:(mesh===blob||mesh.userData.accent?'#d4342c':'#16131c')});}
 else{m=new THREE.MeshLambertMaterial({color:col,flatShading:true});
  m.onBeforeCompile=sh=>{sh.uniforms.uSnap=snapU;sh.vertexShader='uniform vec2 uSnap;\n'+sh.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvec4 q=gl_Position;q.xy=floor(q.xy/q.w*uSnap+.5)/uSnap*q.w;gl_Position=q;')};
  m.customProgramCacheKey=()=>'ps1snap';}
 if(o.emissive&&m.emissive){m.emissive.copy(o.emissive);m.emissiveIntensity=o.emissiveIntensity??1}
 m.transparent=o.transparent;m.opacity=o.opacity;m.side=o.side;m.name=o.name;
 matCache.set(key,m);return m;
}
let cur=STYLES[0];
function applyStyle(){scene.traverse(n=>{if(!n.isMesh||n.userData.skip)return;n.userData.orig??=n.material;n.material=cur.mat==='pbr'?n.userData.orig:styledMat(n.userData.orig,cur,n)})}
function styleLights(){
 if(SUDO.halo)SUDO.halo.visible=cur.mat==='pbr';
 if(cur.mat==='pbr'){scene.environment=envTex;scene.environmentIntensity=.55;hemi.intensity=.6;hemi.color.set('#ffffff');hemi.groundColor.set('#d9ccff');sun.intensity=2.2;sun.color.set('#fff1e0');paintSky('#cbb8ff','#f3eeff','#e4dbff');scene.fog=new THREE.Fog('#efe9ff',22,70);}
 else{scene.environment=null;hemi.intensity=1.25;hemi.color.set('#ffffff');hemi.groundColor.set('#ffffff');sun.intensity=2.0;sun.color.set('#fff0dc');const sk=cur.sky||['#ffffff','#ffffff'];paintSky(sk[0],sk[1],cur.plane||sk[1]);scene.fog=new THREE.Fog(sk[1],28,80);}
}

// stylise pass
let rt=null;
const U={tCol:{value:null},tDep:{value:null},res:{value:new THREE.Vector2()},scr:{value:new THREE.Vector2()},near:{value:camera.near},far:{value:camera.far},exposure:{value:1},
 edge:{value:0},edgeW:{value:1},edgeA:{value:1},edgeCol:{value:new THREE.Color()},lineOnly:{value:0},lineBg:{value:new THREE.Color()},poster:{value:0},sat:{value:1},sepia:{value:0},grain:{value:0},
 halftone:{value:0},paper:{value:new THREE.Color()},comic:{value:0},cutout:{value:0},pixel:{value:0},levels:{value:0},dither:{value:0},palN:{value:0},pal:{value:Array.from({length:16},()=>new THREE.Vector3())}};
const quadMat=new THREE.ShaderMaterial({uniforms:U,toneMapped:false,depthTest:false,depthWrite:false,
 vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}`,
 fragmentShader:`${STYLISE_FRAG}`});
const quadScene=new THREE.Scene(),quadCam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
quadScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),quadMat));
const lc=(c,hex)=>c.setStyle(hex||'#000000',THREE.LinearSRGBColorSpace);
function buildTarget(){
 const db=renderer.getDrawingBufferSize(new THREE.Vector2());U.scr.value.copy(db);
 if(cur.mat==='pbr'||db.x<2||db.y<2){if(rt){rt.dispose();rt=null}return}
 let w=db.x,h=db.y;if(cur.pixel){h=cur.pixel;w=Math.max(1,Math.round(h*db.x/db.y))}
 if(rt&&rt.width===w&&rt.height===h)return;if(rt)rt.dispose();
 const f=cur.pixel?THREE.NearestFilter:THREE.LinearFilter;
 rt=new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,minFilter:f,magFilter:f,depthTexture:new THREE.DepthTexture(w,h,THREE.UnsignedIntType)});
 U.tCol.value=rt.texture;U.tDep.value=rt.depthTexture;U.res.value.set(w,h);snapU.value.set(w/2,h/2);
}
function setUniforms(){const s=cur;
 U.edge.value=s.edge||0;U.edgeW.value=s.edgeW||1;U.edgeA.value=s.edgeA??1;lc(U.edgeCol.value,s.edgeCol);U.lineOnly.value=s.lineOnly||0;lc(U.lineBg.value,s.lineBg);
 U.poster.value=s.poster||0;U.sat.value=s.sat??1;U.sepia.value=s.sepia||0;U.grain.value=s.grain||0;U.halftone.value=s.halftone||0;lc(U.paper.value,s.paper||'#ffffff');
 U.comic.value=s.comic||0;U.cutout.value=s.cutout||0;U.pixel.value=s.pixel?1:0;U.levels.value=s.levels||0;U.dither.value=s.dither||0;
 const pal=s.palette||[];U.palN.value=pal.length;pal.forEach((h,i)=>{const c=new THREE.Color().setStyle(h,THREE.LinearSRGBColorSpace);U.pal.value[i].set(c.r,c.g,c.b)});
 U.exposure.value=s.mat==='basic'||s.mat==='ink'?1.15:1.05;
}
const sel=document.getElementById('styleSel'),pick=document.getElementById('pickList');
sel.innerHTML=STYLES.map((s,i)=>`<option value="${s.id}">${i+1}. ${s.name}</option>`).join('');
pick.innerHTML=STYLES.map((s,i)=>`<li><button type="button" data-id="${s.id}" aria-pressed="false"><b>${i+1}</b>${s.name}</button></li>`).join('');
function setStyle(id,save=true){
 cur=STYLES.find(s=>s.id===id)||STYLES[0];
 applyStyle();styleLights();setUniforms();buildTarget();
 sel.value=cur.id;for(const b of pick.querySelectorAll('button'))b.setAttribute('aria-pressed',b.dataset.id===cur.id);
 document.body.classList.toggle('dark-hero',!cur.light);
 if(save)try{localStorage.setItem('fsl-style',cur.id)}catch(e){}
 needFrame=true;
}
sel.addEventListener('change',()=>setStyle(sel.value));
pick.addEventListener('click',e=>{const b=e.target.closest('button');if(b)setStyle(b.dataset.id)});
addEventListener('keydown',e=>{if(e.target.closest('input,select,textarea'))return;const n=e.key==='0'?10:+e.key;if(n>=1&&n<=10&&!e.metaKey&&!e.ctrlKey&&!e.altKey)setStyle(STYLES[n-1].id)});

// size, interaction
let needFrame=true;
function resize(){const w=box.clientWidth,h=box.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();if(rt){rt.dispose();rt=null}buildTarget();needFrame=true}
new ResizeObserver(resize).observe(box);
const mouse=new THREE.Vector2(),aim=new THREE.Vector2(),ray=new THREE.Raycaster();let hover=null;
function pickToy(ev){const r=canvas.getBoundingClientRect();const v=new THREE.Vector2(((ev.clientX-r.left)/r.width)*2-1,-((ev.clientY-r.top)/r.height)*2+1);ray.setFromCamera(v,camera);const hit=ray.intersectObjects(toys.map(t=>t.t))[0];return hit?toys.find(t=>t.t===hit.object):null}
canvas.addEventListener('pointermove',ev=>{const r=canvas.getBoundingClientRect();mouse.set(((ev.clientX-r.left)/r.width)*2-1,((ev.clientY-r.top)/r.height)*2-1);hover=pickToy(ev);if(SUDO.ready){const r2=canvas.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2(((ev.clientX-r2.left)/r2.width)*2-1,-((ev.clientY-r2.top)/r2.height)*2+1),camera);SUDO.hover=ray.intersectObject(SUDO.body).length>0}canvas.style.cursor=hover?'pointer':'default'});
canvas.addEventListener('pointerleave',()=>{hover=null;SUDO.hover=false;mouse.set(0,0)});
canvas.addEventListener('click',ev=>{const t=pickToy(ev);if(t)window.focusProject(t.p.id)});
let visible=true;new IntersectionObserver(es=>{visible=es[0].isIntersecting}).observe(box);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

// animate
const clock=new THREE.Clock();let T=0,fixedT=null;
function update(dt){
 T+=reduce?0:dt;const t=fixedT??T;
 if(SUDO.ready){const g=SUDO.group,q=Math.sin(t*3.1),S=SUDO.S;g.scale.set(S*(1-q*.014),S*(1+q*.028),S*(1-q*.014));g.position.y=g.userData.baseY;g.rotation.z=Math.sin(t*1.3)*.05;
  if(t>SUDO.blinkAt){sudoCell(5);if(t>SUDO.blinkAt+.13){SUDO.blinkAt=t+2.2+((t*7.31)%1)*2.6;sudoCell(SUDO.hover?15:7)}}else sudoCell(SUDO.hover?15:7);}
 else{ const pos=blobGeo.attributes.position.array;
 for(let i=0;i<pos.length;i+=3){const x=basePos[i],y=basePos[i+1],z=basePos[i+2];const k=1+.07*Math.sin(x*2.2+t*1.4)*Math.sin(y*2.6+t*1.1)+.05*Math.sin(z*3.1-t*1.7)+.03*Math.sin((x+y)*4+t*2.3);pos[i]=x*k;pos[i+1]=y*k;pos[i+2]=z*k}
 blobGeo.attributes.position.needsUpdate=true;blobGeo.computeVertexNormals();}
 blobGroup.position.y=1.6+Math.sin(t*1.6)*.12;blobGroup.rotation.y=Math.sin(t*.5)*.35+aim.x*.5;blobGroup.rotation.x=aim.y*.2;
 toys.forEach(o=>{const h=hover===o;o.t.rotation.y+=(h?2.4:.6)*(reduce?0:dt);o.t.position.y=1.05+Math.sin(t*1.3+o.i)*.08+(h?.25:0);o.t.scale.setScalar(THREE.MathUtils.lerp(o.t.scale.x,h?1.18:1,.15))});
 aim.lerp(mouse,.05);
 const wide=camera.aspect<1;const camShift=camera.aspect>1.3&&innerWidth>600?3.0:0;const R=wide?14:12.6;const ang=t*.05+aim.x*.18;
 camera.position.set(Math.sin(ang)*R,wide?4.4:4.2-aim.y*.6,Math.cos(ang)*R);camera.lookAt(wide?0:-camShift,wide?1.3:1.2,0);
}
function draw(){
 if(cur.mat==='pbr'){renderer.setRenderTarget(null);renderer.render(scene,camera);return}
 if(!rt)buildTarget();if(!rt)return;renderer.setRenderTarget(rt);renderer.render(scene,camera);renderer.setRenderTarget(null);renderer.render(quadScene,quadCam);
}
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);if(!visible&&!needFrame)return;update(dt);draw();needFrame=false}

let start='soft';try{start=localStorage.getItem('fsl-style')||start}catch(e){}
const q=new URLSearchParams(location.search).get('style');if(q)start=q;
resize();setStyle(start,false);document.getElementById('loading').remove();loop();loadSudo();
if(new URLSearchParams(location.search).has('debug'))window.__dbg={setStyle,setTime:v=>{fixedT=v;update(0);draw()},STYLES};
