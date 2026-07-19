/* ============================================
   NAVARRO FAMILY ROOFING — SCRIPT
   Lenis + GSAP ScrollTrigger
   ============================================ */

(function () {
  'use strict';

  // ---- LENIS SMOOTH SCROLL ----
  var lenis = new Lenis({
    duration: 1.2,
    easing: function (t) {
      return Math.min(1, 1.001 - Math.pow(2, -10 * t));
    },
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    touchMultiplier: 2,
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (time) {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // ---- SCROLL REVEAL ANIMATIONS ----
  gsap.registerPlugin(ScrollTrigger);

  var reveals = document.querySelectorAll('[data-reveal]');
  reveals.forEach(function (el, i) {
    gsap.set(el, { opacity: 0, y: 14 });

    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: function () {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          delay: (i % 4) * 0.06,
        });
      },
    });
  });

  // ---- HEADER SCROLL BEHAVIOR ----
  var header = document.getElementById('siteHeader');
  var lastScroll = 0;

  ScrollTrigger.create({
    start: 'top -80',
    onUpdate: function (self) {
      var currentScroll = self.scroll();
      if (currentScroll > lastScroll && currentScroll > 200) {
        header.style.transform = 'translateY(-100%)';
      } else {
        header.style.transform = 'translateY(0)';
      }
      lastScroll = currentScroll;
    },
  });

  // ---- SERVICES EXPAND/COLLAPSE ----
  var toggle = document.getElementById('servicesToggle');
  var full = document.getElementById('servicesFull');
  var isOpen = false;

  if (toggle && full) {
    toggle.addEventListener('click', function () {
      isOpen = !isOpen;
      if (isOpen) {
        full.classList.add('open');
        toggle.innerHTML = 'Hide additional services <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg>';
        // Animate new items in
        var items = full.querySelectorAll('.service-item');
        items.forEach(function (item, idx) {
          gsap.fromTo(
            item,
            { opacity: 0, y: 8 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: 'power2.out',
              delay: idx * 0.03,
            }
          );
        });
      } else {
        full.classList.remove('open');
        toggle.innerHTML = 'View all 25 services <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg>';
      }
    });
  }

  // ---- CONTACT FORM ----
  var form = document.getElementById('contactForm');
  var formMsg = document.getElementById('formMsg');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Collect form data
      var formData = new FormData(form);
      var data = {};
      formData.forEach(function (value, key) {
        data[key] = value;
      });

      // Simulate submission
      var btn = form.querySelector('button[type="submit"]');
      var originalText = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      setTimeout(function () {
        btn.textContent = originalText;
        btn.disabled = false;
        formMsg.classList.add('show');
        form.reset();

        setTimeout(function () {
          formMsg.classList.remove('show');
        }, 5000);
      }, 1200);
    });
  }

  // ---- YEAR IN FOOTER ----
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---- SMOOTH ANCHOR SCROLLING ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -80 });
      }
    });
  });

  // ---- MOBILE CTA VISIBILITY ----
  var mobileCta = document.getElementById('mobileCta');
  if (mobileCta) {
    ScrollTrigger.create({
      start: 'top -400',
      onUpdate: function (self) {
        if (self.scroll() > 400) {
          mobileCta.style.opacity = '1';
          mobileCta.style.pointerEvents = 'auto';
        } else {
          mobileCta.style.opacity = '0';
          mobileCta.style.pointerEvents = 'none';
        }
      },
    });
    // Start hidden
    mobileCta.style.opacity = '0';
    mobileCta.style.pointerEvents = 'none';
    mobileCta.style.transition = 'opacity 0.3s ease';
  }

  // ---- GALLERY HOVER — lightweight CSS-driven ----
  document.querySelectorAll('.gallery-item').forEach(function (item) {
    var img = item.querySelector('img');
    if (!img) return;

    item.addEventListener('mouseenter', function () {
      gsap.to(img, { scale: 1.04, duration: 0.6, ease: 'power2.out' });
    });

    item.addEventListener('mouseleave', function () {
      gsap.to(img, { scale: 1, duration: 0.6, ease: 'power2.out' });
    });
  });

})();
