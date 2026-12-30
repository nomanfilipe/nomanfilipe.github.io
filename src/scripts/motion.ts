// Movimento da página: esfera de pontos em 3D na abertura, entrada dos blocos com profundidade, parallax e
// inclinação dos cartões. Tudo é enfeite: sem JavaScript, ou com "reduzir movimento" ligado, o texto aparece igual.

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;

/* ---------- Entrada dos blocos ---------- */
const revealables = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
if (!reduce && 'IntersectionObserver' in window) {
  root.classList.add('motion');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px', threshold: 0 },
  );
  for (const el of revealables) {
    // O que já está na tela ao abrir aparece na hora, em cascata curta.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) {
      el.style.transitionDelay = `${Math.min(revealables.indexOf(el), 6) * 60}ms`;
      requestAnimationFrame(() => el.classList.add('is-in'));
      el.addEventListener('transitionend', () => (el.style.transitionDelay = ''), { once: true });
    } else io.observe(el);
  }
}

/* ---------- Parallax ---------- */
const hero = document.querySelector<HTMLElement>('[data-hero]');
const layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const vh = window.innerHeight;
    if (hero) {
      const p = Math.min(Math.max(window.scrollY / Math.max(hero.offsetHeight, 1), 0), 1);
      hero.style.setProperty('--hp', p.toFixed(4));
    }
    for (const el of layers) {
      const r = el.getBoundingClientRect();
      // -1 quando o bloco entra por baixo, 0 no meio da tela, 1 quando sai por cima.
      const p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
      el.style.setProperty('--p', Math.min(Math.max(p, -1), 1).toFixed(4));
    }
  });
}
if (!reduce) {
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
}

/* ---------- Inclinação dos cartões ---------- */
if (!reduce && fine) {
  for (const card of document.querySelectorAll<HTMLElement>('[data-tilt]')) {
    card.addEventListener('pointermove', (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-y * 6).toFixed(2)}deg`);
      card.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`);
      card.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  }
}
