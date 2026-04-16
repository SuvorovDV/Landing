/* ░░░ ALA RUS / GLAMPING ─ INTERACTIONS ░░░ */
(() => {
  /* — staggered reveal on scroll — */
  const items = document.querySelectorAll('[data-reveal]:not([data-reveal="instant"])');
  items.forEach(el => {
    const d = el.getAttribute('data-delay');
    if (d) el.style.setProperty('--d', `${d}ms`);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));

  /* — disclaimer popup, delayed — */
  const popup = document.getElementById('popup');
  if (popup) {
    setTimeout(() => {
      popup.hidden = false;
      requestAnimationFrame(() => popup.setAttribute('data-show', '1'));
    }, 1800);
    popup.querySelector('.popup__close')?.addEventListener('click', () => {
      popup.removeAttribute('data-show');
      setTimeout(() => popup.hidden = true, 500);
    });
  }

  /* — hero embers (drifting up like sparks from a fire) — */
  const cvs = document.getElementById('embers');
  if (cvs && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = cvs.getContext('2d');
    let w, h, dpr;
    const sparks = [];
    const COUNT = 70;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = cvs.getBoundingClientRect();
      w = r.width; h = r.height;
      cvs.width = w * dpr; cvs.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const spawn = (atY) => ({
      x: Math.random() * w,
      y: atY ?? h + Math.random() * 40,
      r: Math.random() * 1.6 + 0.4,
      vy: -(Math.random() * 0.6 + 0.25),
      vx: (Math.random() - 0.5) * 0.3,
      life: Math.random() * 1 + 0.4,
      hue: 18 + Math.random() * 22,
      flicker: Math.random() * 0.06 + 0.02
    });

    resize();
    for (let i = 0; i < COUNT; i++) sparks.push(spawn(Math.random() * h));

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.x += s.vx + Math.sin(s.y * 0.01) * 0.3;
        s.y += s.vy;
        s.life -= s.flicker * 0.02;
        const alpha = Math.max(0, Math.min(1, s.life)) * 0.85;
        ctx.beginPath();
        ctx.fillStyle = `hsla(${s.hue}, 90%, 65%, ${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.y < -10 || s.life <= 0) sparks[i] = spawn();
      }
      raf = requestAnimationFrame(tick);
    };
    tick();

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 150);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else tick();
    });
  }

  /* — hero parallax on mouse — */
  const heroTitle = document.querySelector('.hero__title');
  const heroSeal = document.querySelector('.hero__seal');
  if (heroTitle && matchMedia('(hover: hover)').matches) {
    document.querySelector('.hero')?.addEventListener('mousemove', (e) => {
      const rx = (e.clientX / window.innerWidth - 0.5);
      const ry = (e.clientY / window.innerHeight - 0.5);
      heroTitle.style.transform = `translate3d(${rx * -10}px, ${ry * -6}px, 0)`;
      if (heroSeal) heroSeal.style.transform = `translate3d(${rx * 18}px, ${ry * 12}px, 0)`;
    });
  }

  /* — smooth scroll for in-page anchors (browser does it, but ensure offset) — */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 20, behavior: 'smooth' });
    });
  });
})();
