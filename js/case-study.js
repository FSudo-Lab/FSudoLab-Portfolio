// Project details panel: opens from "Project details" in the showcase; data in js/projects.js (PROJECTS + PROJECT_DETAILS)
{
const P=window.PROJECTS,D=window.PROJECT_DETAILS||{},dlg=document.getElementById('caseDlg'),body=document.getElementById('caseBody');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let opener=null;
function open(id){
 const p=P.find(x=>x.id===id);if(!p)return;const d=D[id]||{},live=!!p.url,shots=[p.shot,...(d.gallery||[])].filter(Boolean);
 dlg.style.setProperty('--c',p.color);
 body.innerHTML=`
 <header class="cs-head"><div class="cs-tagrow"><span class="tag">${esc(p.kind)}</span></div><h2 id="caseTitle">${esc(p.name)}</h2>
  <span class="st ${live?'':'ong'}"><i></i>${live?'Live':'Ongoing · link soon'}</span></header>
 ${shots.length?`<div class="cs-shots">${shots.map((s,i)=>`<img src="${esc(s)}" alt="${i?'More of':'Screenshot of'} ${esc(p.name)}" loading="lazy" decoding="async">`).join('')}</div>`:`<div class="cs-shots cs-empty"><span>Screenshots coming soon</span></div>`}
 <div class="cs-grid">
  <section><h3>Overview</h3><p>${esc(p.blurb)}</p>${d.problem?`<h3>The problem</h3><p>${esc(d.problem)}</p>`:''}</section>
  ${d.features&&d.features.length?`<section><h3>What it does</h3><ul class="cs-feat">${d.features.map(f=>`<li>${esc(f)}</li>`).join('')}</ul></section>`:''}
  ${d.stack&&d.stack.length?`<section><h3>Built with</h3><ul class="cs-stack">${d.stack.map(s=>`<li>${esc(s)}</li>`).join('')}</ul></section>`:''}
 </div>
 <div class="cs-acts">${live?`<a class="btn solid" href="${esc(p.url)}" target="_blank" rel="noopener">Visit live site ↗</a>`:''}<button type="button" class="btn" data-ask="${esc(p.id)}">Ask about a project like this</button></div>`;
 opener=document.activeElement;dlg.showModal();dlg.scrollTop=0;
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b){e.preventDefault();open(b.dataset.case)}});
dlg.addEventListener('click',e=>{
 if(e.target===dlg||e.target.closest('[data-close]'))return dlg.close(); // backdrop or close button
 const a=e.target.closest('[data-ask]');if(a){dlg.close();window.askAbout&&window.askAbout(a.dataset.ask)}});
dlg.addEventListener('close',()=>{if(opener&&opener.isConnected)opener.focus({preventScroll:true});opener=null});
window.openCase=open;
}
