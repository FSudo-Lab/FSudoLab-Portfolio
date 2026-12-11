// Project showcase: the projects orbit around Sudo (auto-spins, drag to turn, click to bring a card front)
{
const ALL=window.PROJECTS;let P=ALL,N=P.length;const work=document.getElementById('work'),wrap=document.getElementById('ringWrap'),ring=document.getElementById('ring'),info=document.getElementById('info'),count=document.getElementById('count');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const host=p=>p.url?p.url.replace(/^https?:\/\//,''):(p.name+' · coming soon');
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
function render(){ring.innerHTML=P.map((p,i)=>`<button type="button" class="card" data-i="${i}" aria-label="${esc(p.name)}: show project" style="--c:${esc(p.color)}"><div class="mock"><div class="bar"><i></i><i></i><i></i><span>${esc(host(p))}</span></div>${p.shot?shot(p):`<div class="pg">${(views[p.view]||views.dash)(p)}</div>`}</div></button>`).join('');cards=[...ring.children];STEP=360/N}
let cards=[],STEP=0;render();const mod=(a,n)=>((a%n)+n)%n,rad=Math.PI/180;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;

// Sudo in the middle of the orbit, playing the same 16 frames as the hero
const sudo=document.getElementById('orbitSudo'),frames=Array.from({length:16},(_,i)=>`frames/frames/frame_${String(i+1).padStart(2,'0')}.png`);
// load each frame once and swap between in-memory blob URLs, so the 12 fps loop never goes back to the server
let baseSrc=frames.slice(),frameSrc=baseSrc,styled=false;
Promise.all(frames.map(f=>fetch(f).then(r=>{if(!r.ok)throw r.status;return r.blob()}).then(b=>URL.createObjectURL(b)))).then(u=>{baseSrc=u;if(!styled)frameSrc=u}).catch(()=>{});
// js/sudo-style.js hands over frames redrawn in the current art style (null = back to the originals)
window.setSudoFrames=u=>{styled=!!u;frameSrc=u||baseSrc;sudo.src=fly.src=frameSrc[sudoFrame]};
let sudoClock=0,sudoFrame=0,sudoHover=false;
sudo.addEventListener('pointerenter',()=>sudoHover=true);sudo.addEventListener('pointerleave',()=>sudoHover=false);
// One Sudo on the page: as you scroll from the hero to "Our work", he hops off the 3D stage and lands in the orbit (and back when scrolling up).
// The jump is drawn with a fixed overlay copy; the hero sprite and the orbit Sudo are hidden while he is in the air.
const fly=document.createElement('img');fly.className='fly-sudo';fly.alt='';fly.setAttribute('aria-hidden','true');fly.src=frames[0];document.body.appendChild(fly);
const lerp=(a,b,t)=>a+(b-a)*t;
function travel(){const hs=window.heroSudo;if(!hs)return;
 const H=innerHeight,t=Math.max(0,Math.min(1,(H*.8-work.getBoundingClientRect().top)/(H*.75)));
 if(t<=0){hs.show(true);sudo.style.visibility='hidden';fly.style.display='none';return}
 if(t>=1){hs.show(false);sudo.style.visibility='';fly.style.display='none';return}
 hs.show(false);sudo.style.visibility='hidden';
 const a=hs.rect(),b=sudo.getBoundingClientRect(),e=1-Math.pow(1-t,2.2),arc=Math.sin(Math.PI*t);
 const size=lerp(a.size,b.width,e),cx=lerp(a.cx,b.left+b.width/2,e),top=lerp(a.top,b.top,e)-arc*Math.min(90,H*.1);
 Object.assign(fly.style,{display:'block',width:size+'px',left:(cx-size/2)+'px',top:top+'px',transform:`rotate(${(arc*-10*(still?0:1)).toFixed(2)}deg)`});}
addEventListener('herosudo',travel);

// orbit geometry: cards ride an ellipse around Sudo; front = big and in front of him, back = small and behind him
let Rx=0,Ry=0,cy=0,angle=0,vel=0,target=null,hold=0,hovering=false,shown=-1,onScreen=true;
function size(){const w=wrap.clientWidth,h=wrap.clientHeight,cw=cards[0].offsetWidth,ch=cards[0].offsetHeight,narrow=w<700;
 Rx=narrow?w*.6:Math.min(w*.4,760);Ry=narrow?Math.min(80,h*.16):Math.min(190,h*.28);
 cy=h-ch/2-Ry-8; // front card sits on the bottom edge of the stage
 wrap.style.setProperty('--cy',cy+'px');wrap.style.setProperty('--rx',Rx+'px');wrap.style.setProperty('--ry',Ry+'px');place()}
const front=()=>mod(Math.round(-angle/STEP),N);
function place(){
 cards.forEach((c,i)=>{const th=(i*STEP+angle)*rad,d=Math.cos(th),k=(d+1)/2;
  const s=.3+.7*Math.pow(k,3),x=Math.sin(th)*Rx,y=cy+d*Ry;
  c.style.transform=`translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) perspective(1400px) rotateY(${(-Math.sin(th)*28).toFixed(2)}deg) scale(${s.toFixed(4)})`;
  c.style.zIndex=Math.round(100+d*90);c.style.setProperty('--lit',(.38+.62*Math.pow(k,1.2)).toFixed(3));
  c.classList.toggle('is-front',Math.abs(mod(i*STEP+angle+180,360)-180)<STEP/2)});
 showInfo(front());}
function showInfo(i){if(i===shown)return;shown=i;const p=P[i],live=!!p.url;
 info.innerHTML=`<span class="tag">${esc(p.kind)}</span><h3>${esc(p.name)}</h3><p>${esc(p.blurb)}</p><div class="acts"><button type="button" class="case-btn" data-case="${esc(p.id)}">Project details</button>${live?`<a class="go" href="${esc(p.url)}">Visit live site ↗</a>`:''}<span class="st ${live?'':'ong'}"><i></i>${live?'Live':'Ongoing · link soon'}</span></div>`;
 info.classList.remove('swap');void info.offsetWidth;info.classList.add('swap');
 work.style.setProperty('--sacc',p.color);
 count.textContent=String(i+1).padStart(2,'0')+' / '+String(N).padStart(2,'0');}
// bring card i to the front by the shortest turn, then pause a moment so it can be read
function go(i){i=mod(i,N);const want=-i*STEP;target=angle+(mod(want-angle+180,360)-180);vel=0;hold=4;}
// drag
const drag={down:false,x:0,moved:0,id:null,t:0,card:null};
wrap.addEventListener('pointerdown',e=>{if(e.button)return;Object.assign(drag,{down:true,x:e.clientX,moved:0,id:e.pointerId,t:performance.now(),card:e.target.closest('.card')});vel=0;target=null});
wrap.addEventListener('pointermove',e=>{if(!drag.down||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;drag.x=e.clientX;drag.moved+=Math.abs(dx);
 if(drag.moved>6&&!wrap.hasPointerCapture(e.pointerId)){try{wrap.setPointerCapture(e.pointerId)}catch(_){}wrap.classList.add('dragging')}
 const now=performance.now(),d=dx*.08;angle+=d;vel=d/Math.max(8,now-drag.t)*1000;drag.t=now;place()});
const end=e=>{if(!drag.down||e.pointerId!==drag.id)return;drag.down=false;wrap.classList.remove('dragging');
 if(performance.now()-drag.t>90)vel=0;
 if(drag.moved<=6&&drag.card){const i=+drag.card.dataset.i;if(i===front()&&P[i].url)open(P[i].url,'_blank','noopener');else go(i)}else hold=1.2;};
wrap.addEventListener('pointerup',end);wrap.addEventListener('pointercancel',end);
wrap.addEventListener('click',e=>{if(e.detail)e.preventDefault()}); // pointer handled above; keyboard clicks (detail 0) fall through
ring.addEventListener('click',e=>{if(e.detail)return;const c=e.target.closest('.card');if(c)go(+c.dataset.i)});
ring.addEventListener('focusin',e=>{const c=e.target.closest('.card');if(c&&+c.dataset.i!==front())go(+c.dataset.i)});
wrap.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hovering=true});wrap.addEventListener('pointerleave',()=>hovering=false);
document.getElementById('prev').onclick=()=>go(front()-1);document.getElementById('next').onclick=()=>go(front()+1);
work.addEventListener('keydown',e=>{if(e.target.closest?.('input,select,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();go(front()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(front()-1)}});
new IntersectionObserver(es=>{onScreen=es[0].isIntersecting},{rootMargin:'100px'}).observe(work);
// loop: endless slow orbit, slower on hover, coasting after a fling
const SPEED=-8; // degrees per second
let last=performance.now();
function tick(now){requestAnimationFrame(tick);const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;travel();if(!onScreen)return;
 if(!still){sudoClock+=dt*12*(sudoHover?1.8:1);const f=Math.floor(sudoClock)%16;if(f!==sudoFrame){sudoFrame=f;sudo.src=fly.src=frameSrc[f]}}
 if(drag.down)return;
 if(target!==null){const diff=target-angle;angle+=diff*Math.min(1,dt*6);if(Math.abs(diff)<.05){angle=target;target=null}}
 else if(Math.abs(vel)>4){angle+=vel*dt;vel*=Math.pow(.05,dt)}
 else if(hold>0){hold-=dt;return}
 else if(!still){angle+=SPEED*(hovering?.25:1)*dt}
 else return;
 place();}
window.focusProject=id=>{if(!P.some(p=>p.id===id))setFilter('all');const i=P.findIndex(p=>p.id===id);if(i<0)return;work.scrollIntoView({behavior:still?'auto':'smooth'});go(i)};
// filter: All / SaaS / Web / Mobile (only the groups that have projects are shown)
const catOf=p=>p.cat||(/mobile/i.test(p.kind)?'mobile':/saas/i.test(p.kind)?'saas':'web');
const CATS=[['all','All'],['saas','SaaS'],['web','Web'],['mobile','Mobile']].filter(([c])=>c==='all'||ALL.some(p=>catOf(p)===c));
const fbar=document.getElementById('filters');
fbar.innerHTML=CATS.map(([c,l])=>`<button type="button" data-cat="${c}" aria-pressed="${c==='all'}">${l}<span>${c==='all'?ALL.length:ALL.filter(p=>catOf(p)===c).length}</span></button>`).join('');
function setFilter(c){P=c==='all'?ALL:ALL.filter(p=>catOf(p)===c);N=P.length;angle=0;vel=0;target=null;hold=1;shown=-1;
 for(const b of fbar.children)b.setAttribute('aria-pressed',b.dataset.cat===c);
 render();size();ring.classList.remove('refresh');void ring.offsetWidth;ring.classList.add('refresh');
 dispatchEvent(new CustomEvent('fsl:filter',{detail:c}))}
fbar.addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(b)setFilter(b.dataset.cat)});
addEventListener('resize',size);
size();requestAnimationFrame(tick);
}
