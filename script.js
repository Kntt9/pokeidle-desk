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

// Coordenadas das áreas decorativas nas capturas originais. A interface continua visível.
const zoom = document.querySelector('#zoom');
const stage = full.closest('.full-image');
function setZoom(on) {
  stage.classList.toggle('zoomed', on);
  zoom.setAttribute('aria-pressed', String(on));
  zoom.title = on ? 'Ajustar à tela' : 'Ver em tamanho real';
  zoom.setAttribute('aria-label', zoom.title);
  stage.tabIndex = on ? 0 : -1;
  stage.scrollTo(0, 0);
}
zoom.addEventListener('click', () => setZoom(!stage.classList.contains('zoomed')));
const views = [
  [1400,860, [60,8,29,29,'logo'], [747,127,630,176,'lake'], ...[246,534,821,1109].map((x,k)=>[x+135,419,124,48,'fade'+k])],
  [1094,701],
  [1164,807,[21,15,185,126,'brand'],[1059,14,68,70,'logo'],[574,95,558,186,'lake']],
  [1164,807,[21,15,185,126,'brand'],[247,17,53,53,'logo'],[547,10,296,68,'lake'],[307,396,331,355,'example']],
  [474,794,[269,472,42,39,'logo'],[25,623,421,49,'lake']],
  [870,860,[60,8,29,29,'logo']],
  [844,531,[15,7,30,30,'logo'],[0,45,413,388,'lake']]
];

function frame(img) {
  const box = img.parentElement;
  const [width,height,...areas] = views[current];
  box.style.setProperty('--natural', width + 'px');
  box.dataset.view = current;
  box.style.setProperty('--ratio', width / height);
  img.width = width;
  img.height = height;
  box.lastElementChild.replaceChildren(...areas.map(([x,y,w,h,kind]) => {
    const patch = document.createElement('span');
    patch.className = kind;
    Object.assign(patch.style,{left:x/width*100+'%',top:y/height*100+'%',width:w/width*100+'%',height:h/height*100+'%'});
    return patch;
  }));
  box.classList.add('ready');
  const src = tabs[current].dataset.src;
  if (img.getAttribute('src') !== src) {
    img.style.visibility = 'hidden';
    img.onload = () => { img.style.visibility = ''; };
    img.src = src;
  }
}
frame(shot);

function showFull() {
  setZoom(false);
  frame(full);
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
  const { title, desc } = selected.dataset;
  frame(shot);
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

const preview = document.querySelector('.preview');
preview.addEventListener('click', () => {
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
  if (dialog.open && event.target === stage && stage.classList.contains('zoomed')) return;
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


// Um gesto horizontal troca a tela sem interceptar a rolagem vertical ou a pinça.
for (const surface of [preview, document.querySelector('.full-image')]) {
  let start;
  surface.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, { passive: true });
  surface.addEventListener('touchcancel', () => { start = null; });
  surface.addEventListener('touchend', e => {
    if (surface.classList.contains("zoomed") || !start || e.touches.length || window.visualViewport?.scale > 1) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    start = null;
    if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (e.cancelable) e.preventDefault();
    selectScreen(current + (dx < 0 ? 1 : -1));
  }, { passive: false });
}
