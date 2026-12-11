// Vercel Web Analytics. Turn it on in the Vercel dashboard (project → Analytics → Enable); it only runs on the deployed site.
// Page views work on every plan. The custom events below (which project people open, etc.) need a Pro or Enterprise plan;
// on other plans they are simply ignored.
{
const local=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)||location.protocol==='file:';
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
if(!local){const s=document.createElement('script');s.defer=true;s.src='/_vercel/insights/script.js';document.head.appendChild(s)}
const track=(name,data)=>{try{window.va('event',{name,data})}catch(e){}};
const P=window.PROJECTS||[],name=id=>(P.find(p=>p.id===id)||{}).name||id;
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-case]');if(c)return track('Project details',{project:name(c.dataset.case)});
 const a=e.target.closest('[data-ask]');if(a)return track('Ask about project',{project:name(a.dataset.ask)});
 const v=e.target.closest('.info .go, .cs-acts a.btn.solid');if(v)return track('Visit live site',{url:v.href});
});
addEventListener('fsl:filter',e=>track('Filter projects',{group:e.detail}));
addEventListener('fsl:style',e=>track('Art style',{style:e.detail.name}));
document.getElementById('cform').addEventListener('submit',e=>{if(e.target.checkValidity())track('Contact form',{type:e.target.elements.type.value})});
}
