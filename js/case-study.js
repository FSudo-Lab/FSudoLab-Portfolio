// Project details panel: opens from "Project details" in the showcase; data in js/projects.js (PROJECTS + PROJECT_DETAILS)
{
const P=window.PROJECTS,D=window.PROJECT_DETAILS||{},dlg=document.getElementById('caseDlg'),body=document.getElementById('caseBody');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let opener=null,closing=false,preview=null;
function zoom(reverse=false){
 const card=preview;
 if(!card||!dlg.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const a=card.getBoundingClientRect(),b=dlg.getBoundingClientRect();
 if(!a.width||a.bottom<=0||a.top>=innerHeight)return;
 const dx=a.left+a.width/2-b.left-b.width/2;
 const dy=a.top+a.height/2-b.top-b.height/2;
 const scale=Math.min(1,Math.max(.55,a.width/b.width));
 const small={transform:`translate(${dx}px,${dy}px) scale(${scale})`,opacity:0};
 const full={transform:'none',opacity:1};
 return dlg.animate(reverse?[full,small]:[small,full],{
  duration:reverse?180:300,easing:'cubic-bezier(.2,.7,.2,1)'
 });
}
function dismiss(){
 if(closing)return;
 closing=true;
 const motion=zoom(true);
 if(motion)motion.finished.then(()=>dlg.close(),()=>dlg.close());
 else dlg.close();
}
dlg.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
function open(id,trigger=document.activeElement){
 const p=P.find(x=>x.id===id);if(!p)return;const d=D[id]||{},live=!!p.url,shots=[p.shot,...(d.gallery||[])].filter(Boolean);
 dlg.style.setProperty('--c',p.color);
 body.innerHTML=`
 <header class="cs-head"><div class="cs-tagrow"><span class="tag">${esc(p.kind)}</span></div><h2 id="caseTitle">${esc(p.name)}</h2>
  <span class="st ${live?'':'ong'}"><i></i>${live?'Live':'In progress'}</span></header>
 ${shots.length?`<div class="cs-shots">${shots.map((s,i)=>`<img src="${esc(s)}" alt="${i?'More of':'Screenshot of'} ${esc(p.name)}" loading="lazy" decoding="async">`).join('')}</div>`:`<div class="cs-shots cs-empty"><span>Screenshots coming soon</span></div>`}
 <div class="cs-grid">
  <section><h3>Overview</h3><p>${esc(p.blurb)}</p>${d.problem?`<h3>The problem</h3><p>${esc(d.problem)}</p>`:''}</section>
  ${d.features&&d.features.length?`<section><h3>What it does</h3><ul class="cs-feat">${d.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></section>`:''}
  ${d.stack&&d.stack.length?`<section><h3>Built with</h3><ul class="cs-stack">${d.stack.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></section>`:''}
 </div>
 <div class="cs-acts">${live?`<a class="btn solid" href="${esc(p.url)}" target="_blank" rel="noopener">Visit live site ↗</a>`:''}<button type="button" class="btn" data-ask="${esc(p.id)}">Ask about a project like this</button></div>`;
 opener=trigger;
 preview=document.querySelector(".project-preview.current");
 dlg.showModal();dlg.scrollTop=0;zoom();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b){e.preventDefault();open(b.dataset.case,b)}});
dlg.addEventListener('click',e=>{
 if(e.target===dlg||e.target.closest('[data-close]'))return dismiss(); // backdrop or close button
 const a=e.target.closest('[data-ask]');if(a){dlg.close();window.askAbout&&window.askAbout(a.dataset.ask)}});
dlg.addEventListener('close',()=>{closing=false;if(opener&&opener.isConnected)opener.focus({preventScroll:true});opener=preview=null});
window.openCase=open;
}
