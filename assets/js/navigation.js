// Local calendar year, including cached pages and open tabs at midnight.
(()=>{
 let timer;
 function syncYear(){
  clearTimeout(timer);
  const now=new Date(),year=now.getFullYear();
  const node=document.querySelector('footer [data-ma-year]');
  if(node&&node.textContent!==String(year))node.textContent=String(year);
  const midnight=new Date(year,now.getMonth(),now.getDate()+1);
  timer=setTimeout(syncYear,Math.max(100,midnight-now+50));
 }
 window.addEventListener('ma-content',syncYear);
 window.addEventListener('pageshow',syncYear);
 document.addEventListener('visibilitychange',syncYear);
 syncYear();
})();
// Same-document navigation. The header, shared dialogs and winter layer stay mounted.
(()=>{
 const header=document.querySelector('[data-ma-header]');
 if(!header||!/^https?:$/.test(location.protocol))return;
 const root=new URL('./',location.href);
 const name=u=>u.pathname.slice(root.pathname.length)||'index.html';
 // Same-directory HTML pages using this release share the navigation shell.
 const release=document.querySelector('meta[name="ma-version"]').content;
 const key=u=>u.origin===root.origin&&u.pathname.startsWith(root.pathname)&&/^[a-z0-9_-]+[.]html$/i.test(name(u))?name(u):null;
 let current=key(location),serial=0,viewerReady=Promise.resolve();
 if(!current)return;
 const pages=new Map(),requests=new Map();
 const elements='body>main,body>footer,body>template,body>dialog:not(.career-overlay):not(.contact-overlay)';
 const metadata='meta[name="description"],meta[property^="og:"],meta[name^="twitter:"],link[rel="canonical"],script[type="application/ld+json"]';
 const sheets='style:not(#ma-navigation),link[rel="stylesheet"]';
 const anchor=document.getElementById('ma-navigation');
 // Reuse live links. Match the exact stylesheet order of a direct load.
 function applyStyles(page){
  const links=[...document.head.querySelectorAll('link[rel="stylesheet"]')];
  const ordered=page.css.map(el=>{
   if(el.tagName!=='LINK')return el;
   const i=links.findIndex(l=>l.href===el.href&&l.media===el.media);
   return i<0?el:links.splice(i,1)[0];
  });
  links.forEach(link=>link.remove());
  let cursor=anchor;
  for(let i=ordered.length-1;i>=0;i--){
   const node=ordered[i];
   if(node.nextElementSibling!==cursor||node.parentNode!==document.head)cursor.before(node);
   cursor=node;
  }
  page.css=ordered;
 }
 const read=(doc,ready)=>({
   title:doc.title,nodes:[...doc.querySelectorAll(elements)],meta:[...doc.head.querySelectorAll(metadata)],
   css:[...doc.head.querySelectorAll(sheets)],ready,
   scripts:ready?[]:[...doc.body.querySelectorAll('script')].filter(s=>s.src?/\/photo-viewer\.js/.test(s.src):
    !s.textContent.includes("document.querySelector('.career-overlay')")&&!s.textContent.includes("document.querySelector('.contact-overlay')"))
 });
 pages.set(current,read(document,true));
 function load(id){
  if(pages.has(id))return Promise.resolve(pages.get(id));
  if(!requests.has(id))requests.set(id,(async()=>{
   const res=await fetch(new URL(id+'?v='+release,root),{mode:'same-origin'});
   if(!res.ok||res.redirected)throw Error('Page unavailable');
   const doc=new DOMParser().parseFromString(await res.text(),'text/html');
   if(!doc.querySelector('body>main')||!doc.querySelector('body>footer')||!doc.getElementById('ma-navigation')||doc.querySelector('meta[name=ma-version]')?.content!==release)throw Error('Release mismatch');
   const page=read(doc,false);
   pages.set(id,page);return page;
  })().finally(()=>requests.delete(id)));
  return requests.get(id);
 }
 function initialize(page){
   if(page.ready)return;
   page.ready=true;
   for(const src of page.scripts){
    const script=document.createElement('script');
    if(src.src){
     script.src=src.src;script.async=false;
     viewerReady=new Promise(resolve=>{script.onload=script.onerror=resolve});
    }
    else script.textContent=src.textContent.replace("document.querySelectorAll('button.social-item","document.querySelectorAll('main button.social-item");
    document.body.append(script);script.remove();
   }
 }
 function swap(id,page){
  const prev=pages.get(current);
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  prev.nodes=[...document.querySelectorAll(elements)];
  prev.nodes.forEach(n=>n.remove());
  prev.meta.forEach(n=>n.remove());
  prev.css.forEach(n=>{if(n.tagName==='STYLE')n.remove()});
  document.body.classList.remove('ma-home-compact');
  document.body.style.removeProperty('--ma-highlight-height');
  current=id;document.title=page.title;
  anchor.after(...page.meta);applyStyles(page);
  header.after(...page.nodes);
  for(const a of header.querySelectorAll('a[data-route]')){
   if(key(new URL(a.dataset.route || a.href,document.baseURI))===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  window.scrollTo({top:0,behavior:'instant'});
  initialize(page);
  window.dispatchEvent(new Event('ma-content'));
  // Use the page's existing measurement routines after mounting and after late resources.
  const reflow=()=>{if(current===id)window.dispatchEvent(new Event('resize'))};
  reflow();
  if(document.fonts?.status==='loading')document.fonts.ready.then(reflow);
  for(const link of page.css){
   if(link.tagName==='LINK'&&!link.sheet)link.addEventListener('load',reflow,{once:true});
  }
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   for(const n of document.querySelectorAll('body>main,body>footer'))n.animate?.([{opacity:0},{opacity:1}],{duration:300,easing:'ease-out'});
  }
 }
 async function go(url,push){
  const id=key(url),ticket=++serial;
  if(id===current){document.querySelectorAll('dialog[open]').forEach(d=>d.close());return}
  try{
   const page=await load(id);await viewerReady;
   if(ticket!==serial)return;
   if(push)history.pushState({ma:id},'',url.href);
   swap(id,page);
  }catch(err){
   if(ticket===serial){if(push&&location.href!==url.href)location.assign(url.href);else location.replace(url.href)}
  }
 }
 document.addEventListener('click',e=>{
  if(e.button!==0||e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
  const a=e.target.closest('a[href], [data-ma-header] a[data-route]');
  if(!a||a.target||a.hasAttribute('download'))return;
  const url=new URL(a.dataset.route || a.href,document.baseURI),id=key(url);
  if(!id||url.hash||[...url.searchParams.keys()].some(k=>k!=='v'))return;
  if(id===current){serial++;return}
  if(e.defaultPrevented||a.getAttribute('aria-haspopup')==='dialog')return;
  e.preventDefault();go(url,true);
 });
 window.addEventListener('ma-stay',()=>{serial++});
 window.addEventListener('popstate',()=>{if(key(location))go(new URL(location.href),false)});
})();
