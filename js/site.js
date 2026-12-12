// Site-wide settings: light/dark toggle and the number-key shortcut switch (both remembered in localStorage).
{
const root=document.documentElement,mq=matchMedia('(prefers-color-scheme: dark)');
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};

// theme: follows the system until the visitor picks one
const btn=document.getElementById('themeBtn');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':mq.matches;
function paint(){const d=isDark();root.toggleAttribute('data-dark',d);btn.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');btn.title=btn.getAttribute('aria-label')}
btn.addEventListener('click',()=>{root.dataset.theme=isDark()?'light':'dark';put('fsl-theme',root.dataset.theme);paint()});
mq.addEventListener('change',paint);paint();

// number keys 1–0 switch art styles; this lets keyboard users turn that off
const keys=document.getElementById('keysBtn');
function setKeys(on,save){root.dataset.keys=on?'on':'off';keys.setAttribute('aria-pressed',on);keys.title='Number keys 1–0 switch art styles: '+(on?'on':'off');if(save)put('fsl-keys',root.dataset.keys)}
keys.addEventListener('click',()=>setKeys(root.dataset.keys!=='on',true));setKeys(get('fsl-keys')!=='off');
}

// art style on the whole page: load each style's heading font the first time it is picked (see css/styles.css)
{
const FONTS={cartoon:'Fredoka:wght@600;700',line:'Space+Mono:wght@700',halftone:'Archivo+Black',px16:'Pixelify+Sans:wght@600',neon:'Tilt+Neon',ink:'Fraunces:wght@700',comic:'Bangers',cutout:'Patrick+Hand',ps1:'Orbitron:wght@700;800'};
const loaded=new Set(),root=document.documentElement;
function load(){const f=FONTS[root.dataset.style];if(!f||loaded.has(f))return;loaded.add(f);
 const l=document.createElement('link');l.rel='stylesheet';l.href=`https://fonts.googleapis.com/css2?family=${f}&display=swap`;document.head.appendChild(l)}
new MutationObserver(load).observe(root,{attributes:true,attributeFilter:['data-style']});load();
}
