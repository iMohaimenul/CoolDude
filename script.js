/* ============================================
   COOLDUDE — Dynamic Text Interactions
   ============================================ */

// ---- Particle Background ----
(function initParticles() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(160, 130, 255, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  (function loop() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
})();

// ---- Tagline Typed Text ----
(function taglineTyper() {
  const phrases = [
    'Stylish. Bold. Unstoppable.',
    'Breaking the ordinary.',
    'Too cool for the mainstream.',
    'Enter the vibe zone.',
    'Built different.'
  ];
  const el = document.getElementById('tagline');
  let phraseIdx = 0, charIdx = 0, deleting = false;

  function tick() {
    const current = phrases[phraseIdx];
    if (!deleting) {
      el.textContent = current.slice(0, ++charIdx);
      if (charIdx === current.length) { setTimeout(() => { deleting = true; tick(); }, 2000); return; }
    } else {
      el.textContent = current.slice(0, --charIdx);
      if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 40 : 80);
  }
  tick();
})();

// ---- Wave Text Builder ----
(function buildWave() {
  const container = document.getElementById('wave-text');
  'COOLDUDE'.split('').forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'letter';
    span.textContent = ch;
    span.style.setProperty('--i', i);
    container.appendChild(span);
  });
})();

// ---- Scramble Effect ----
(function scrambleEffect() {
  const el = document.getElementById('scramble-text');
  const original = 'COOLDUDE';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';
  let interval;

  function scramble() {
    let iterations = 0;
    clearInterval(interval);
    interval = setInterval(() => {
      el.textContent = original.split('').map((ch, i) => {
        if (i < iterations) return original[i];
        return chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      if (iterations >= original.length) clearInterval(interval);
      iterations += 1 / 3;
    }, 40);
  }

  // Auto-trigger on scroll into view
  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) scramble();
  }, { threshold: 0.5 });
  observer.observe(el);

  el.addEventListener('mouseenter', scramble);
})();

// ---- Morph Text ----
(function morphText() {
  const words = ['COOLDUDE', 'AWESOME', 'LEGEND', 'SAVAGE', 'COOLDUDE'];
  const morph1 = document.getElementById('morph1');
  const morph2 = document.getElementById('morph2');
  let idx = 0;
  let morphFraction = 0;
  let cooldown = 60; // frames to wait between morphs

  morph1.textContent = words[0];
  morph2.textContent = words[1];

  function animate() {
    if (cooldown > 0) { cooldown--; requestAnimationFrame(animate); return; }

    morphFraction += 0.015;

    if (morphFraction >= 1) {
      morphFraction = 0;
      cooldown = 60;
      idx = (idx + 1) % words.length;
      morph1.textContent = words[idx];
      morph2.textContent = words[(idx + 1) % words.length];
    }

    morph2.style.filter = `blur(${Math.min(8, (1 - morphFraction) * 8)}px)`;
    morph2.style.opacity = morphFraction;
    morph1.style.filter = `blur(${Math.min(8, morphFraction * 8)}px)`;
    morph1.style.opacity = 1 - morphFraction;

    requestAnimationFrame(animate);
  }
  animate();

  // Add an SVG filter for the morph effect
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.position = 'absolute';
  svg.style.width = '0';
  svg.style.height = '0';
  svg.innerHTML = `<defs><filter id="morph-filter"><feGaussianBlur in="SourceGraphic" stdDeviation="0" result="blur"/><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo"/><feBlend in="SourceGraphic" in2="goo"/></filter></defs>`;
  document.body.appendChild(svg);
})();

// ---- Bounce Text ----
(function buildBounce() {
  const container = document.getElementById('bounce-text');
  const letters = 'COOLDUDE'.split('');

  function build() {
    container.innerHTML = '';
    letters.forEach((ch, i) => {
      const span = document.createElement('span');
      span.className = 'letter';
      span.textContent = ch;
      span.style.setProperty('--i', i);
      container.appendChild(span);
    });
  }

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) build();
  }, { threshold: 0.5 });
  observer.observe(container);
})();

// ---- Typewriter ----
(function typewriter() {
  const phrases = [
    'COOLDUDE',
    'The Legend',
    'Stay Cool 😎',
    '{ code + style }',
    'COOLDUDE'
  ];
  const el = document.getElementById('tw-text');
  let pIdx = 0, cIdx = 0, deleting = false;

  function tick() {
    const cur = phrases[pIdx];
    if (!deleting) {
      el.textContent = cur.slice(0, ++cIdx);
      if (cIdx === cur.length) { setTimeout(() => { deleting = true; tick(); }, 1800); return; }
    } else {
      el.textContent = cur.slice(0, --cIdx);
      if (cIdx === 0) { deleting = false; pIdx = (pIdx + 1) % phrases.length; }
    }
    setTimeout(tick, deleting ? 50 : 100);
  }
  tick();
})();
