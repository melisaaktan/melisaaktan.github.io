/* V048: check releases in the background; never interrupt a rendered page. */
(() => {
  const local = Number(document.querySelector('meta[name="ma-version"]')?.content);
  if (!Number.isSafeInteger(local) || local < 1 || !/^https?:$/.test(location.protocol)) return;
  let latest = local, checking = false;
  try { latest = Math.max(local, Number(sessionStorage.getItem('ma-latest-release')) || 0); } catch (_) {}
  const pages = new Set(['index.html','academic-portfolio.html','professional-experience.html','contact.html']);
  function updateLinks() {
    if (latest <= local) return;
    for (const a of document.querySelectorAll('a[href], [data-ma-header] a[data-route]')) {
      const u = new URL(a.dataset.route || a.href, document.baseURI);
      if (u.origin !== location.origin || !pages.has(u.pathname.split('/').pop())) continue;
      // Preserve overlay triggers, which use exact href selectors at initialization.
      if (a.getAttribute('aria-haspopup') === 'dialog' || /(?:professional-experience|contact)\.html$/.test(u.pathname)) continue;
      u.searchParams.set('v', String(latest));
      u.searchParams.delete('_refresh');
      if (a.dataset.route) a.dataset.route = u.href; else a.href = u.href;
    }
  }
  async function check() {
    if (checking || document.visibilityState === 'hidden') return;
    checking = true;
    try {
      const u = new URL('config/version.json', document.baseURI);
      u.searchParams.set('_', String(Date.now()));
      const response = await fetch(u, {cache:'no-store'});
      if (!response.ok) return;
      const remote = Number((await response.json()).version);
      if (!Number.isSafeInteger(remote) || remote < 1) return;
      latest = Math.max(local, remote);
      try { sessionStorage.setItem('ma-latest-release', String(latest)); } catch (_) {}
      updateLinks();
    } catch (_) {} finally { checking = false; }
  }
  function start() { updateLinks(); setTimeout(check, 3000); setInterval(check, 60000); }
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start, {once:true});
})();
