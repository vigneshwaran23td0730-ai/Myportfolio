/* ===================================================
   VIGNESHWARAN V — PORTFOLIO · SCRIPT
   Full-Stack Developer & AI/ML Engineer | Puducherry, India
   =================================================== */

'use strict';

/* ===================================================
   1. PARTICLE CANVAS
   =================================================== */
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];
  const COUNT = 85;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function rand(a, b) { return Math.random() * (b - a) + a; }

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x  = rand(0, W);
      this.y  = rand(0, H);
      this.vx = rand(-0.15, 0.15);
      this.vy = rand(-0.15, 0.15);
      this.r  = rand(0.6, 1.8);
      this.alpha = rand(0.15, 0.55);
      this.color = Math.random() > 0.5 ? '0,212,255' : '0,245,160';
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < COUNT; i++) particles.push(new Particle());

  function drawConnections() {
    const MAX_DIST = 115;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = (i % 2 === 0) ? `rgba(0,212,255,${alpha})` : `rgba(0,245,160,${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===================================================
   2. TYPEWRITER EFFECT
   =================================================== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  if (!el) return;

  const phrases = [
    'Full-Stack Web Platforms',
    'Applied AI & ML Systems',
    'Emergency Healthcare Tech',
    'Production EdTech Systems',
    'Reinforcement Learning Agents',
    'Offline-First PWAs',
  ];

  let pIdx = 0, cIdx = 0, deleting = false;
  const SPEED_TYPE = 75, SPEED_DELETE = 40, PAUSE = 1800;

  function tick() {
    const current = phrases[pIdx];

    if (!deleting) {
      el.textContent = current.slice(0, ++cIdx);
      if (cIdx === current.length) {
        deleting = true;
        return setTimeout(tick, PAUSE);
      }
    } else {
      el.textContent = current.slice(0, --cIdx);
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? SPEED_DELETE : SPEED_TYPE);
  }
  setTimeout(tick, 600);
})();

/* ===================================================
   3. NAVBAR — scroll behaviour & active link
   =================================================== */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const links    = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    navbar.classList.toggle('scrolled', window.scrollY > 30);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 130) current = sec.id;
    });
    links.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  links.forEach(link => link.addEventListener('click', () => {
    document.getElementById('nav-links').classList.remove('open');
    document.getElementById('hamburger').classList.remove('open');
  }));
})();

/* ===================================================
   4. HAMBURGER MENU
   =================================================== */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  if (!hamburger) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
})();

/* ===================================================
   5. SCROLL REVEAL (AOS)
   =================================================== */
(function initAOS() {
  const els = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('aos-animate');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observer.observe(el);
  });
})();

/* ===================================================
   6. SKILLS TABS
   =================================================== */
(function initSkillsTabs() {
  const tabs   = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skills-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const panel = document.getElementById(`tab-${tab.dataset.tab}`);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ===================================================
   7. PROJECTS FILTER
   =================================================== */
(function initProjectsFilter() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const cats = card.dataset.cat || '';
        const show = filter === 'all' || cats.includes(filter);
        card.style.transition = 'opacity .3s ease, transform .3s ease';

        if (show) {
          card.style.display = '';
          setTimeout(() => { card.style.opacity = '1'; card.style.transform = ''; }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.96)';
          setTimeout(() => { card.style.display = 'none'; }, 280);
        }
      });
    });
  });
})();

/* ===================================================
   8. CONTACT FORM
   =================================================== */
(function initContactForm() {
  const form    = document.getElementById('contact-form');
  const sendBtn = document.getElementById('send-btn');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const name    = document.getElementById('cf-name').value.trim();
    const email   = document.getElementById('cf-email').value.trim();
    const subject = document.getElementById('cf-subject').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    if (!name || !email || !message) return;

    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending message...';
    sendBtn.disabled = true;

    await new Promise(r => setTimeout(r, 1200));

    sendBtn.innerHTML = '<i class="fas fa-check"></i> Message Received!';
    sendBtn.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';

    if (window.showToast) {
      window.showToast('✉️ Thank you! Your message has been sent to Vigneshwaran V.');
    }

    form.reset();
    setTimeout(() => {
      sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      sendBtn.style.background = '';
      sendBtn.disabled = false;
    }, 3200);
  });
})();

/* ===================================================
   9. BACK TO TOP
   =================================================== */
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

/* ===================================================
   10. INTERACTIVE 3D TILT ON CARDS
   =================================================== */
(function initTilt() {
  const cards = document.querySelectorAll(
    '.project-card, .about-card, .cert-card, .exp-card, .portrait-glass-card'
  );

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width  / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      card.style.transform = `translateY(-6px) rotateX(${-dy * 3.5}deg) rotateY(${dx * 3.5}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ===================================================
   11. STAT COUNTER ANIMATION
   =================================================== */
(function initCounters() {
  const statNums = document.querySelectorAll('.stat-num');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);

      const el = entry.target;
      const raw = el.textContent.trim();

      let targetNum = 0;
      let formatFn = n => n;

      if (raw === '8.65') {
        targetNum = 8.65;
        formatFn = n => n.toFixed(2);
      } else if (raw.includes('Top 50')) {
        targetNum = 50;
        formatFn = n => 'Top ' + Math.round(n);
      } else if (raw.includes('Top 800')) {
        targetNum = 800;
        formatFn = n => 'Top ' + Math.round(n);
      } else if (raw.includes('300+')) {
        targetNum = 300;
        formatFn = n => Math.round(n) + '+';
      } else {
        const parsed = parseFloat(raw.replace(/[^0-9.]/g, ''));
        targetNum = isNaN(parsed) ? 100 : parsed;
        formatFn = n => Math.round(n);
      }

      let start = 0;
      const dur = 1400;
      const step = ts => {
        if (!start) start = ts;
        const progress = Math.min((ts - start) / dur, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatFn(eased * targetNum);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => observer.observe(el));
})();

/* ===================================================
   12. PRELOADER
   =================================================== */
(function initPreloader() {
  const loader  = document.getElementById('preloader');
  const bar     = document.getElementById('pre-bar');
  const label   = document.getElementById('pre-label');
  const percent = document.getElementById('pre-percent');
  if (!loader) return;

  const stages = [
    'Loading Healthcare AI & Full-Stack Builds...',
    'Packing PyTorch, Cloud & Cybersecurity Work...',
    'Fetching 12 Verified Certifications & Awards...',
    'Connecting Leadership & Community Roles...',
    "Welcome to Vigneshwaran V's Digital Space",
  ];

  let progress = 0, stageIdx = -1;

  const tick = setInterval(() => {
    progress += Math.random() * 16 + 7;
    if (progress > 100) progress = 100;
    if (bar) bar.style.width = progress + '%';
    if (percent) percent.textContent = Math.round(progress) + '%';

    const newIdx = Math.min(Math.floor(progress / (100 / stages.length)), stages.length - 1);
    if (newIdx !== stageIdx) {
      stageIdx = newIdx;
      if (label) label.textContent = stages[stageIdx];
    }

    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => loader.classList.add('loaded'), 420);
    }
  }, 75);
})();

