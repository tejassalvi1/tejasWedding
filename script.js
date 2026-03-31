// ── PETAL GENERATOR ──────────────────────────────────
  const canvas = document.getElementById('petalCanvas');
  const petalShapes = ['🌸', '🌺', '🌹', '✿', '🌼', '❀'];
  const petalColors = ['#F4B8C1', '#F2A07B', '#D4C5E2', '#C9A84C', '#E8889A'];

  function createPetal() {
    const el = document.createElement('div');
    el.classList.add('petal');
    const shape = petalShapes[Math.floor(Math.random() * petalShapes.length)];
    el.textContent = shape;
    el.style.left = Math.random() * 100 + 'vw';
    el.style.fontSize = (Math.random() * 16 + 10) + 'px';
    el.style.opacity = 0;
    el.style.animationDuration = (Math.random() * 8 + 7) + 's';
    el.style.animationDelay = (Math.random() * 5) + 's';
    canvas.appendChild(el);
    setTimeout(() => el.remove(), 16000);
  }

  setInterval(createPetal, 600);
  for (let i = 0; i < 8; i++) {
    setTimeout(createPetal, i * 200);
  }

  // ── SCROLL REVEAL ──────────────────────────────────
  const revealEls = document.querySelectorAll('.reveal, .reveal-left');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => io.observe(el));

  // ── COUNTDOWN ──────────────────────────────────────
  const weddingDate = new Date('2026-04-26T19:00:00');

  function updateCountdown() {
    const now = new Date();
    const diff = weddingDate - now;

    if (diff <= 0) {
      document.getElementById('cd-days').textContent = '🎉';
      document.getElementById('cd-hours').textContent = '🎉';
      document.getElementById('cd-mins').textContent = '🎉';
      document.getElementById('cd-secs').textContent = '🎉';
      document.querySelector('.countdown-label').textContent = 'The celebrations have begun! 🌸';
      return;
    }

    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000) / 60000);
    const secs  = Math.floor((diff % 60000) / 1000);

    document.getElementById('cd-days').textContent  = String(days).padStart(2,'0');
    document.getElementById('cd-hours').textContent = String(hours).padStart(2,'0');
    document.getElementById('cd-mins').textContent  = String(mins).padStart(2,'0');
    document.getElementById('cd-secs').textContent  = String(secs).padStart(2,'0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // ── SMOOTH SCROLL ──────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── PARALLAX BLOBS ──────────────────────────────────
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const blobs = document.querySelectorAll('.hero-blob');
    blobs.forEach((blob, i) => {
      const speed = [0.15, 0.1, 0.2][i];
      blob.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }, { passive: true });