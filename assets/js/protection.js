/* V074 — client-side copy deterrence; not DRM. */
(() => {
  'use strict';
  const block = e => { if (e.cancelable) e.preventDefault(); };
  const editable = t => t instanceof Element && !!t.closest('input,textarea,select,[contenteditable="true"]');
  document.addEventListener('contextmenu', block, true);
  document.addEventListener('dragstart', e => {
    if (e.target instanceof Element && e.target.closest('img,video')) block(e);
  }, true);
  document.addEventListener('selectstart', e => { if (!editable(e.target)) block(e); }, true);
  document.addEventListener('copy', e => { if (!editable(e.target)) block(e); }, true);
  document.addEventListener('keydown', e => {
    const key = e.key.toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const dev = key === 'f12' || (mod && e.shiftKey && ['i','j','c'].includes(key)) ||
      (e.metaKey && e.altKey && ['i','j','c'].includes(key)) || (mod && key === 'u');
    if (dev || (mod && key === 's') || (mod && key === 'c' && !editable(e.target)) || key === 'printscreen') block(e);
  }, true);
})();
