/* ═══════════════════════════════════════════════════════════
   HOTEL GENOVIE — MAIN JAVASCRIPT
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Mobile Navigation ──────────────────────────────────── */
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const bars = toggle.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        bars[0].style.transform = 'translateY(6px) rotate(45deg)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'translateY(-6px) rotate(-45deg)';
      } else {
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      }
    });

    // Close on link click
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const bars = toggle.querySelectorAll('span');
        bars.forEach(b => { b.style.transform = ''; b.style.opacity = ''; });
      });
    });
  }

  /* ── Active Nav Link ────────────────────────────────────── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  /* ── Reservation Form ───────────────────────────────────── */
  const resForm = document.getElementById('reservation-form');
  const resSuccess = document.getElementById('form-success');

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = resForm.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.textContent = 'Transmitting…';
      btn.disabled = true;
      btn.style.opacity = '0.6';

      // Simulate transmission delay
      setTimeout(() => {
        resForm.style.opacity = '0';
        resForm.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          resForm.style.display = 'none';
          if (resSuccess) {
            resSuccess.style.display = 'block';
            resSuccess.style.opacity = '0';
            resSuccess.style.transition = 'opacity 0.5s ease';
            setTimeout(() => { resSuccess.style.opacity = '1'; }, 50);
          }
        }, 500);
      }, 2200);
    });
  }

  /* ── Contact Form ───────────────────────────────────────── */
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('contact-success');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const subjectField = contactForm.querySelector('select[name="subject"]');
      const btn = contactForm.querySelector('button[type="submit"]');
      btn.textContent = 'Transmitting…';
      btn.disabled = true;
      btn.style.opacity = '0.6';

      setTimeout(() => {
        contactForm.style.opacity = '0';
        contactForm.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
          contactForm.style.display = 'none';
          if (contactSuccess) {
            // Special message for "Former Stay"
            if (subjectField && subjectField.value === 'former-stay') {
              const body = contactSuccess.querySelector('.form-success-body');
              if (body) {
                body.textContent = 'Your message has been received. We note that you have indicated this pertains to a former stay. The relevant parties have been informed. If your inquiry concerns a guest who has not yet departed, please be aware that Management is already attending to the matter.';
              }
            }
            contactSuccess.style.display = 'block';
            contactSuccess.style.opacity = '0';
            contactSuccess.style.transition = 'opacity 0.5s ease';
            setTimeout(() => { contactSuccess.style.opacity = '1'; }, 50);
          }
        }, 500);
      }, 2000);
    });
  }

  /* ── Subtle Scroll Fade-Ins ─────────────────────────────── */
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.fade-in').forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
      observer.observe(el);
    });
  }

  /* ── Nav Scroll Behavior ────────────────────────────────── */
  const nav = document.querySelector('.site-nav');
  if (nav) {
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const current = window.scrollY;
      if (current > 80) {
        nav.style.background = 'rgba(14, 12, 9, 0.97)';
        nav.style.borderBottomColor = 'rgba(184, 149, 42, 0.35)';
      } else {
        nav.style.background = '';
        nav.style.borderBottomColor = '';
      }
      lastScroll = current;
    }, { passive: true });
  }

  /* ── Discreet clock on contact page ─────────────────────── */
  const clockEl = document.getElementById('hotel-clock');
  if (clockEl) {
    const updateClock = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, '0');
      const m = String(now.getMinutes()).padStart(2, '0');
      clockEl.textContent = `${h}:${m}`;
    };
    updateClock();
    setInterval(updateClock, 60000);
  }

});
