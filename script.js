const toggle = document.querySelector('#toggle');
const menu = document.querySelector('#menu');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('open', open);
}

toggle.addEventListener('click', event => {
  setMenu(!menu.classList.contains('open'));
  if (event.detail === 0 && menu.classList.contains('open')) menu.querySelector('a').focus();
});
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
});
matchMedia('(max-width: 960px)').addEventListener('change', () => setMenu(false));

const tabs = [...document.querySelectorAll('[role="tab"]')];
const strip = document.querySelector('.tabs');
const panel = document.querySelector('#panel');
const shot = document.querySelector('#shot');
const dialog = document.querySelector('dialog');
const full = document.querySelector('#full');
let current = 0;

function showFull() {
  full.src = shot.src;
  full.alt = shot.alt;
  document.querySelector('#full-title').textContent = shot.alt;
}

function selectScreen(index) {
  current = (index + tabs.length) % tabs.length;
  const selected = tabs[current];
  tabs.forEach(tab => {
    tab.setAttribute('aria-selected', String(tab === selected));
    tab.tabIndex = tab === selected ? 0 : -1;
  });
  // Só a faixa das abas deve rolar quando a imagem mudar.
  const left = selected.getBoundingClientRect().left - strip.getBoundingClientRect().left;
  strip.scrollLeft += left - (strip.clientWidth - selected.offsetWidth) / 2;
  panel.setAttribute('aria-labelledby', selected.id);
  const { title, desc, src } = selected.dataset;
  shot.src = src;
  shot.alt = title;
  document.querySelector('#caption').textContent = title;
  document.querySelector('#explain').textContent = desc;
  document.querySelector('#counter').textContent = (current + 1) + ' / ' + tabs.length;
  if (dialog.open) showFull();
}

tabs.forEach((tab, index) => tab.addEventListener('click', () => selectScreen(index)));
document.querySelectorAll('[data-screen]').forEach(link => {
  link.addEventListener('click', () => selectScreen(Number(link.dataset.screen)));
});
document.querySelectorAll('[data-step]').forEach(button => {
  button.addEventListener('click', () => selectScreen(current + Number(button.dataset.step)));
});

document.querySelector('.preview').addEventListener('click', () => {
  showFull();
  dialog.showModal();
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
    return;
  }
  const inTabs = strip.contains(event.target);
  if (!inTabs && !dialog.open && !panel.contains(event.target)) return;
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  switch (event.key) {
    case 'ArrowLeft': selectScreen(current - 1); break;
    case 'ArrowRight': selectScreen(current + 1); break;
    case 'Home': selectScreen(0); break;
    case 'End': selectScreen(tabs.length - 1); break;
    default: return;
  }
  event.preventDefault();
  if (inTabs) tabs[current].focus({ preventScroll: true });
});

document.querySelector('#ano').textContent = new Date().getFullYear();
