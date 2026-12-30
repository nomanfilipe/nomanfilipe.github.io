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
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  for (const el of revealables) {
    // O que já está na tela ao abrir aparece na hora, em cascata curta.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) {
      el.style.transitionDelay = `${Math.min(revealables.indexOf(el), 6) * 70}ms`;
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

/* ---------- Esfera de pontos em 3D ---------- */
const canvas = document.querySelector<HTMLCanvasElement>('.hero-orb');
const ctx = canvas?.getContext('2d');
if (canvas && ctx) {
  const N = window.innerWidth < 760 ? 150 : 260;
  // Pontos espalhados por igual numa esfera (espiral de Fibonacci).
  const pts: [number, number, number][] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    pts.push([Math.cos(t) * r, y, Math.sin(t) * r]);
  }
  // Ligações entre vizinhos próximos, calculadas uma vez.
  const links: [number, number][] = [];
  const maxD = N > 200 ? 0.24 : 0.3;
  for (let i = 0; i < N; i++)
    for (let j = i + 1; j < N; j++) {
      const dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1], dz = pts[i][2] - pts[j][2];
      if (dx * dx + dy * dy + dz * dz < maxD * maxD) links.push([i, j]);
    }

  let w = 0, h = 0, dpr = 1;
  const size = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const b = canvas.getBoundingClientRect();
    w = b.width;
    h = b.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
  };
  size();
  window.addEventListener('resize', size, { passive: true });

  let ax = -0.35, ay = 0, tx = 0, ty = 0;
  if (fine)
    window.addEventListener(
      'pointermove',
      (e) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 0.9;
        ty = (e.clientY / window.innerHeight - 0.5) * 0.6;
      },
      { passive: true },
    );

  const proj = new Float32Array(N * 3);
  const draw = (time: number) => {
    ay = reduce ? 0.6 : time * 0.00012 + tx;
    const scroll = Math.min(window.scrollY / 600, 1.5);
    ax += (-0.35 + ty + scroll * 0.6 - ax) * 0.05;
    const cx = Math.cos(ax), sx = Math.sin(ax), cy = Math.cos(ay), sy = Math.sin(ay);
    const R = Math.min(w, h) * 0.42;
    const ox = w / 2, oy = h / 2;
    for (let i = 0; i < N; i++) {
      const [x0, y0, z0] = pts[i];
      const x1 = x0 * cy + z0 * sy;
      const z1 = -x0 * sy + z0 * cy;
      const y2 = y0 * cx - z1 * sx;
      const z2 = y0 * sx + z1 * cx;
      const s = 2.6 / (2.6 + z2); // perspectiva
      proj[i * 3] = ox + x1 * R * s;
      proj[i * 3 + 1] = oy + y2 * R * s;
      proj[i * 3 + 2] = z2;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (const [a, b] of links) {
      const z = (proj[a * 3 + 2] + proj[b * 3 + 2]) / 2; // -1 perto, 1 longe
      const alpha = 0.04 + (1 - (z + 1) / 2) * 0.22;
      ctx.strokeStyle = `rgba(36, 70, 207, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(proj[a * 3], proj[a * 3 + 1]);
      ctx.lineTo(proj[b * 3], proj[b * 3 + 1]);
      ctx.stroke();
    }
    for (let i = 0; i < N; i++) {
      const z = proj[i * 3 + 2];
      const near = 1 - (z + 1) / 2;
      ctx.fillStyle = near > 0.82 ? `rgba(14, 165, 233, ${(0.5 + near * 0.5).toFixed(3)})` : `rgba(36, 70, 207, ${(0.18 + near * 0.6).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(proj[i * 3], proj[i * 3 + 1], 0.8 + near * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  let running = false, visible = true, raf = 0;
  const loop = (t: number) => {
    draw(t);
    raf = requestAnimationFrame(loop);
  };
  const update = () => {
    const go = visible && !document.hidden && !reduce;
    if (go && !running) {
      running = true;
      raf = requestAnimationFrame(loop);
    } else if (!go && running) {
      running = false;
      cancelAnimationFrame(raf);
    }
  };
  draw(0);
  if ('IntersectionObserver' in window)
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  update();
  requestAnimationFrame(() => canvas.classList.add('is-on'));
}
