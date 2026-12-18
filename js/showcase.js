// Scroll-driven floating project screens.
{
const ALL=window.PROJECTS,work=document.getElementById("work");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const L=n=>Array.from({length:n},(_,i)=>`<div class="ln" style="width:${90-i*17%50}%"></div>`).join('');
const views={
 site:p=>`<div class="nv"><b>FSudoLab</b><em>Services</em><em>Work</em><em class="cta">Let's talk</em></div><div class="row2"><div style="display:flex;flex-direction:column;gap:8%;justify-content:center"><div class="hl" style="max-width:100%">We build what your users need</div>${L(2)}<span class="chip" style="align-self:flex-start;padding:6px 14px">See our work</span></div><svg viewBox="0 0 200 180" style="width:100%;height:100%"><ellipse cx="100" cy="168" rx="60" ry="8" fill="#0001"/><path d="M100 20c42 0 66 28 66 70s-26 70-66 70-66-26-66-70 24-70 66-70z" fill="${p.color}"/><circle cx="80" cy="80" r="13" fill="#fff"/><circle cx="120" cy="80" r="13" fill="#fff"/><circle cx="83" cy="83" r="6" fill="#1b1530"/><circle cx="123" cy="83" r="6" fill="#1b1530"/></svg></div>`,
 cases:p=>`<div class="nv"><b>${esc(p.name)}</b><em>Reports</em><em>Approvers</em><em class="cta">New report</em></div><div class="row2"><div class="blk">${['Under review','Escalated','Approved','Under review'].map((t,i)=>`<div class="tile" style="flex-direction:row;align-items:center;gap:8px"><span style="flex:1"><strong>Case #${1042+i}</strong><br><span style="opacity:.6">Reporter shown · HR assigned</span></span><span class="chip" style="opacity:${1-i*.15}">${t}</span></div>`).join('')}</div><div class="blk"><strong>Approval flow</strong>${['Reporter','HR officer','Approver 1','Approver 2'].map((t,i)=>`<div style="display:flex;gap:8px;align-items:center"><span class="chip">${i+1}</span>${t}</div>`).join('')}<div class="bars">${[40,70,55,90,65].map(h=>`<i style="height:${h}%"></i>`).join('')}</div></div></div>`,
 dash:p=>`<div class="nv"><b>${esc(p.name)}</b><em>Overview</em><em>Teams</em><em class="cta">Open app</em></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:3%">${['Active users','Tasks done','This week'].map((t,i)=>`<div class="tile" style="background:color-mix(in srgb,${p.color} 12%,#fff)"><span style="opacity:.6">${t}</span><b>${[248,'1.2k','+18%'][i]}</b></div>`).join('')}</div><div class="row2"><div class="blk"><strong>Activity</strong><div class="bars">${[30,55,45,80,60,95,70].map(h=>`<i style="height:${h}%"></i>`).join('')}</div></div><div class="blk"><strong>Recent</strong>${L(5)}</div></div>`,
 pay:p=>`<div class="nv"><b>${esc(p.name)}</b><em>Wallet</em><em>History</em><em class="cta">Pay now</em></div><div class="row2"><div style="border-radius:14px;background:linear-gradient(135deg,${p.color},#0b3d2c);color:#fff;padding:6%;display:flex;flex-direction:column;justify-content:space-between"><span style="opacity:.8">Balance</span><b style="font:800 clamp(18px,3vw,32px) Unbounded,sans-serif">₱ 12,480.00</b><span style="opacity:.8">•••• 0427</span></div><div class="blk">${['Store order','Top up','Bill payment','Refund'].map((t,i)=>`<div class="tile" style="flex-direction:row;justify-content:space-between"><span>${t}</span><strong>${['−₱320','+₱1,000','−₱1,150','+₱90'][i]}</strong></div>`).join('')}</div></div>`,
 stock:p=>`<div class="nv"><b>${esc(p.name)}</b><em>Items</em><em>Suppliers</em><em class="cta">Add item</em></div><div class="blk" style="flex:1;justify-content:space-around">${['Rice 25kg','Cooking oil 1L','Canned tuna','Bottled water','Instant noodles','Sugar 1kg'].map((t,i)=>{const v=[82,35,64,12,90,48][i];return `<div style="display:grid;grid-template-columns:1.4fr 2fr .6fr;gap:10px;align-items:center"><span>${t}</span><div class="ln" style="background:#e8e6ef;position:relative;overflow:hidden"><div style="position:absolute;inset:0;width:${v}%;background:${v<20?'#e5484d':p.color}"></div></div><strong>${v}</strong></div>`}).join('')}</div>`,
 museum:p=>`<div class="pg" style="margin:-4% -5%;padding:4% 5%;background:linear-gradient(#f7f3ea,#e9dfcb)"><div class="nv"><b style="font-family:serif;font-weight:700">Oliver Marquez</b><em>Tour</em><em>Read aloud</em><em class="cta">Start the tour</em></div><div style="flex:1;display:flex;gap:4%;align-items:center;justify-content:center">${[0,1,2].map(i=>`<div style="flex:${i===1?1.4:1};aspect-ratio:${i===1?'4/3':'3/4'};border:7px solid #c99a3b;box-shadow:0 10px 18px -8px #0006;background:linear-gradient(${120+i*40}deg,${['#2f5d8a','#c4513a','#4f7d4b'][i]},${['#e9c46a','#f4a261','#a8dadc'][i]})"></div>`).join('')}</div><div style="display:flex;gap:10px;justify-content:center"><span class="chip">‹ Back</span><span class="chip">Next ›</span></div></div>`,
 slang:p=>`<div class="nv"><b>${esc(p.name)}</b><em>Browse</em><em>Quiz</em><em class="cta">Search</em></div><div class="row2"><div class="blk">${['no cap','rizz','delulu','slay'].map((w,i)=>`<div class="tile"><strong style="color:${p.color}">${w}</strong><div class="ln" style="width:${80-i*10}%"></div></div>`).join('')}</div><div class="blk" style="justify-content:flex-end">${[1,0,1,0].map((m,i)=>`<div style="align-self:${m?'flex-start':'flex-end'};background:${m?'#fff':p.color};color:${m?'#1b1530':'#fff'};padding:6px 10px;border-radius:12px;max-width:80%">${['what does it mean?','it means for real','oh that’s slay','fr fr'][i]}</div>`).join('')}</div></div>`,
 app:p=>`<div style="flex:1;display:flex;align-items:center;justify-content:center;gap:6%;background:color-mix(in srgb,${p.color} 12%,#fff);margin:-4% -5%;padding:4% 5%">${[0,1].map(k=>`<div style="height:100%;aspect-ratio:9/18;border-radius:18px;border:5px solid #1b1530;background:#fff;padding:6%;display:flex;flex-direction:column;gap:6%"><b style="font:800 12px Unbounded,sans-serif">${esc(p.name)}</b><div style="flex:1;border-radius:10px;background:linear-gradient(160deg,${p.color},#fff)"></div>${L(2)}<span class="chip" style="text-align:center">${k?'Continue':'Get started'}</span></div>`).join('')}</div>`
};
// whole picture always visible: contain on top of a blurred fill of the same image
const shot=p=>`<div class="shotbox" style="--img:url('${esc(new URL(p.shot,location.href).href)}')"><img class="shot" src="${esc(p.shot)}" alt="Screenshot of ${esc(p.name)}" decoding="async" loading="lazy"></div>`;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sudo beside the heading, playing the same 16 frames as the hero
const sudo=document.getElementById('orbitSudo'),frames=Array.from({length:16},(_,i)=>`frames/frames/frame_${String(i+1).padStart(2,'0')}.png`);
// load each frame once and swap between in-memory blob URLs, so the 12 fps loop never goes back to the server
let baseSrc=frames.slice(),frameSrc=baseSrc,styled=false;
Promise.all(frames.map(f=>fetch(f).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b)))).then(u=>{baseSrc=u;if(!styled)frameSrc=u}).catch(()=>{});
// js/sudo-style.js hands over frames redrawn in the current art style (null = back to the originals)
window.setSudoFrames=u=>{styled=!!u;frameSrc=u||baseSrc;sudo.src=fly.src=frameSrc[sudoFrame]};
let sudoClock=0,sudoFrame=0,sudoHover=false;
sudo.addEventListener('pointerenter',()=>sudoHover=true);sudo.addEventListener('pointerleave',()=>sudoHover=false);
// One Sudo on the page: as you scroll from the hero to "Our work", he hops off the 3D stage and lands beside the heading (and back when scrolling up).
// The jump is drawn with a fixed overlay copy; the hero sprite and the orbit Sudo are hidden while he is in the air.
const fly=document.createElement('img');fly.className='fly-sudo';fly.alt='';fly.setAttribute('aria-hidden','true');fly.src=frames[0];document.body.appendChild(fly);
const lerp=(a,b,t)=>a+(b-a)*t;
function travel(){const hs=window.heroSudo;if(!hs)return;
 const H=innerHeight,t=Math.max(0,Math.min(1,(H*.8-work.getBoundingClientRect().top)/(H*.60)));
 if(still){hs.show(true);sudo.style.visibility="";return}
 if(t<=0){hs.show(true);sudo.style.visibility='hidden';fly.style.display='none';return}
 if(t>=1){hs.show(false);sudo.style.visibility='';fly.style.display='none';return}
 hs.show(false);sudo.style.visibility='hidden';
 const a=hs.rect(),b=sudo.getBoundingClientRect(),e=1-Math.pow(1-t,2.2),arc=Math.sin(Math.PI*t);
 const size=lerp(a.size,b.width,e),cx=lerp(a.cx,b.left+b.width/2,e),top=lerp(a.top,b.top,e)-arc*Math.min(90,H*.1);
 Object.assign(fly.style,{display:'block',width:size+'px',left:(cx-size/2)+'px',top:top+'px',transform:`rotate(${(arc*-10*(still?0:1)).toFixed(2)}deg)`});}
