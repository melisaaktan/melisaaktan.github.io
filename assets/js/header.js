/* Single shared header — V065. Run before page overlay handlers. */
(() => {
  const header = document.querySelector('[data-ma-header]');
  if (!header) return;
  header.innerHTML = `<div class="brand"><a class="ma-butterfly" href="index.html" aria-label="Home"><span class="wing left"></span><span class="wing"></span><svg class="thorax" viewBox="0 0 300 230"><g stroke="#693448" fill="none" stroke-width="1.8"><path d="M150 105Q143 79 125 66M150 105Q157 79 175 66"/></g><g fill="#662d48"><circle cx="150" cy="104" r="5"/><ellipse cx="150" cy="119" rx="6" ry="14"/><ellipse cx="150" cy="146" rx="3.6" ry="22"/></g></svg></a><svg class="ma-signature" viewBox="0 0 124 54" role="img" aria-label="Medical Student — Melisa" xmlns="http://www.w3.org/2000/svg"><text x="62" y="11" text-anchor="middle" fill="#124e50" style="font:500 11px MAInter,Arial,sans-serif;letter-spacing:.35px;text-transform:none">Medical Student</text><svg x="0" y="14" width="124" height="36.37" viewBox="552 741 566 166" overflow="hidden"><defs><filter id="ma-rose" color-interpolation-filters="sRGB" x="0%" y="0%" width="100%" height="100%"><feColorMatrix type="matrix" values="0 0.07450980392156858 0 0 0.9254901960784314 0 0.43137254901960786 0 0 0.5686274509803921 0 0.3058823529411765 0 0 0.6941176470588235 0 0 0 1 0"/></filter></defs><image filter="url(#ma-rose)" href="assets/images/ma-signature.png" width="1536" height="1024"/></svg></svg></div><button class="ma-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ma-main-nav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><nav id="ma-main-nav" aria-label="Main navigation"><a href="professional-experience.html">Professional Experience</a><a href="academic-portfolio.html">Academic Portfolio</a><a href="contact.html">Contact</a></nav>`;
  const page = location.pathname.split('/').pop() || 'index.html';
  for (const link of header.querySelectorAll('a[href]')) {
    link.dataset.route = link.getAttribute('href');
    link.removeAttribute('href');
    link.setAttribute('role','link');
    link.tabIndex = 0;
    link.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.repeat) return;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey || e.shiftKey) window.open(link.dataset.route,'_blank','noopener');
      else link.click();
    });
    if (link.dataset.route === page) link.setAttribute('aria-current', 'page');
  }
  // Runs after the dialog and same-document navigation handlers.
  function fallback(e) {
    const link = e.target.closest('[data-ma-header] a[data-route]');
    if (!link || e.defaultPrevented || (e.button !== 0 && e.button !== 1)) return;
    e.preventDefault();
    if (e.button === 1 || e.ctrlKey || e.metaKey || e.shiftKey) window.open(link.dataset.route,'_blank','noopener');
    else location.assign(link.dataset.route);
  }
  window.addEventListener('click',fallback);
  window.addEventListener('auxclick',fallback);
  const toggle = header.querySelector('.ma-menu-toggle');
  const nav = header.querySelector('nav');
  const mobile = window.matchMedia('(max-width:760px)');
  function setMenu(open) {
    nav.classList.toggle('ma-menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  header.classList.add('ma-menu-ready');
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (!header.contains(e.target)) setMenu(false); });
  header.addEventListener('keydown', e => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
  if (mobile.addEventListener) mobile.addEventListener('change', () => setMenu(false));
  else if (mobile.addListener) mobile.addListener(() => setMenu(false));
})();

// Each wing pivots about its inner edge. The hit area stays fixed.
(()=>{
 const insect=document.querySelector('.ma-butterfly');
 if(!insect)return;
 const allowed=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
 let raf=0,angle=0,active=false;
 const paint=a=>{angle=a;insect.style.setProperty('--fold',a.toFixed(4)+'deg')};
 const stop=()=>{active=false;cancelAnimationFrame(raf);paint(0)};
 function enter(e){
  if(active||!allowed.matches||e.pointerType!=='mouse')return;
  cancelAnimationFrame(raf);active=true;
  const start=performance.now(),initial=angle;
  function beat(now){
   const elapsed=Math.max(0,now-start),t=elapsed%8600;
   const phase=t%4300;
   const peak=t<4300?48:34;
   const turn=phase<2800?peak*Math.sin(Math.PI*phase/2800)**2:0;
   const blend=(1-Math.cos(Math.PI*Math.min(1,elapsed/500)))/2;
   paint(initial*(1-blend)+turn*blend);
   raf=requestAnimationFrame(beat);
  }
  raf=requestAnimationFrame(beat);
 }
 function leave(){
  if(!active)return;
  active=false;cancelAnimationFrame(raf);
  if(!angle)return;
  const start=performance.now(),initial=angle;
  function unfold(now){
   const p=Math.min(1,Math.max(0,(now-start)/800));
   paint(initial*(1+Math.cos(Math.PI*p))/2);
   if(p<1)raf=requestAnimationFrame(unfold);
  }
  raf=requestAnimationFrame(unfold);
 }
 insect.addEventListener('pointerenter',enter);
 insect.addEventListener('pointerleave',leave);
 insect.addEventListener('pointercancel',leave);
 window.addEventListener('blur',leave);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
 allowed.addEventListener?.('change',stop);
})();
