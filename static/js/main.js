/* =============================================================
   Portfolio — main.js
   Custom cursor · Canvas particles · Typed text
   Scroll reveal · Active nav · Mobile menu
   ============================================================= */

'use strict';

/* ─── Custom Cursor ─────────────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring   = document.getElementById('cursor-ring');
  if (!cursor || !ring) return;

  let mouseX = window.innerWidth  / 2;
  let mouseY = window.innerHeight / 2;
  let ringX  = mouseX;
  let ringY  = mouseY;
  let visible = false;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!visible) {
      cursor.style.opacity = '1';
      ring.style.opacity   = '1';
      visible = true;
    }

    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    ring.style.opacity   = '0';
    visible = false;
  });

  // Smooth ring follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.10;
    ringY += (mouseY - ringY) * 0.10;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover states
  const hoverTargets = 'a, button, .skill-tag, .highlight-item, .project-card, .edu-card, .contact-link';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
})();


/* ─── Navigation Scroll ─────────────────────────────────────── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
})();


/* ─── Active Nav Link (scroll spy) ─────────────────────────── */
(function initScrollSpy() {
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = [...navLinks]
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  function updateActive() {
    let current = '';
    const scrollY = window.scrollY;

    sections.forEach(section => {
      if (scrollY >= section.offsetTop - 140) {
        current = '#' + section.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === current);
    });
  }

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();


/* ─── Mobile Menu ────────────────────────────────────────────── */
(function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu      = document.getElementById('mobile-menu');
  const overlay   = document.getElementById('mobile-overlay');
  if (!hamburger || !menu) return;

  function open() {
    hamburger.classList.add('active');
    menu.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    hamburger.classList.remove('active');
    menu.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    menu.classList.contains('open') ? close() : open();
  });

  if (overlay) overlay.addEventListener('click', close);

  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', close);
  });
})();


/* ─── Smooth Scroll ─────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const offset = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: offset, behavior: 'smooth' });
    });
  });
})();


/* ─── Scroll Reveal (Intersection Observer) ─────────────────── */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el       = entry.target;
      const siblings = [...(el.parentElement?.querySelectorAll('.reveal') ?? [])];
      const idx      = siblings.indexOf(el);

      el.style.transitionDelay = `${Math.min(idx * 0.08, 0.4)}s`;
      el.classList.add('visible');
      observer.unobserve(el);
    });
  }, {
    threshold:   0.08,
    rootMargin:  '0px 0px -40px 0px',
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();


/* ─── Typed Text (Hero) ──────────────────────────────────────── */
(function initTyped() {
  const el = document.getElementById('hero-typed');
  if (!el) return;

  const phrases = [
    'Estudiante de ASIR en Madrid',
    'Apasionado por las redes y sistemas',
    'Desarrollador Python · Flask · Web',
    'Disponible para trabajar contigo ✦',
  ];

  let pIdx    = 0;
  let cIdx    = 0;
  let deleting = false;
  let speed   = 70;

  function tick() {
    const phrase = phrases[pIdx];

    if (deleting) {
      el.textContent = phrase.slice(0, cIdx - 1);
      cIdx--;
      speed = 28;
    } else {
      el.textContent = phrase.slice(0, cIdx + 1);
      cIdx++;
      speed = 72;
    }

    if (!deleting && cIdx === phrase.length) {
      deleting = true;
      speed = 2200;
    } else if (deleting && cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      speed = 420;
    }

    setTimeout(tick, speed);
  }

  // Delay start until after hero animations settle
  setTimeout(tick, 1600);
})();


/* ─── Hero Canvas (Constellation Particles) ─────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -9999, y: -9999 };
  let raf;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', () => { resize(); buildParticles(); });

  // Track mouse to attract particles slightly
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // ── Particle class ──────────────────────────────────────────
  class Particle {
    constructor() { this.reset(true); }

    reset(random = false) {
      this.x  = random ? Math.random() * canvas.width  : Math.random() * canvas.width;
      this.y  = random ? Math.random() * canvas.height : -10;
      this.vx = (Math.random() - 0.5) * 0.28;
      this.vy = (Math.random() - 0.5) * 0.28;
      this.r  = Math.random() * 1.4 + 0.4;
      this.a  = Math.random() * 0.55 + 0.08;
      this.baseColor = Math.random() > 0.55 ? '245,168,184' : '196,80,105';
    }

    update() {
      // Mild mouse repulsion
      const dx   = this.x - mouse.x;
      const dy   = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        const force = (120 - dist) / 120 * 0.25;
        this.vx += (dx / dist) * force;
        this.vy += (dy / dist) * force;
      }

      // Damping
      this.vx *= 0.992;
      this.vy *= 0.992;

      this.x += this.vx;
      this.y += this.vy;

      // Soft wrap
      if (this.x < -5)                 this.x = canvas.width  + 5;
      if (this.x > canvas.width  + 5)  this.x = -5;
      if (this.y < -5)                 this.y = canvas.height + 5;
      if (this.y > canvas.height + 5)  this.y = -5;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.baseColor},${this.a})`;
      ctx.fill();
    }
  }

  function buildParticles() {
    const density  = 16000;  // px² per particle
    const area     = canvas.width * canvas.height;
    const count    = Math.min(90, Math.floor(area / density));
    particles = Array.from({ length: count }, () => new Particle());
  }
  buildParticles();

  // Max connection distance
  const MAX_DIST = 130;

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const d2 = dx * dx + dy * dy;

        if (d2 < MAX_DIST * MAX_DIST) {
          const alpha = (1 - Math.sqrt(d2) / MAX_DIST) * 0.14;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(196,80,105,${alpha})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    raf = requestAnimationFrame(frame);
  }
  frame();

  // Pause when tab is hidden to save resources
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      frame();
    }
  });
})();


/* ─── Skill Tag staggered entrance ──────────────────────────── */
(function initSkillTags() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const tags = entry.target.querySelectorAll('.skill-tag');
      tags.forEach((tag, i) => {
        tag.style.opacity         = '0';
        tag.style.transform       = 'translateY(10px)';
        tag.style.transition      = `opacity 0.35s ease ${i * 0.05}s, transform 0.35s ease ${i * 0.05}s`;
        requestAnimationFrame(() => {
          tag.style.opacity   = '1';
          tag.style.transform = 'translateY(0)';
        });
      });
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.25 });

  document.querySelectorAll('.skill-category').forEach(el => observer.observe(el));
})();


/* ─── Subtle tilt on project cards ──────────────────────────── */
(function initTilt() {
  // Only on non-touch devices
  if (window.matchMedia('(hover: none)').matches) return;

  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const maxRot = 5;
      card.style.transform = `translateY(-10px) perspective(600px) rotateX(${-dy * maxRot}deg) rotateY(${dx * maxRot}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ─── Page Load fade-in ──────────────────────────────────────── */
document.documentElement.style.opacity = '0';
window.addEventListener('DOMContentLoaded', () => {
  document.documentElement.style.transition = 'opacity 0.5s ease';
  document.documentElement.style.opacity    = '1';
});
