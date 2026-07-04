/* =============================================================
   TechNova 2026 — Core Script
   Vanilla JS only. Every function checks for the elements it
   needs so this single file can be safely shared across pages.
   ============================================================= */

(function () {
  'use strict';

  /* -----------------------------------------------------------
     0. PAGE LOADER
     ----------------------------------------------------------- */
  function initLoader() {
    const loader = document.querySelector('.page-loader');
    if (!loader) return;
    window.addEventListener('load', () => {
      setTimeout(() => loader.classList.add('hidden'), 350);
    });
    // Safety net in case 'load' already fired
    setTimeout(() => loader.classList.add('hidden'), 2500);
  }

  /* -----------------------------------------------------------
     1. STICKY NAVBAR
     ----------------------------------------------------------- */
  function initStickyNav() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* -----------------------------------------------------------
     2. MOBILE MENU TOGGLE
     ----------------------------------------------------------- */
  function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const isOpen = links.classList.toggle('mobile-open');
      toggle.classList.toggle('open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    links.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        links.classList.remove('mobile-open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* -----------------------------------------------------------
     3. DARK / LIGHT MODE TOGGLE
     ----------------------------------------------------------- */
  function initThemeToggle() {
    const btn = document.querySelector('.theme-toggle');
    const root = document.documentElement;
    const stored = window.__technovaTheme || null;

    if (stored === 'light') {
      root.setAttribute('data-theme', 'light');
      if (btn) btn.textContent = '☀️';
    }

    if (!btn) return;
    btn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        btn.textContent = '🌙';
        window.__technovaTheme = 'dark';
      } else {
        root.setAttribute('data-theme', 'light');
        btn.textContent = '☀️';
        window.__technovaTheme = 'light';
      }
    });
  }

  /* -----------------------------------------------------------
     4. SCROLL TO TOP BUTTON
     ----------------------------------------------------------- */
  function initScrollTop() {
    const btn = document.querySelector('.scroll-top-btn');
    if (!btn) return;
    document.addEventListener('scroll', () => {
      btn.classList.toggle('show', window.scrollY > 500);
    }, { passive: true });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* -----------------------------------------------------------
     5. REVEAL ON SCROLL (IntersectionObserver)
     ----------------------------------------------------------- */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach((el) => observer.observe(el));
  }

  /* -----------------------------------------------------------
     6. TYPING ANIMATION (hero subtitle)
     ----------------------------------------------------------- */
  function initTypingAnimation() {
    const el = document.querySelector('.hero-typed');
    if (!el) return;
    const words = (el.dataset.words || '').split('|').filter(Boolean);
    if (!words.length) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const current = words[wordIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1600);
          return;
        }
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      setTimeout(tick, deleting ? 45 : 90);
    }
    tick();
  }

  /* -----------------------------------------------------------
     7. COUNTER ANIMATION (statistics band)
     ----------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
      const duration = 1600;
      const start = performance.now();

      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(frame);
        else el.textContent = target.toLocaleString();
      }
      requestAnimationFrame(frame);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animate);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach((el) => observer.observe(el));
  }

  /* -----------------------------------------------------------
     8. COUNTDOWN TIMER
     ----------------------------------------------------------- */
  function initCountdown() {
    const el = document.querySelector('.countdown');
    if (!el) return;
    const targetDate = new Date(el.dataset.target || '2026-11-20T09:00:00');

    const dayEl = el.querySelector('[data-unit="days"]');
    const hourEl = el.querySelector('[data-unit="hours"]');
    const minEl = el.querySelector('[data-unit="minutes"]');
    const secEl = el.querySelector('[data-unit="seconds"]');

    function pad(n) { return String(n).padStart(2, '0'); }

    function update() {
      const now = new Date();
      let diff = Math.max(0, targetDate - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      diff -= days * (1000 * 60 * 60 * 24);
      const hours = Math.floor(diff / (1000 * 60 * 60));
      diff -= hours * (1000 * 60 * 60);
      const minutes = Math.floor(diff / (1000 * 60));
      diff -= minutes * (1000 * 60);
      const seconds = Math.floor(diff / 1000);

      if (dayEl) dayEl.textContent = pad(days);
      if (hourEl) hourEl.textContent = pad(hours);
      if (minEl) minEl.textContent = pad(minutes);
      if (secEl) secEl.textContent = pad(seconds);
    }

    update();
    setInterval(update, 1000);
  }

  /* -----------------------------------------------------------
     9. TESTIMONIALS SLIDER
     ----------------------------------------------------------- */
  function initTestimonialSlider() {
    const slider = document.querySelector('.testimonial-slider');
    if (!slider) return;
    const track = slider.querySelector('.testimonial-track');
    const slides = slider.querySelectorAll('.testimonial-slide');
    const dotsWrap = slider.querySelector('.slider-dots');
    const prevBtn = slider.querySelector('.slider-arrow.prev');
    const nextBtn = slider.querySelector('.slider-arrow.next');
    let index = 0;
    let autoTimer;

    if (dotsWrap) {
      slides.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goTo(i));
        dotsWrap.appendChild(dot);
      });
    }

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      if (dotsWrap) {
        [...dotsWrap.children].forEach((d, di) => d.classList.toggle('active', di === index));
      }
    }

    function startAuto() {
      autoTimer = setInterval(() => goTo(index + 1), 5500);
    }

    if (prevBtn) prevBtn.addEventListener('click', () => { goTo(index - 1); clearInterval(autoTimer); startAuto(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { goTo(index + 1); clearInterval(autoTimer); startAuto(); });

    goTo(0);
    startAuto();
  }

  /* -----------------------------------------------------------
     10. FAQ ACCORDION
     ----------------------------------------------------------- */
  function initAccordion() {
    const items = document.querySelectorAll('.accordion-item');
    if (!items.length) return;

    items.forEach((item) => {
      const header = item.querySelector('.accordion-header');
      const body = item.querySelector('.accordion-body');
      if (!header || !body) return;

      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        items.forEach((i) => {
          i.classList.remove('open');
          i.querySelector('.accordion-body').style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add('open');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    });
  }

  /* -----------------------------------------------------------
     11. EVENTS FILTER (events.html)
     ----------------------------------------------------------- */
  function initEventFilter() {
    const bar = document.querySelector('[data-filter-group="events"]');
    const cards = document.querySelectorAll('[data-event-category]');
    if (!bar || !cards.length) return;

    bar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.filter;

      cards.forEach((card) => {
        const match = category === 'all' || card.dataset.eventCategory === category;
        card.style.display = match ? '' : 'none';
      });
    });
  }

  /* -----------------------------------------------------------
     12. GALLERY FILTER + LIGHTBOX
     ----------------------------------------------------------- */
  function initGallery() {
    const bar = document.querySelector('[data-filter-group="gallery"]');
    const items = document.querySelectorAll('.gallery-item');
    if (!items.length) return;

    if (bar) {
      bar.addEventListener('click', (e) => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        bar.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.dataset.filter;
        items.forEach((item) => {
          const match = category === 'all' || item.dataset.category === category;
          item.style.display = match ? '' : 'none';
        });
      });
    }

    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) return;
    const lightboxImg = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-nav.prev');
    const nextBtn = lightbox.querySelector('.lightbox-nav.next');
    const visibleItems = () => [...items];
    let current = 0;

    function openAt(i) {
      const all = visibleItems();
      current = (i + all.length) % all.length;
      const img = all[current].querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (caption) caption.textContent = img.alt;
      lightbox.classList.add('open');
    }

    items.forEach((item, i) => {
      item.addEventListener('click', () => openAt(i));
    });

    if (closeBtn) closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
    if (prevBtn) prevBtn.addEventListener('click', () => openAt(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => openAt(current + 1));

    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape') lightbox.classList.remove('open');
      if (e.key === 'ArrowLeft') openAt(current - 1);
      if (e.key === 'ArrowRight') openAt(current + 1);
    });
  }

  /* -----------------------------------------------------------
     13. SCHEDULE DAY FILTER
     ----------------------------------------------------------- */
  function initScheduleFilter() {
    const tabs = document.querySelector('.day-tabs');
    const items = document.querySelectorAll('[data-day]');
    if (!tabs || !items.length) return;

    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      tabs.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const day = btn.dataset.day;
      items.forEach((item) => {
        item.style.display = (day === 'all' || item.dataset.day === day) ? '' : 'none';
      });
    });
  }

  /* -----------------------------------------------------------
     14. RIPPLE BUTTON EFFECT
     ----------------------------------------------------------- */
  function initRipple() {
    document.querySelectorAll('.btn').forEach((btn) => {
      btn.addEventListener('click', function (e) {
        const rect = btn.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        ripple.className = 'ripple';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 650);
      });
    });
  }

  /* -----------------------------------------------------------
     15. PARTICLES BACKGROUND (hero canvas)
     ----------------------------------------------------------- */
  function initParticles() {
    const canvas = document.getElementById('particles');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let width, height;

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
      const count = Math.floor((width * height) / 22000);
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.8 + 0.6,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.5 + 0.2
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(125, 211, 252, ${p.alpha})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => { resize(); createParticles(); });
    resize();
    createParticles();
    draw();
  }

  /* -----------------------------------------------------------
     16. PARALLAX HERO
     ----------------------------------------------------------- */
  function initParallax() {
    const bg = document.querySelector('.hero-bg-image');
    if (!bg) return;
    document.addEventListener('scroll', () => {
      const offset = window.scrollY * 0.25;
      bg.style.transform = `translateY(${offset}px)`;
    }, { passive: true });
  }

  /* -----------------------------------------------------------
     17. NEWSLETTER FORM (footer)
     ----------------------------------------------------------- */
  function initNewsletter() {
    const form = document.querySelector('.newsletter-form');
    if (!form) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!input || !input.value.trim()) return;
      const btn = form.querySelector('button');
      const original = btn.textContent;
      btn.textContent = 'Subscribed ✓';
      input.value = '';
      setTimeout(() => { btn.textContent = original; }, 2200);
    });
  }

  /* -----------------------------------------------------------
     18. ACTIVE NAV LINK BASED ON CURRENT PAGE
     ----------------------------------------------------------- */
  function markActiveNav() {
    const current = (window.location.pathname.split('/').pop() || 'index.html');
    document.querySelectorAll('.nav-links a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href === current || (current === '' && href === 'index.html')) {
        a.classList.add('active');
      }
    });
  }

  /* -----------------------------------------------------------
     INIT — run everything once DOM is ready
     ----------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initStickyNav();
    initMobileMenu();
    initThemeToggle();
    initScrollTop();
    initReveal();
    initTypingAnimation();
    initCounters();
    initCountdown();
    initTestimonialSlider();
    initAccordion();
    initEventFilter();
    initGallery();
    initScheduleFilter();
    initRipple();
    initParticles();
    initParallax();
    initNewsletter();
    markActiveNav();
  });
})();
