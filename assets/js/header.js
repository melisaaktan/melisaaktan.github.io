/* Single shared header — V065. Run before page overlay handlers. */
(() => {
  const header = document.querySelector('[data-ma-header]');
  if (!header) return;
  header.innerHTML = `<a class="brand" href="index.html" aria-label="Home"><img src="assets/images/stethoscope.png" width="55" height="55" alt=""><span class="home-label">HOME</span></a><nav aria-label="Main navigation"><a href="professional-experience.html">Professional Experience</a><a href="academic-portfolio.html">Academic Portfolio</a><a href="contact.html">Contact</a></nav>`;
  const page = location.pathname.split('/').pop() || 'index.html';
  for (const link of header.querySelectorAll('a[href]')) {
    if (link.getAttribute('href') === page) link.setAttribute('aria-current', 'page');
  }
})();