/* ===================================================
   13. CUSTOM CURSOR
   =================================================== */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  let mx = -200, my = -200;
  let rx = -200, ry = -200;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animateRing() {
    rx += (mx - rx) * 0.14;
    ry += (my - ry) * 0.14;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  })();

  const hoverEls = document.querySelectorAll(
    'a, button, .skill-pill-card, .project-card, .cert-card, .contact-card, ' +
    '.lead-card, .about-card, .exp-card, .skill-tab, .filter-btn, .social-link, .plink, .portrait-glass-card'
  );
  hoverEls.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hovered'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hovered'));
  });

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-clicking'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-clicking'));
})();

/* ===================================================
   14. SCROLL PROGRESS BAR
   =================================================== */
(function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total    = document.documentElement.scrollHeight - window.innerHeight;
    const pct      = total > 0 ? (scrolled / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
})();

/* ===================================================
   15. CARD SPOTLIGHT EFFECT
   =================================================== */
(function initSpotlight() {
  const cards = document.querySelectorAll(
    '.project-card, .about-card, .cert-card, .lead-card, .exp-card, .skill-pill-card'
  );

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width)  * 100;
      const y = ((e.clientY - r.top)  / r.height) * 100;
      card.style.setProperty('--spot-x', x + '%');
      card.style.setProperty('--spot-y', y + '%');
    });
  });
})();

/* ===================================================
   16. BACK-TO-TOP — CIRCULAR PROGRESS RING
   =================================================== */
(function initProgressRing() {
  const ring = document.getElementById('btt-fill');
  if (!ring) return;

  const CIRCUMFERENCE = 2 * Math.PI * 18;
  ring.style.strokeDasharray  = CIRCUMFERENCE;
  ring.style.strokeDashoffset = CIRCUMFERENCE;

  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const pct   = total > 0 ? window.scrollY / total : 0;
    ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct);
  }, { passive: true });
})();

/* ===================================================
   17. TOAST SYSTEM + COPY EMAIL
   =================================================== */
(function initToastAndCopyEmail() {
  function showToast(msg, type = 'success') {
    const toast   = document.getElementById('toast');
    const label   = document.getElementById('toast-msg');
    if (!toast) return;

    const icon = toast.querySelector('i');
    if (type === 'success') {
      icon.className  = 'fas fa-check-circle';
      toast.style.borderColor = 'rgba(16,185,129,.4)';
      toast.style.color       = 'var(--clr-green)';
    } else if (type === 'info') {
      icon.className  = 'fas fa-info-circle';
      toast.style.borderColor = 'rgba(108,99,255,.4)';
      toast.style.color       = 'var(--clr-primary-l)';
    }

    if (label) label.textContent = msg;
    toast.classList.add('show');

    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }
  window.showToast = showToast;

  document.querySelectorAll('a[href^="mailto:"]').forEach(el => {
    el.addEventListener('click', () => {
      const email = el.href.replace('mailto:', '');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email)
          .then(() => showToast('📋 Email copied: ' + email))
          .catch(() => {});
      }
    });
  });
})();

