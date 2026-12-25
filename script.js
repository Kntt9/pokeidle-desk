(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Header ---------- */

  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav ---------- */

  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('menu-principal');

  const setNav = (open) => {
    if (!header || !navToggle) return;
    header.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      setNav(!header.classList.contains('nav-open'));
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setNav(false);
    });

    document.addEventListener('click', (event) => {
      if (!header.classList.contains('nav-open')) return;
      if (!event.target.closest('.site-header')) setNav(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('nav-open')) {
        setNav(false);
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) setNav(false);
    });
  }

  /* ---------- Screens rail ---------- */

  const rail = document.getElementById('screen-rail');
  const railPrev = document.getElementById('rail-prev');
  const railNext = document.getElementById('rail-next');

  if (rail && railPrev && railNext) {
    const gap = () => parseFloat(getComputedStyle(rail).columnGap) || 20;
    const step = () => {
      const first = rail.querySelector('li');
      return (first ? first.getBoundingClientRect().width : 400) + gap();
    };

    const updateRail = () => {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      railPrev.disabled = rail.scrollLeft <= 2;
      railNext.disabled = rail.scrollLeft >= max;
    };

    const scrollRail = (direction) => {
      rail.scrollBy({
        left: direction * step(),
        behavior: reduceMotion.matches ? 'auto' : 'smooth',
      });
    };

    railPrev.addEventListener('click', () => scrollRail(-1));
    railNext.addEventListener('click', () => scrollRail(1));

    let ticking = false;
    rail.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(() => {
          updateRail();
          ticking = false;
        });
      },
      { passive: true }
    );
    window.addEventListener('resize', updateRail);
    updateRail();
  }

  /* ---------- Lightbox ---------- */

  const dialog = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxDesc = document.getElementById('lightbox-desc');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const cards = Array.from(document.querySelectorAll('.rail-card'));

  if (dialog && lightboxImg && cards.length) {
    let current = 0;

    const showSlide = (index) => {
      current = (index + cards.length) % cards.length;
      const card = cards[current];
      const source = card.querySelector('img');
      lightboxImg.src = source ? source.getAttribute('src') : '';
      lightboxImg.alt = source ? source.alt : '';
      lightboxTitle.textContent = card.dataset.title || '';
      lightboxDesc.textContent = card.dataset.desc || '';
    };

    const openLightbox = (index) => {
      showSlide(index);
      document.body.classList.add('lightbox-open');
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    };

    cards.forEach((card, index) => {
      card.addEventListener('click', () => openLightbox(index));
    });

    lightboxClose.addEventListener('click', () => dialog.close());
    lightboxPrev.addEventListener('click', () => showSlide(current - 1));
    lightboxNext.addEventListener('click', () => showSlide(current + 1));

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(current - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(current + 1);
      }
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('lightbox-open');
    });
  }

  /* ---------- Footer year ---------- */

  const year = document.getElementById('ano');
  if (year) year.textContent = String(new Date().getFullYear());
})();
