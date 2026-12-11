// Sudo in every art style: the 16 sprite frames are redrawn on a canvas for the current style, so the Sudo who
// hops off the stage and stands in the project orbit matches the 3D stage. Each style is built once, then cached.
const CFG={
 soft:null, // the original frames
 cartoon:{sat:1.3,poster:5,outline:[4,'#1b1530']},
 line:{line:true},
 halftone:{halftone:5,sat:1.3},
 px16:{size:72,poster:10,dither:true,outline:[1,'#2a1f3d'],pixel:true},
 ink:{ink:['#d4342c','#efe8da'],pixel:true},
 comic:{poster:6,sepia:.3,sat:1.1,dots:true,outline:[4,'#20160f']},
 neon:{neon:['#e9c2ff','#b14dff']}, // [tube colour, glow colour]
 cutout:{poster:6,sat:1.1,outline:[7,'#ffffff']},
 ps1:{size:80,poster:10,dither:true,sat:1.15,pixel:true}
};
const N=16,SRC=Array.from({length:N},(_,i)=>`frames/frames/frame_${String(i+1).padStart(2,'0')}.png`);
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16-.5);
let srcImgs=null;
const loadSrc=()=>srcImgs||(srcImgs=Promise.all(SRC.map(u=>new Promise((ok,bad)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=bad;im.src=u}))));

// grow a 0/1 mask by one pixel; alternating square and plus shapes gives a round-ish outline
function grow(m,w,h,square){const o=new Uint8Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(m[i]){o[i]=1;continue}
  let hit=(x>0&&m[i-1])||(x<w-1&&m[i+1])||(y>0&&m[i-w])||(y<h-1&&m[i+w]);
  if(!hit&&square)hit=(x>0&&y>0&&m[i-w-1])||(x<w-1&&y>0&&m[i-w+1])||(x>0&&y<h-1&&m[i+w-1])||(x<w-1&&y<h-1&&m[i+w+1]);
  o[i]=hit?1:0}
 return o}

