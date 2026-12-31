window.addEventListener('keydown', (e) => {
  if (!e.ctrlKey || !e.shiftKey || e.altKey || e.metaKey || e.code !== 'KeyC') return;
  e.preventDefault();
  e.stopImmediatePropagation();
  document.execCommand('copy');
}, true);
