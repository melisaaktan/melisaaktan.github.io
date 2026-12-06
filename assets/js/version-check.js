/* MA automatic version check. Keep this file stable across releases. */
(() => {
  const local = Number(document.querySelector('meta[name="ma-version"]')?.content);
  if (!Number.isInteger(local) || !local || !/^https?:$/.test(location.protocol)) return;
  let checking = false, navigating = false;
  async function check() {
    if (checking || navigating || document.visibilityState === 'hidden') return;
    checking = true;
    try {
      const versionURL = new URL('config/version.json', document.baseURI);
      versionURL.searchParams.set('_', Date.now().toString());
      const response = await fetch(versionURL, {cache:'no-store'});
      if (!response.ok) return;
      const remote = Number((await response.json()).version);
      if (!Number.isSafeInteger(remote) || remote <= local) return;
      if (document.querySelector('dialog[open]')) return;
      const target = new URL(location.href);
      if (target.searchParams.get('v') === String(remote)) return;
      target.searchParams.set('v', String(remote));
      target.searchParams.set('_refresh', Date.now().toString());
      // Confirm this exact page has reached the same deployment before navigating.
      const page = await fetch(target, {cache:'no-store'});
      if (!page.ok) return;
      const doc = new DOMParser().parseFromString(await page.text(),'text/html');
      if (Number(doc.querySelector('meta[name="ma-version"]')?.content) !== remote) return;
      if (document.querySelector('dialog[open]')) return;
      navigating = true;
      location.replace(target.href);
    } catch (_) { /* Temporary network or deployment errors: retry later. */ }
    finally { checking = false; }
  }
  window.addEventListener('focus',check);
  window.addEventListener('pageshow',check);
  document.addEventListener('visibilitychange',check);
  setInterval(check, 60000);
  check();
})();
