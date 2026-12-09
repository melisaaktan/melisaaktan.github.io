/* Single shared header — V065. Run before page overlay handlers. */
(() => {
  const header = document.querySelector('[data-ma-header]');
  if (!header) return;
  header.innerHTML = `<a class="brand" href="index.html" aria-label="Home"><img src="assets/images/stethoscope.png" width="55" height="55" alt=""><span class="home-label">HOME</span></a><button class="ma-menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="ma-main-nav"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg></button><nav id="ma-main-nav" aria-label="Main navigation"><a href="professional-experience.html">Professional Experience</a><a href="academic-portfolio.html">Academic Portfolio</a><a href="contact.html">Contact</a></nav>`;
  const page = location.pathname.split('/').pop() || 'index.html';
  for (const link of header.querySelectorAll('a[href]')) {
    if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
  }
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
