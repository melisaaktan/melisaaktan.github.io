(() => {
  const images = [...document.querySelectorAll('main img[data-photo]')];
  if (!images.length) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'photo-viewer';
  dialog.setAttribute('aria-label','Photo viewer');
  dialog.innerHTML = '<div class="viewer-toolbar"><button type="button" data-prev aria-label="Previous photo">←</button><span data-count aria-live="polite"></span><button type="button" data-next aria-label="Next photo">→</button><button type="button" data-close aria-label="Close photo viewer">×</button></div><div class="viewer-content"><div class="viewer-image"><img alt=""></div><aside class="viewer-details"><span data-location></span><h2 data-caption></h2><p data-description></p></aside></div>';
  document.body.append(dialog);
  let selected = 0, group = [], opener;
  const display = dialog.querySelector('img');
  function show(index) {
    selected = (index + group.length) % group.length;
    const source = group[selected];
    display.src = source.currentSrc || source.src;
    display.alt = source.alt;
    const card = source.closest('article');
    dialog.querySelector('[data-caption]').textContent = card?.querySelector('h3')?.textContent || source.alt;
    dialog.querySelector('[data-location]').textContent = card?.querySelector('.eyebrow')?.textContent || '';
    dialog.querySelector('[data-description]').textContent = [...(card?.querySelectorAll('p:not(.eyebrow)') || [])].map(p => p.textContent).join('\n');
    dialog.querySelector('[data-count]').textContent = (selected+1)+' / '+group.length;
    for (const b of dialog.querySelectorAll('[data-prev],[data-next]')) b.disabled = group.length < 2;
  }
  images.forEach(image => {
    const button = image.closest('button[data-open-photo]');
    button.addEventListener('click', () => {
      opener = button;
      group = images.filter(i => !i.closest('[hidden]'));
      show(group.indexOf(image));
      dialog.showModal();
    });
  });
  dialog.querySelector('[data-prev]').onclick = () => show(selected-1);
  dialog.querySelector('[data-next]').onclick = () => show(selected+1);
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); show(selected+(e.key==='ArrowLeft'?-1:1)); }
  });
  dialog.addEventListener('close', () => { display.removeAttribute('src'); opener?.focus(); });
})();
