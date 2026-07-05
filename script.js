document.addEventListener('DOMContentLoaded', () => {
  const pages = Array.from(document.querySelectorAll('.page'));
  const total = pages.length;
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const dotsWrap = document.getElementById('dots');

  let current = 0;      // primera página aún NO volteada
  let animating = false;

  // Construir puntos indicadores
  pages.forEach((_, i) => {
    const d = document.createElement('span');
    dotsWrap.appendChild(d);
  });
  const dots = Array.from(dotsWrap.children);

  function layout() {
    pages.forEach((page, i) => {
      if (i < current) {
        // páginas ya volteadas: apiladas detrás, la más reciente arriba de ese grupo
        page.classList.add('flipped');
        page.style.zIndex = i;
      } else {
        page.classList.remove('flipped');
        page.style.zIndex = 1000 + (total - i);
      }
    });
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    dots.forEach((d, i) => d.classList.toggle('active', i === Math.min(current, total - 1)));
  }

  function next() {
    if (animating || current >= total - 1) return;
    animating = true;
    const page = pages[current];
    page.style.zIndex = 2000; // que quede por encima mientras gira
    page.classList.add('flipped');
    current++;
    setTimeout(() => { animating = false; layout(); }, 950);
    dots.forEach((d, i) => d.classList.toggle('active', i === Math.min(current, total - 1)));
  }

  function prev() {
    if (animating || current <= 0) return;
    animating = true;
    current--;
    const page = pages[current];
    page.style.zIndex = 2000;
    page.classList.remove('flipped');
    setTimeout(() => { animating = false; layout(); }, 950);
    dots.forEach((d, i) => d.classList.toggle('active', i === Math.min(current, total - 1)));
  }

  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  // Navegación con flechas del teclado
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // Deslizar con el dedo (swipe) en móvil
  let touchX = null;
  document.querySelector('.book-wrap').addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  document.querySelector('.book-wrap').addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (dx < -40) next();
    if (dx > 40) prev();
    touchX = null;
  }, { passive: true });

  layout();
});