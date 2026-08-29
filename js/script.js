/* ============================================
   APEX TOOLING — INTERACTIVE SCRIPT
   Vanilla JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- STICKY HEADER ---------- */
  const header = document.querySelector('.header');
  if (header) {
    const handleScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  /* ---------- MOBILE MENU ---------- */
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- ACTIVE NAV LINK ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ---------- SCROLL REVEAL ---------- */
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ---------- COUNTER ANIMATION ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value + suffix;
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target + suffix;
      }
    }
    requestAnimationFrame(update);
  }

  /* ---------- SUBTLE PARALLAX ON HERO ---------- */
  const heroBg = document.querySelector('.hero-bg img, .page-banner-bg img');
  if (heroBg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      if (scrolled < window.innerHeight) {
        heroBg.style.transform = `translateY(${scrolled * 0.3}px) scale(${1 + scrolled * 0.0005})`;
      }
    }, { passive: true });
  }

  /* ---------- CONTACT FORM VALIDATION ---------- */
  const form = document.querySelector('#enquiry-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const fields = [
        { id: 'name', message: 'Please enter your name' },
        { id: 'email', message: 'Please enter a valid email', validate: isValidEmail },
        { id: 'phone', message: 'Please enter your phone number' },
        { id: 'requirement', message: 'Please select a requirement type' },
        { id: 'message', message: 'Please describe your requirement' }
      ];

      fields.forEach(f => {
        const input = form.querySelector('#' + f.id);
        if (!input) return;
        const group = input.closest('.form-group');
        const errorEl = group.querySelector('.form-error');
        const isEmpty = !input.value.trim();
        const isInvalid = f.validate ? !f.validate(input.value.trim()) : isEmpty;

        if (isInvalid) {
          group.classList.add('error');
          if (errorEl) errorEl.textContent = f.message;
          valid = false;
        } else {
          group.classList.remove('error');
        }
      });

      if (valid) {
        const successMsg = document.querySelector('.form-success');
        if (successMsg) {
          successMsg.classList.add('show');
          successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        form.reset();
        setTimeout(() => {
          const s = document.querySelector('.form-success');
          if (s) s.classList.remove('show');
        }, 8000);
      }
    });

    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('input', () => {
        input.closest('.form-group')?.classList.remove('error');
      });
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* ---------- SMOOTH SCROLL FOR ANCHOR LINKS ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target && this.getAttribute('href') !== '#') {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ---------- HERO DATA TICKER ---------- */
  const heroData = document.querySelector('.hero-data');
  if (heroData && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lines = [
      'TOL: <span>±0.005mm</span> | CYCLE: <span>12.4s</span>',
      'TOL: <span>±0.002mm</span> | CYCLE: <span>8.7s</span>',
      'TOL: <span>±0.010mm</span> | CYCLE: <span>15.2s</span>',
      'TOL: <span>±0.001mm</span> | CYCLE: <span>6.3s</span>'
    ];
    let idx = 0;
    setInterval(() => {
      idx = (idx + 1) % lines.length;
      heroData.innerHTML = lines[idx];
    }, 3000);
  }

});