addEventListener('herosudo',travel);

const list=document.getElementById('projectList');
const filters=document.getElementById('filters');
const category=p=>p.cat||(/mobile/i.test(p.kind)?'mobile':/saas/i.test(p.kind)?'saas':'web');
const groups=[['all','All'],['saas','SaaS'],['web','Web'],['mobile','Mobile']];
const projectsFor=c=>c==='all'?ALL:ALL.filter(p=>category(p)===c);
filters.innerHTML=groups.map(([key,label])=>{
 const count=projectsFor(key).length;
 return count?`<button type="button" data-cat="${key}" aria-pressed="${key==='all'}">${label}<span>${count}</span></button>`:'';
}).join('');

const stage=document.getElementById('orbitStage');
const header=document.querySelector('header.top');
const prev=document.getElementById('workPrev'),next=document.getElementById('workNext');
const count=document.getElementById('workCount'),details=document.getElementById('workDetails');
const dust=document.getElementById('orbitDust');
let projects=[],cards=[],position=0,target=0,shown=-1,width=0,pin=0,step=0;
const pad=n=>String(n).padStart(2,'0');
const clamp=n=>Math.max(0,Math.min(projects.length-1,n));
const drag={id:null,moved:false};

function screen(p,i){
 const art=p.shot?shot(p):`<div class="pg">${(views[p.view]||views.dash)(p)}</div>`;
 return `<button type="button" class="project-preview" data-screen="${i}" style="--c:${esc(p.color)}">
   <div class="mock" aria-hidden="true">${art}</div>
   <span class="screen-title"><small>${esc(p.kind)}</small><strong>${esc(p.name)}</strong></span>
 </button>`;
}

