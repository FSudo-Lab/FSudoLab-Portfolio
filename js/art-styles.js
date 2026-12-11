// The 10 art styles (many-artstyle) and the shaders they use.
export const STYLES=[
 {id:'soft',name:'Soft 3D',mat:'pbr',light:true},
 {id:'cartoon',name:'Flat cartoon',mat:'toon',steps:2,edge:1,edgeW:2,edgeCol:'#1b1530',poster:7,sat:1.25,sky:['#fff3d6','#ffe7bd'],plane:'#bfe6a6',light:true},
 {id:'line',name:'Line art',mat:'toon',steps:3,edge:1,edgeW:1,edgeCol:'#ffffff',lineOnly:1,lineBg:'#060608',sky:['#101018','#101018'],light:false},
 {id:'halftone',name:'Halftone print',mat:'toon',steps:3,edge:1,edgeW:1,edgeA:.55,edgeCol:'#3a3442',halftone:1,paper:'#f4efe4',sat:1.3,sky:['#f4efe4','#efe7d6'],light:true},
 {id:'px16',name:'16-bit pixel',mat:'toon',steps:4,pixel:230,levels:10,dither:1,edge:1,edgeW:1,edgeA:.7,edgeCol:'#2a1f3d',sky:['#f7b7d6','#d9c9f6'],plane:'#8fd17a',light:true},
 {id:'ink',name:'Ink silhouette',mat:'ink',sudo3d:true,grain:.05,paper:'#efe8da',sky:['#efe8da','#efe8da'],light:true},
 {id:'comic',name:'Vintage comic',mat:'toon',steps:3,edge:1,edgeW:2,edgeCol:'#20160f',poster:6,sepia:.3,comic:1,grain:.04,sky:['#f6e7c1','#f0d6a0'],light:true},
 {id:'neon',name:'Neon glow',mat:'toon',steps:3,edge:1,edgeW:1.4,neon:1,sky:['#05020f','#2a0b4a'],plane:'#0a0618',light:false},
 {id:'cutout',name:'Paper cutout',mat:'basic',poster:8,cutout:1,grain:.05,sky:['#ffd54a','#ffe58a'],plane:'#f2a65a',light:true},
 {id:'ps1',name:'90s low poly',mat:'ps1',pixel:300,levels:31,dither:1,sky:['#2f6fd6','#9cc8ff'],plane:'#6a9a4a',light:true}
];


