const slides = [
  { title: '开场', src: 'slides/01.html' },
  { title: '独立交互', src: 'slides/02.html' },
  { title: '开始创作', src: 'slides/03.html' },
];
const stage = document.querySelector('#stage');
const pagination = document.querySelector('#pagination');
const counter = document.querySelector('#counter');
let current = -1;
let frame;
const buttons = slides.map((slide, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', `第 ${index + 1} 页：${slide.title}`);
  button.addEventListener('click', () => show(index));
  pagination.append(button);
  return button;
});
function show(index) {
  if (index < 0 || index >= slides.length || index === current) return;
  current = index;
  frame = document.createElement('iframe');
  frame.title = `第 ${index + 1} 页：${slides[index].title}`;
  // A fresh document per visit: styles, listeners and timers belong to this page only.
  frame.setAttribute('sandbox', 'allow-scripts');
  frame.src = slides[index].src;
  stage.replaceChildren(frame);
  buttons.forEach((button, i) => {
    if (i === index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  if (counter) counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
  history.replaceState(null, '', `#${index + 1}`);
}
function navigate(key) {
  if (key === ' ' || key === 'ArrowRight' || key === 'ArrowDown') show(current + 1);
  if (key === 'ArrowLeft' || key === 'ArrowUp') show(current - 1);
}
window.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.target.closest?.('input, textarea, select, button, a, [contenteditable], [data-slide-interactive]')) return;
  if ([' ', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(event.key)) {
    event.preventDefault();
    navigate(event.key);
  }
});
window.addEventListener('message', event => {
  if (event.source !== frame?.contentWindow || event.data?.type !== 'slide:navigate') return;
  navigate(event.data.key);
});
function fromHash() {
  const index = Number(location.hash.slice(1)) - 1;
  show(Number.isInteger(index) && index >= 0 && index < slides.length ? index : 0);
}
window.addEventListener('hashchange', fromHash);
fromHash();
