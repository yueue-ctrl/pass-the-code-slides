// Let a page claim a key with preventDefault(), or mark a custom widget
// with data-slide-interactive to keep its keyboard events inside the page.
window.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest?.('input, textarea, select, button, a, [contenteditable], [data-slide-interactive]')) return;
  if ([' ', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    parent.postMessage({ type: 'slide:navigate', key: event.key }, '*');
  }
});