// Draw a sparse spiral once. Move the canvas as a single layer.
function paintDust(){
 const w=dust.width=640,h=dust.height=960,ctx=dust.getContext('2d');
 let seed=19;
 const random=()=>((seed=seed*16807%2147483647)/2147483647);
 for(let i=0;i<1700;i++){
  const y=random()*h,angle=y*.013+Math.PI*(i%2)+random()*.6;
  const x=w/2+Math.sin(angle)*105+(random()-.5)*random()*340;
  ctx.fillStyle=['#e2dcff','#ab87ff','#74efe6'][i%3];
  ctx.globalAlpha=.15+random()*.65;
  ctx.beginPath();ctx.arc(x,y,.4+random()**4*2.2,0,Math.PI*2);ctx.fill();
 }
}

function place(){
 const n=projects.length,active=clamp(Math.round(position));
 const compact=innerWidth<=720;
 // Wrap distant previews behind the central axis. Scroll itself has a
 // beginning and end so the visitor can continue to Services normally.
 cards.forEach((card,i)=>{
  let d=i-position;
  if(n>2)d-=n*Math.round(d/n);
  const distance=Math.abs(d);
  const opacity=n<3?1:Math.min(1,Math.max(0,(Math.min(2.65,n/2)-distance)*2));
  card.hidden=opacity===0;
  card.tabIndex=i===active?0:-1;
  if(card.hidden)return;
  const theta=d*1.17,depth=1-Math.cos(theta);
  const x=Math.sin(theta)*width*(compact ? .82 : .98);
  const y=d*width*(compact ? .28 : .225);
  const z=-depth*width*1.06;
  const yaw=-Math.sin(theta)*54-4;
  card.style.transform=`translate(-50%,-50%) perspective(${width*2.25}px) translate3d(${x}px,${y}px,${z}px) rotateY(${yaw}deg)`;
  card.style.zIndex=String(300-Math.round(distance*100));
  card.style.opacity=opacity*Math.max(.18,1-depth*.43);
  card.style.setProperty('--veil',Math.min(.68,distance*.37));
 });
 if(!still)dust.style.transform=`translate(-50%,-50%) translateY(${-position*2}%) rotate(${position*7}deg)`;
 if(active===shown)return;
 const focused=list.contains(document.activeElement);
 shown=active;
 const p=projects[active];
 stage.style.setProperty('--accent',p.color);
 cards.forEach((card,i)=>{
  card.classList.toggle('current',active===i);
  card.setAttribute('aria-label',(i===active?'View details for ':'Show ')+projects[i].name);
 });
 count.textContent=pad(active+1)+' / '+pad(n);
 details.dataset.case=p.id;
 details.setAttribute('aria-label','View details for '+p.name);
 prev.disabled=next.disabled=n<2;
 if(focused)cards[active].focus({preventScroll:true});
}
// When a wheel gesture stops between two screens, finish the turn.
let snapTimer,rest=null;
function followScroll(){
 if(!step||drag.id!==null)return;
 const progress=clamp((pin-work.getBoundingClientRect().top)/step);
 clearTimeout(snapTimer);
 const index=Math.floor(progress);
 // A small band of travel at each project holds its title steady.
 if(rest&&rest.index!==index)rest=null;
 const start=rest?.selected===index?rest.progress:index+.24;
 const end=rest?.selected===index+1?rest.progress:index+.76;
 const t=Math.max(0,Math.min(1,(progress-start)/(end-start)));
 target=index+t*t*(3-2*t);
 if(t>0&&t<1)snapTimer=setTimeout(()=>{
  target=Math.round(target);
  rest={index,progress,selected:target};
 },180);
}
function size(){
 clearTimeout(snapTimer);rest=null;
 pin=Math.ceil(header.getBoundingClientRect().height);
 const available=innerHeight-pin;
 step=still||available<(innerWidth<=720?530:440)||projects.length<2?0:Math.round(Math.min(520,available*.56));
 work.style.setProperty('--pin',pin+'px');
 work.style.setProperty('--travel',(projects.length-1)*step+'px');
 work.classList.toggle('pinned',!!step);
 width=cards[0].offsetWidth;
 if(step)followScroll();
 else target=Math.round(position);
 place();
}
function go(index,fromHero=false){
 clearTimeout(snapTimer);rest=null;
 const n=projects.length;
 target=(index+n)%n;
 if(step){
  const start=scrollY+work.getBoundingClientRect().top-pin;
  window.scrollTo({top:start+target*step,behavior:'instant'});
 }else if(fromHero)work.scrollIntoView({block:'start',behavior:still?'instant':'smooth'});
 if(still||fromHero||Math.abs(position-target)>2){
  position=target;place();
 }
}
function setFilter(key){
 projects=projectsFor(key);
 for(const b of filters.children)b.setAttribute('aria-pressed',b.dataset.cat===key);
 list.innerHTML=projects.map(screen).join('');
 cards=[...list.children];
 shown=-1;target=position=0;
 size();
}
filters.addEventListener('click',e=>{
 const b=e.target.closest('[data-cat]');
 if(!b||b.getAttribute('aria-pressed')==='true')return;
 const pinned=step&&work.getBoundingClientRect().top<=pin+1;
 setFilter(b.dataset.cat);
 if(pinned)go(0);
 dispatchEvent(new CustomEvent('fsl:filter',{detail:b.dataset.cat}));
});
window.focusProject=id=>{
 if(!ALL.some(p=>p.id===id))return;
 if(!projects.some(p=>p.id===id))setFilter('all');
 go(projects.findIndex(p=>p.id===id),true);
};
prev.onclick=()=>go(Math.round(target)-1);
next.onclick=()=>go(Math.round(target)+1);
stage.addEventListener('keydown',e=>{
 if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
 e.preventDefault();
 go(Math.round(target)+(e.key==='ArrowLeft'?-1:1));
});
list.addEventListener('pointerdown',e=>{
 if(!e.isPrimary||e.button||projects.length<2)return;
 clearTimeout(snapTimer);
 Object.assign(drag,{id:e.pointerId,x:e.clientX,start:position,moved:false});
});
list.addEventListener('pointermove',e=>{
 if(e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x;
 if(!drag.moved&&Math.abs(dx)<7)return;
 if(!drag.moved)list.setPointerCapture(e.pointerId);
 drag.moved=true;
 position=clamp(drag.start-dx/(width*.72));
 place();
});
function end(e){
 if(e.pointerId!==drag.id)return;
 drag.id=null;
 if(drag.moved)go(Math.round(position));
 else followScroll();
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])list.addEventListener(type,end);
list.addEventListener('click',e=>{
 const card=e.target.closest('[data-screen]');
 if(!card||(e.detail&&drag.moved))return;
 const index=Number(card.dataset.screen);
 if(index!==shown)return go(index);
 card.focus({preventScroll:true});
 window.openCase(projects[index].id,card);
});
paintDust();
setFilter('all');
addEventListener('resize',size);
addEventListener('scroll',followScroll,{passive:true});
new ResizeObserver(size).observe(header);
let last=performance.now();
function tick(now){
 requestAnimationFrame(tick);
 const dt=Math.min(.05,(now-last)/1000);
 last=now;
 if(document.getElementById('caseDlg').open)return;
 travel();
 const bounds=stage.getBoundingClientRect();
 if(bounds.bottom<=0||bounds.top>=innerHeight)return;
 if(drag.id===null&&target!==position){
  position+=(target-position)*(1-Math.exp(-12*dt));
  if(Math.abs(target-position)<.001)position=target;
  place();
 }
 if(still)return;
 sudoClock+=dt*12*(sudoHover?1.8:1);
 const frame=Math.floor(sudoClock)%16;
 if(frame!==sudoFrame){sudoFrame=frame;sudo.src=fly.src=frameSrc[frame]}
}
requestAnimationFrame(tick);
}
