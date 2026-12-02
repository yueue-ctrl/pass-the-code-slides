// Let a page claim a key with preventDefault(), or mark a custom widget
// with data-slide-interactive to keep its keyboard events inside the page.
// A new slide starts with its mouse pointer hidden. Movement wakes it;
// controls retain their own pointer while hovered or being dragged.
const pointerRoot = document.documentElement;
const controls = 'button, a, input, textarea, select, [contenteditable], [role="slider"], [role="button"], [data-pointer-interactive]';
let pointerTimer;
let pointerTarget = null;
let pointerPressed = false;
pointerRoot.classList.add('pointer-idle');
function updatePointer(event) {
  pointerTarget = event.target;
  pointerRoot.classList.remove('pointer-idle');
  clearTimeout(pointerTimer);
  if (!pointerPressed && !pointerTarget.closest?.(controls)) {
    pointerTimer = setTimeout(() => pointerRoot.classList.add('pointer-idle'), 800);
  }
}
window.addEventListener('pointermove', updatePointer);
window.addEventListener('pointerdown', event => { pointerPressed = true; updatePointer(event); });
window.addEventListener('pointerup', event => { pointerPressed = false; updatePointer(event); });
window.addEventListener('pointercancel', event => { pointerPressed = false; updatePointer(event); });
window.addEventListener('blur', () => {
  pointerPressed = false;
  clearTimeout(pointerTimer);
  pointerRoot.classList.add('pointer-idle');
});
const heldKeys = new Set();
window.addEventListener('keydown', event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
  heldKeys.add(event.code);
  if (heldKeys.has('KeyZ') && heldKeys.has('KeyY')) {
    event.preventDefault();
    parent.postMessage({ type: 'slide:toggle-pagination' }, '*');
    heldKeys.clear();
  }
});
window.addEventListener('keyup', event => heldKeys.delete(event.code));
window.addEventListener('blur', () => heldKeys.clear());
window.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest?.('input, textarea, select, button, a, [contenteditable], [data-slide-interactive]')) return;
  if ([' ', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    parent.postMessage({ type: 'slide:navigate', key: event.key }, '*');
  }
});
