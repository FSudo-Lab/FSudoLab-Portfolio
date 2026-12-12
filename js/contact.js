// Contact form: no backend yet, so it composes an email to FSudoLab in the visitor's own mail app.
// To receive submissions directly instead, point the form at a form service or a serverless function.
{
const TO='hello@fsudolab.com';
const form=document.getElementById('cform'),note=document.getElementById('cnote'),type=form.elements.type,msg=form.elements.message;
form.addEventListener('submit',e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const f=form.elements,lines=[`Name: ${f.name.value.trim()}`,`Email: ${f.email.value.trim()}`];
 if(f.company.value.trim())lines.push(`Company: ${f.company.value.trim()}`);
 lines.push(`Project type: ${type.value}`,'',msg.value.trim());
 const subject=`Project inquiry: ${type.value}${f.company.value.trim()?' · '+f.company.value.trim():''}`;
 location.href=`mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
 note.dataset.state='ok';note.textContent=`Your email app should open with the message ready. If it doesn't, email us at ${TO}.`;
});
// "Ask about a project like this" in the project details panel lands here with the form started
const kindToType=k=>/mobile/i.test(k)?'Mobile app':/saas/i.test(k)?'SaaS product':/iot|pos/i.test(k)?'IoT or POS':'Web app or system';
window.askAbout=id=>{
 const p=(window.PROJECTS||[]).find(x=>x.id===id);if(!p)return;
 type.value=kindToType(p.kind);
 if(!msg.value.trim())msg.value=`Hi FSudoLab! We'd like something similar to ${p.name}. `;
 document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
 form.classList.remove('flash');void form.offsetWidth;form.classList.add('flash');
 setTimeout(()=>form.elements.name.focus({preventScroll:true}),500);
};
}