// Stylise pass: one full-screen shader that turns the 3D render into each look.
export const STYLISE_FRAG=`precision highp float;varying vec2 vUv;
uniform sampler2D tCol,tDep;uniform vec2 res,scr;uniform float near,far,exposure,edge,edgeW,edgeA,lineOnly,poster,sat,sepia,grain,halftone,comic,cutout,pixel,levels,dither,neon;
uniform vec3 edgeCol,lineBg,paper;uniform int palN;uniform vec3 pal[16];
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
vec3 getC(vec2 uv){return pow(aces(texture2D(tCol,uv).rgb*exposure),vec3(1./2.2));}
float lin(vec2 uv){float z=texture2D(tDep,uv).r*2.-1.;return 2.*near*far/(far+near-z*(far-near));}
float luma(vec3 c){return dot(c,vec3(.299,.587,.114));}
float b2(vec2 a){a=floor(a);return fract(dot(a,vec2(.5,a.y*.75)));}
float bayer(vec2 a){return b2(.5*a)*.25+b2(a);}
float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
// outline strength at uv, from depth jumps and brightness jumps to the 4 neighbours o away
float edgeAt(vec2 uv,vec2 o,float zc,float l){float dz=0.,dl=0.;vec2 d[4];d[0]=vec2(o.x,0.);d[1]=vec2(-o.x,0.);d[2]=vec2(0.,o.y);d[3]=vec2(0.,-o.y);
 for(int i=0;i<4;i++){float z=lin(uv+d[i]);dz=max(dz,abs(zc-z)/zc);dl=max(dl,abs(l-luma(getC(uv+d[i]))));}
 return max(smoothstep(.035,.09,dz),smoothstep(.1,.22,dl)*.8);}
void main(){
 vec2 px=1./res;vec2 uv=vUv;if(pixel>.5)uv=(floor(vUv*res)+.5)/res;
 vec3 c=getC(uv);float l=luma(c);
 c=mix(vec3(l),c,sat);
 vec3 sp=vec3(dot(c,vec3(.393,.769,.189)),dot(c,vec3(.349,.686,.168)),dot(c,vec3(.272,.534,.131)));c=mix(c,min(sp,1.),sepia);
 if(poster>0.)c=floor(c*poster+.5)/poster;
 float e=0.;float zc=lin(uv);
 if(edge>.5)e=edgeAt(uv,px*edgeW,zc,l)*edgeA;
 // neon: dark fills, every outline glows in its own colour (greys glow cyan), plus a soft wider halo; the sky stays as painted
 if(neon>.5&&zc<60.){vec3 b=getC(uv);float mx=max(max(b.r,b.g),b.b),mn=min(min(b.r,b.g),b.b),s=mx>.001?(mx-mn)/mx:0.;
  vec3 hue=mix(vec3(.3,.95,1.),b/max(mx,.001),smoothstep(.12,.4,s));float halo=edgeAt(uv,px*5.,zc,l)*.45+edgeAt(uv,px*10.,zc,l)*.2;
  c=b*.14+hue*(e*1.3+halo);e=0.;}
 if(halftone>.5){vec2 p=gl_FragCoord.xy;vec2 q=mat2(.7071,-.7071,.7071,.7071)*p;vec2 cell=floor(q/7.)*7.+3.5;vec2 cp=mat2(.7071,.7071,-.7071,.7071)*cell;
  vec3 cc=getC(clamp(cp/scr,0.,1.));float r=sqrt(max(0.,1.-luma(cc)*1.1))*.6+.08;float dd=length(q-cell)/7.;
  float ink=1.-smoothstep(r*.62-.06,r*.62+.06,dd);vec3 cs=mix(vec3(luma(cc)),cc,1.5);c=mix(paper,clamp(cs*.9,0.,1.),ink);}
 if(comic>.5&&l<.55){vec2 g=mod(gl_FragCoord.xy,5.)-2.5;if(length(g)<1.3)c*=.84;}
 if(cutout>.5){float zo=lin(clamp(uv+vec2(-6.,7.)*px,0.,1.));if((zc-zo)/zc>.02)c*=.68;}
 vec2 dp=pixel>.5?floor(vUv*res):gl_FragCoord.xy;
 if(dither>.5){float n=levels>0.?levels:6.;c+=(bayer(dp)-.5)/n;}
 if(palN>0){float best=1e9;vec3 bc=c;for(int i=0;i<16;i++){if(i>=palN)break;vec3 df=c-pal[i];float dd=dot(df,df);if(dd<best){best=dd;bc=pal[i];}}c=bc;}
 else if(levels>0.)c=floor(clamp(c,0.,1.)*levels+.5)/levels;
 c=mix(c,edgeCol,e);
 if(lineOnly>.5)c=mix(lineBg,edgeCol,e);
 if(grain>0.){float g=hash(floor(gl_FragCoord.xy))*.6+hash(floor(gl_FragCoord.xy/3.))*.4;c+=(g-.5)*grain*2.;}
 gl_FragColor=vec4(clamp(c,0.,1.),1.);
}`;

// Sudo's violet body shading, ported from the FSudoLab site.
export const SUDO_LOOK=`vec3 sudoShade(vec3 N,float y01){vec3 deep=vec3(.298,.114,.584),mid=vec3(.518,.325,.949),top=vec3(.745,.565,1.),rim=vec3(.910,.725,1.);
vec3 L=normalize(vec3(-.42,.58,.70));vec3 H=normalize(L+vec3(0.,0.,1.));float diff=clamp(dot(N,L)*.52+.52,0.,1.);float g=clamp(y01,0.,1.);
vec3 col=mix(deep,mid,clamp(diff*.72+g*.28,0.,1.));col=mix(col,top,clamp(g*diff*.92,0.,1.));float nz=clamp(N.z,0.,1.);
col=mix(col,rim,clamp(pow(1.-nz,2.2)*.55,0.,.6));float nh=max(dot(N,H),0.);col=mix(col,vec3(1.,.988,1.),clamp(pow(nh,12.)*.3+pow(nh,28.)*.42,0.,.72));
col=mix(col,vec3(.204,.071,.424),(1.-smoothstep(0.,.11,nz))*.34);return col;}`;
