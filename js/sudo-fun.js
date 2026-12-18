// Sudo reacts: click him (on the 3D stage or in the orbit) or change the art style, and he hops and says something.
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const bubble=document.createElement('div');bubble.className='sudo-bubble';bubble.setAttribute('role','status');document.body.appendChild(bubble);
const HI=["Hi! I'm Sudo 👋","Hehe, that tickles!","Boing!","Got a project for us?","I live on this shelf 💜"];
let n=0,timer=0,anchor=null;
// anchor() returns {cx, top} in viewport pixels, so the bubble can follow Sudo while the page scrolls
function place(){if(!anchor)return;const a=anchor();if(!a)return;
 if(a.top<64||a.top>innerHeight-20){bubble.classList.remove('show');anchor=null;return} // Sudo scrolled away
 bubble.style.left=Math.max(80,Math.min(innerWidth-80,a.cx))+'px';bubble.style.top=a.top+'px'}
function say(text,anchorFn){
 anchor=anchorFn;bubble.textContent=text;place();if(!anchor)return;
 bubble.classList.remove('show');void bubble.offsetWidth;bubble.classList.add('show');
 clearTimeout(timer);timer=setTimeout(()=>{bubble.classList.remove('show');anchor=null},2600);
}
addEventListener('scroll',place,{passive:true});addEventListener('resize',place);
const heroAnchor=()=>{const hs=window.heroSudo;if(!hs)return null;const r=hs.rect();return{cx:r.cx,top:r.top+r.size*.08}};
const orbit=document.getElementById('orbitSudo');
const orbitAnchor=()=>{const r=orbit.getBoundingClientRect();return{cx:r.left+r.width/2,top:r.top+r.height*.12}};

// 3D stage: scene.js does the hop and tells us
addEventListener('fsl:sudo',()=>say(HI[n++%HI.length],heroAnchor));
// new art style: hop on the stage and comment
addEventListener('fsl:style',e=>{const hs=window.heroSudo;if(!hs)return;
 const r=hs.rect();if(r.top>innerHeight||r.top+r.size<0)return; // only when he's on screen
 hs.hop();say(`${e.detail.name}? Looking good!`,heroAnchor)});
// orbit Sudo
orbit.parentElement.addEventListener('click',()=>{
 if(!still){orbit.classList.remove('hop');void orbit.offsetWidth;orbit.classList.add('hop')}
 say(HI[n++%HI.length],orbitAnchor)});
orbit.addEventListener('animationend',()=>orbit.classList.remove('hop'));
// the orbit's own drag handler ignores Sudo, so a click on him is a click, not a spin
orbit.addEventListener('pointerdown',e=>e.stopPropagation());
}