function draw(img,c){
 const W=c.size||img.naturalWidth,H=Math.round(W*img.naturalHeight/img.naturalWidth),n=W*H;
 const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d',{willReadFrequently:true});
 g.imageSmoothingQuality='high';g.drawImage(img,0,0,W,H);
 const id=g.getImageData(0,0,W,H),d=id.data,mask=new Uint8Array(n);
 for(let i=0;i<n;i++)mask[i]=d[i*4+3]>=128?1:0;
 const lum=i=>(.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2])/255;

 if(c.line){ // white lines only: the silhouette plus strong edges inside (eyes, mouth)
  const L=new Float32Array(n);for(let i=0;i<n;i++)L[i]=mask[i]?lum(i):0;
  const rim=grow(grow(mask,W,H,true),W,H,false),out=new Uint8Array(n);
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const i=y*W+x;
   if(rim[i]&&!mask[i]){out[i]=1;continue}
   if(!mask[i])continue;
   const gx=L[i-W+1]+2*L[i+1]+L[i+W+1]-L[i-W-1]-2*L[i-1]-L[i+W-1],gy=L[i+W-1]+2*L[i+W]+L[i+W+1]-L[i-W-1]-2*L[i-W]-L[i-W+1];
   if(Math.hypot(gx,gy)>.9)out[i]=1}
  for(let i=0;i<n;i++){const v=out[i]?255:0;d[i*4]=d[i*4+1]=d[i*4+2]=255;d[i*4+3]=v}
  g.putImageData(id,0,0);return cv}

 if(c.neon){ // dark body, bright tube along the outline and the face, soft glow around him
  const [tube,glow]=c.neon.map(hex),L=new Float32Array(n);for(let i=0;i<n;i++)L[i]=mask[i]?lum(i):0;
  const dist=new Uint8Array(n);let m=mask;for(let k=1;k<=12;k++){const g2=grow(m,W,H,k%2===1);for(let i=0;i<n;i++)if(g2[i]&&!m[i])dist[i]=k;m=g2}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=i*4;
   if(mask[i]){let e=0;if(x>0&&y>0&&x<W-1&&y<H-1){const gx=L[i-W+1]+2*L[i+1]+L[i+W+1]-L[i-W-1]-2*L[i-1]-L[i+W-1],gy=L[i+W-1]+2*L[i+W]+L[i+W+1]-L[i-W-1]-2*L[i-W]-L[i-W+1];e=Math.min(1,Math.max(0,(Math.hypot(gx,gy)-.6)*1.6))}
    const near=!mask[i-1]||!mask[i+1]||!mask[i-W]||!mask[i+W];if(near)e=1;
    for(let k=0;k<3;k++)d[p+k]=d[p+k]*.16+tube[k]*e;d[p+3]=255}
   else if(dist[i]){const k=dist[i],a=k<=2?1:Math.pow(1-(k-2)/10,2)*.7;const col=k<=2?tube:glow;d[p]=col[0];d[p+1]=col[1];d[p+2]=col[2];d[p+3]=255*a}
   else d[p+3]=0}
  g.putImageData(id,0,0);return cv}
 if(c.halftone){ // print dots: bigger where the picture is darker
  const s=c.halftone,o=document.createElement('canvas');o.width=W;o.height=H;const og=o.getContext('2d');
  for(let y=s/2;y<H;y+=s)for(let x=s/2;x<W;x+=s){const i=Math.floor(y)*W+Math.floor(x);if(!mask[i])continue;
   const l=lum(i),k=c.sat||1;let [r,gg,b]=[d[i*4],d[i*4+1],d[i*4+2]].map(v=>Math.max(0,Math.min(255,l*255+(v-l*255)*k)));
   og.fillStyle=`rgb(${r|0},${gg|0},${b|0})`;og.beginPath();og.arc(x,y,Math.min(s*.68,s*.5*(.55+.8*(1-l))),0,Math.PI*2);og.fill()}
  return o}

 const pal=c.palette&&c.palette.map(hex),[inkC,paperC]=c.ink?c.ink.map(hex):[];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,p=i*4;if(!d[p+3])continue;
  let r=d[p],gg=d[p+1],b=d[p+2];const l=(.299*r+.587*gg+.114*b);
  if(c.ink){[r,gg,b]=l<70?paperC:inkC}
  if(c.sat){r=l+(r-l)*c.sat;gg=l+(gg-l)*c.sat;b=l+(b-l)*c.sat}
  if(c.sepia){const s=c.sepia,sr=.393*r+.769*gg+.189*b,sg=.349*r+.686*gg+.168*b,sb=.272*r+.534*gg+.131*b;r+=(sr-r)*s;gg+=(sg-gg)*s;b+=(sb-b)*s}
  if(c.poster){const L=c.poster-1,step=255/L,t=c.dither?BAYER[(y%4)*4+x%4]*step:0;
   r=Math.round((r+t)/step)*step;gg=Math.round((gg+t)/step)*step;b=Math.round((b+t)/step)*step}
  if(c.dots&&l<120&&(x%4<2)&&(y%4<2)){r*=.65;gg*=.6;b*=.55} // comic Ben-Day dots in the shadows
  if(pal){let best=0,bd=1e9;for(let k=0;k<pal.length;k++){const q=pal[k],dd=(r-q[0])**2+(gg-q[1])**2+(b-q[2])**2;if(dd<bd){bd=dd;best=k}}[r,gg,b]=pal[best]}
  d[p]=r;d[p+1]=gg;d[p+2]=b;if(c.pixel)d[p+3]=mask[i]?255:0}
 if(c.outline){const [rad,col]=c.outline,rgb=hex(col);let m=mask;for(let k=0;k<rad;k++)m=grow(m,W,H,k%2===0);
  for(let i=0;i<n;i++)if(m[i]&&!mask[i]){d[i*4]=rgb[0];d[i*4+1]=rgb[1];d[i*4+2]=rgb[2];d[i*4+3]=255}}
 g.putImageData(id,0,0);return cv}

const cache={},toUrl=cv=>new Promise(ok=>cv.toBlob(b=>ok(URL.createObjectURL(b)),'image/png'));
async function build(id){const c=CFG[id];if(!c)return null;
 return cache[id]||(cache[id]=loadSrc().then(imgs=>Promise.all(imgs.map(im=>toUrl(draw(im,c))))))}

const root=document.documentElement;let want=null;
async function apply(){const id=root.dataset.style;if(id===want)return;want=id;
 try{const urls=await build(id);if(want===id&&window.setSudoFrames)window.setSudoFrames(urls)}
 catch(e){console.warn('Sudo style frames not built',e)}}
// scene.js asks for a style's frames when the post-process shader can't restyle the 3D Sudo by itself
window.sudoStyleFrames=id=>build(id);
new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:['data-style']});apply();