/* ===================================================
   18. INTERACTIVE ORANGE & BLUE DUAL-RING RADAR CURSOR
   =================================================== */
(function initInteractiveCursor() {
  const dot    = document.getElementById('cursor-dot');
  const ring   = document.getElementById('cursor-ring');
  const ripple = document.getElementById('cursor-ripple');
  if (!dot || !ring) return;

  if (window.matchMedia('(pointer: coarse)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX  = mouseX;
  let ringY  = mouseY;

  // Real-time tracking for dot
  window.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  }, { passive: true });

  // Fluid smooth-lerp physics for outer radar ring
  function renderRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(renderRing);
  }
  requestAnimationFrame(renderRing);

  // Interactive targets
  const interactiveSelector = `
    a, button, input, textarea, select,
    .btn, .social-link, .nav-link, .nav-resume-btn, .nav-logo,
    .project-card, .exp-card, .ach-card, .lead-card, .cert-card,
    .skill-pill, .stat-item, .portrait-glass-card, .tab-btn, .plink,
    .scroll-indicator, .btt-btn
  `;

  function setupHoverListeners() {
    document.querySelectorAll(interactiveSelector).forEach(el => {
      el.removeEventListener('mouseenter', onHoverEnter);
      el.removeEventListener('mouseleave', onHoverLeave);
      el.addEventListener('mouseenter', onHoverEnter);
      el.addEventListener('mouseleave', onHoverLeave);
    });
  }

  function onHoverEnter() {
    document.body.classList.add('cursor-hovered');
  }
  function onHoverLeave() {
    document.body.classList.remove('cursor-hovered');
  }

  setupHoverListeners();
  window.addEventListener('load', setupHoverListeners);

  // Shockwave ripple burst on click
  window.addEventListener('mousedown', e => {
    document.body.classList.add('cursor-clicking');
    if (ripple) {
      ripple.style.left = e.clientX + 'px';
      ripple.style.top  = e.clientY + 'px';
      ripple.classList.remove('ripple-active');
      void ripple.offsetWidth; // Force reflow
      ripple.classList.add('ripple-active');
    }
  });

  window.addEventListener('mouseup', () => {
    document.body.classList.remove('cursor-clicking');
  });

  // Fade out cursor when mouse leaves the document window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    ring.style.opacity = '1';
  });
})();

/* ===================================================
   17. CERTIFICATIONS FILTER & PDF VIEWER MODAL
   =================================================== */
(function initCertifications() {
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards  = document.querySelectorAll('#certs-grid .cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      certCards.forEach(card => {
        const cats = (card.dataset.cat || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        if (show) {
          card.style.display = '';
          requestAnimationFrame(() => {
            card.style.opacity = '1';
            card.style.transform = '';
          });
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const modal       = document.getElementById('cert-modal');
  const backdrop    = document.getElementById('cert-modal-backdrop');
  const closeBtn    = document.getElementById('cert-modal-close');
  const titleEl     = document.getElementById('cert-modal-title');
  const issuerEl    = document.getElementById('cert-modal-issuer');
  const metaEl      = document.getElementById('cert-modal-meta');
  const frameEl     = document.getElementById('cert-modal-frame');
  const imageEl     = document.getElementById('cert-modal-image');
  const openLink    = document.getElementById('cert-modal-open');
  const downloadBtn = document.getElementById('cert-modal-download');

  if (!modal || !frameEl) return;

  function openCertModal(card) {
    const src = card.dataset.certSrc;
    if (!src) return;

    const isImage = /\.(png|jpe?g|webp|gif)(\?.*)?$/i.test(src);

    titleEl.textContent  = card.dataset.certTitle || 'Certificate Preview';
    issuerEl.textContent = card.dataset.certIssuer || '';
    metaEl.textContent   = card.dataset.certMeta || '';
    openLink.href        = src;
    downloadBtn.href     = src;

    if (isImage && imageEl) {
      frameEl.hidden = true;
      frameEl.src    = 'about:blank';
      imageEl.src    = src;
      imageEl.alt    = card.dataset.certTitle || 'Certificate preview';
      imageEl.hidden = false;
    } else {
      if (imageEl) {
        imageEl.hidden = true;
        imageEl.src    = '';
      }
      frameEl.hidden = false;
      frameEl.src    = src + '#view=FitH';
    }

    modal.hidden = false;
    document.body.classList.add('cert-modal-open');
    closeBtn.focus();
  }

  function closeCertModal() {
    modal.hidden = true;
    document.body.classList.remove('cert-modal-open');
    frameEl.src = 'about:blank';
    if (imageEl) {
      imageEl.hidden = true;
      imageEl.src    = '';
    }
  }

  certCards.forEach(card => {
    if (!card.dataset.certSrc) return;
    card.addEventListener('click', () => openCertModal(card));
  });

  closeBtn.addEventListener('click', closeCertModal);
  backdrop.addEventListener('click', closeCertModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) closeCertModal();
  });
})();

