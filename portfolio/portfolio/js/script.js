/* ==========================================================================
   Basava — Portfolio interactions (vanilla JS, no dependencies)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Loading screen ---------- */
  window.addEventListener('load', () => {
    const loader = document.getElementById('loading-screen');
    setTimeout(() => loader.classList.add('hidden'), 600);
  });

  /* ---------- Custom cursor ---------- */
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (dot && ring && matchMedia('(hover: hover)').matches) {
    let rx = 0, ry = 0, mx = 0, my = 0;
    window.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a, button, .glass-card, input, textarea').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });
  }

  /* ---------- Particle background (ambient, lightweight) ---------- */
  const canvas = document.getElementById('particles');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let w, h, particles;
    const COUNT = 46;
    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    }
    function init() {
      particles = Array.from({ length: COUNT }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.4,
      }));
    }
    function tick() {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(tick);
    }
    resize(); init();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) tick();
    window.addEventListener('resize', () => { resize(); init(); });
  }

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById('scroll-progress');
  function updateProgress() {
    const h = document.documentElement;
    const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
    if (progress) progress.style.width = scrolled + '%';
  }

  /* ---------- Navbar scroll state + back-to-top ---------- */
  const navbar = document.querySelector('.navbar');
  const backToTop = document.getElementById('back-to-top');
  function onScroll() {
    updateProgress();
    if (window.scrollY > 40) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled');
    if (backToTop) {
      if (window.scrollY > 500) backToTop.classList.add('visible'); else backToTop.classList.remove('visible');
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();
  if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Mobile nav toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      navToggle.classList.remove('open'); navLinks.classList.remove('open');
    }));
  }

  /* ---------- Scroll-spy nav ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) => a.classList.remove('active'));
        const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach((s) => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------- Typing effect (hero role) ---------- */
  const typeTarget = document.getElementById('typing-text');
  if (typeTarget) {
    const words = JSON.parse(typeTarget.dataset.words || '[]');
    let wi = 0, ci = 0, deleting = false;
    function type() {
      const word = words[wi];
      if (!deleting) {
        ci++;
        typeTarget.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; setTimeout(type, 1400); return; }
      } else {
        ci--;
        typeTarget.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; }
      }
      setTimeout(type, deleting ? 40 : 75);
    }
    if (words.length) type();
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('.stat-num[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimals = el.dataset.count.includes('.') ? 1 : 0;
      let start = 0;
      const duration = 1400;
      const startTime = performance.now();
      function step(now) {
        const p = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = start + (target - start) * eased;
        el.childNodes[0].nodeValue = val.toFixed(decimals);
        if (p < 1) requestAnimationFrame(step); else el.childNodes[0].nodeValue = target.toFixed(decimals);
      }
      requestAnimationFrame(step);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach((c) => counterObserver.observe(c));

  /* ---------- Skill tabs + animated bars ---------- */
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillGroups = document.querySelectorAll('.skill-group');
  function fillBars(group) {
    group.querySelectorAll('.skill-bar-fill').forEach((bar) => {
      bar.style.width = bar.dataset.level + '%';
    });
  }
  skillTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      skillTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      skillGroups.forEach((g) => g.classList.remove('active'));
      const target = document.getElementById('skill-' + tab.dataset.group);
      if (target) { target.classList.add('active'); fillBars(target); }
    });
  });
  const firstGroup = document.querySelector('.skill-group.active');
  const skillsSection = document.getElementById('skills');
  if (firstGroup && skillsSection) {
    const skillObs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fillBars(document.querySelector('.skill-group.active'));
          skillObs.disconnect();
        }
      });
    }, { threshold: 0.3 });
    skillObs.observe(skillsSection);
  }

  /* ---------- Project filter ---------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const tags = card.dataset.tags || '';
        const show = filter === 'all' || tags.includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ---------- Contact form: validation + fake submit ---------- */
  const form = document.getElementById('contact-form');
  if (form) {
    const status = document.getElementById('form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const name = form.querySelector('#f-name');
      const email = form.querySelector('#f-email');
      const message = form.querySelector('#f-message');
      const emailErr = form.querySelector('#f-email-error');
      const nameErr = form.querySelector('#f-name-error');
      const msgErr = form.querySelector('#f-message-error');

      nameErr.textContent = ''; emailErr.textContent = ''; msgErr.textContent = '';

      if (!name.value.trim()) { nameErr.textContent = 'Please enter your name.'; valid = false; }
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email.value.trim())) { emailErr.textContent = 'Enter a valid email address.'; valid = false; }
      if (!message.value.trim() || message.value.trim().length < 10) { msgErr.textContent = 'Message should be at least 10 characters.'; valid = false; }

      if (!valid) { status.textContent = 'Please fix the errors above.'; status.className = 'form-status err'; return; }

      status.textContent = 'Sending…'; status.className = 'form-status';
      setTimeout(() => {
        status.textContent = 'Message sent — thank you! I will reply soon.';
        status.className = 'form-status ok';
        showToast('Message sent successfully');
        form.reset();
      }, 900);
    });
  }

  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.querySelector('span').textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3200);
  }

  /* ---------- Smooth anchor navigation offset for fixed navbar ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navHeight = document.querySelector('.navbar').offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight + 1;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ---------- Current year in footer ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
