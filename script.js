/* =========================================================
   AURA LABS | script.js
   Vanilla JavaScript, no libraries.
   Covers: navigation, smooth scrolling, scroll reveal,
   counters, service cards, 3D hover effects and the
   contact form (validation, sanitising, honeypot, rate limit).
   ========================================================= */

(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }

  /* ---------- 1. Footer year ---------- */
  var yearEl = $('#year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }

  /* ---------- 2. Header state and scroll progress ---------- */
  var header = $('#siteHeader');
  var progress = $('#scrollProgress');
  var ticking = false;

  function updateOnScroll() {
    var y = window.pageYOffset || root.scrollTop;
    var max = root.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
    if (progress) { progress.style.setProperty('--progress', p.toFixed(4)); }
    if (header) { header.classList.toggle('is-scrolled', y > 24); }
    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateOnScroll);
    }
  }, { passive: true });
  updateOnScroll();

  /* ---------- 3. Mobile menu ---------- */
  var menuBtn = $('#menuToggle');
  var nav = $('#mainNav');

  function setMenu(open) {
    if (!menuBtn || !nav) { return; }
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    doc.body.classList.toggle('menu-open', open);
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) { setMenu(false); }
    });
  }

  /* ---------- 4. Smooth scrolling for in-page links ---------- */
  $$('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href').slice(1);
      var target = id ? doc.getElementById(id) : null;
      if (!target) { return; }

      e.preventDefault();
      setMenu(false);
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      if (!target.hasAttribute('tabindex')) { target.setAttribute('tabindex', '-1'); }
      target.focus({ preventScroll: true });
      if (history.replaceState) { history.replaceState(null, '', '#' + id); }
    });
  });

  /* ---------- 5. Active link highlight ---------- */
  var navLinks = $$('.nav-link');
  if (hasIO && navLinks.length) {
    var linkById = {};
    navLinks.forEach(function (l) { linkById[l.getAttribute('href').slice(1)] = l; });

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { return; }
        navLinks.forEach(function (l) { l.classList.remove('is-active'); });
        var link = linkById[en.target.id];
        if (link) { link.classList.add('is-active'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    Object.keys(linkById).forEach(function (id) {
      var s = doc.getElementById(id);
      if (s) { spy.observe(s); }
    });
  }

  /* ---------- 6. Scroll reveal with staggered 3D entrance ---------- */
  var revealEls = $$('.reveal');

  function reveal(el) {
    el.classList.add('is-visible');
    // Clear the stagger delay after the entrance so hover feels immediate.
    setTimeout(function () { el.style.transitionDelay = ''; }, 1600);
  }

  if (reduceMotion || !hasIO) {
    revealEls.forEach(reveal);
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          reveal(en.target);
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) {
      var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
        return c.classList.contains('reveal');
      });
      var index = siblings.indexOf(el);
      el.style.transitionDelay = (Math.max(0, index) % 4) * 90 + 'ms';
      revealObserver.observe(el);
    });
  }

  /* ---------- 7. Animated statistics (facts about this site only) ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var suffix = el.getAttribute('data-suffix') || '';

    if (reduceMotion) {
      el.textContent = target + suffix;
      return;
    }

    var start = null;
    var duration = 1400;

    function step(ts) {
      if (start === null) { start = ts; }
      var t = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (t < 1) { window.requestAnimationFrame(step); }
    }
    window.requestAnimationFrame(step);
  }

  var counters = $$('[data-count]');
  if (hasIO) {
    var countObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          countUp(en.target);
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countObserver.observe(el); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------- 8. Service cards (expand and collapse) ---------- */
  $$('.service-card').forEach(function (card) {
    var btn = $('.service-toggle', card);
    var detail = $('.service-detail', card);

    // The toggle button is the keyboard control, so remove the card from tab order.
    card.removeAttribute('tabindex');

    function setOpen(open) {
      card.classList.toggle('is-open', open);
      if (detail) { detail.hidden = !open; }
      if (btn) {
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Show less' : 'Learn more';
      }
    }

    setOpen(false);

    if (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!card.classList.contains('is-open'));
      });
    }

    card.addEventListener('click', function (e) {
      if (e.target.closest('a, button')) { return; }
      setOpen(!card.classList.contains('is-open'));
    });
  });

  /* ---------- 9. 3D tilt and spotlight on glass cards (mouse only) ---------- */
  if (finePointer && !reduceMotion) {
    $$('.glass:not(.contact-form)').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width;
        var y = (e.clientY - r.top) / r.height;

        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
        card.style.transform =
          'perspective(900px) rotateX(' + ((0.5 - y) * 7).toFixed(2) + 'deg) ' +
          'rotateY(' + ((x - 0.5) * 7).toFixed(2) + 'deg) translateY(-4px)';
      });

      card.addEventListener('pointerleave', function () {
        card.style.transform = '';
      });
    });
  }

  /* ---------- 10. Hero orb parallax (mouse only) ---------- */
  var hero = $('.hero');
  var orbScene = $('.orb-scene');
  if (hero && orbScene && finePointer && !reduceMotion) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      orbScene.style.transform =
        'translate3d(' + (x * 24).toFixed(1) + 'px,' + (y * 24).toFixed(1) + 'px,0)';
    });
    hero.addEventListener('pointerleave', function () {
      orbScene.style.transform = '';
    });
  }

  /* ---------- 11. Contact form ----------
     Client-side checks improve the experience only.
     Nothing is sent to a server: the form opens the visitor's
     email app with the enquiry prefilled. */
  var form = $('#contactForm');
  if (form) {
    var fields = {
      name: form.elements.namedItem('name'),
      email: form.elements.namedItem('email'),
      company: form.elements.namedItem('company'),
      message: form.elements.namedItem('message'),
      website: form.elements.namedItem('website')
    };
    var statusEl = $('#formStatus');
    var submitBtn = $('#submitBtn');
    var countEl = $('#message-count');

    var MAX = { name: 100, email: 150, company: 120, message: 2000 };
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var RATE_LIMIT_MS = 3000;
    var attempted = false;
    var lastSubmit = 0;

    // Removes control characters, trims, and optionally flattens to one line.
    function clean(value, singleLine) {
      var v = String(value || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
      if (singleLine) { v = v.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' '); }
      return v.trim();
    }

    function values() {
      return {
        name: clean(fields.name.value, true),
        email: clean(fields.email.value, true),
        company: clean(fields.company.value, true),
        message: clean(fields.message.value, false)
      };
    }

    var rules = {
      name: function (v) {
        if (!v) { return 'Please enter your name.'; }
        if (v.length < 2) { return 'Name must be at least 2 characters.'; }
        if (v.length > MAX.name) { return 'Name is too long.'; }
        if (!/\p{L}/u.test(v)) { return 'Please include letters in your name.'; }
        return '';
      },
      email: function (v) {
        if (!v) { return 'Please enter your email address.'; }
        if (v.length > MAX.email || !EMAIL_RE.test(v)) {
          return 'Enter a valid email address, such as name@company.com.';
        }
        return '';
      },
      message: function (v) {
        if (!v) { return 'Tell us a little about your project.'; }
        if (v.length < 20) { return 'Please add more detail (at least 20 characters).'; }
        if (v.length > MAX.message) { return 'Please keep your message under 2000 characters.'; }
        return '';
      }
    };

    function validateField(key) {
      var input = fields[key];
      var errEl = $('#' + key + '-error');
      var msg = rules[key](values()[key]);
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (errEl) { errEl.textContent = msg; }
      return !msg;
    }

    // After a failed attempt, re-check each field as the visitor edits it.
    ['name', 'email', 'message'].forEach(function (key) {
      fields[key].addEventListener('blur', function () { if (attempted) { validateField(key); } });
      fields[key].addEventListener('input', function () { if (attempted) { validateField(key); } });
    });

    // Character counter for the message field.
    function updateCount() {
      if (countEl) { countEl.textContent = fields.message.value.length + ' / ' + MAX.message; }
    }
    fields.message.addEventListener('input', updateCount);
    updateCount();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      attempted = true;

      // Honeypot: real visitors never see or fill this field.
      if (fields.website && fields.website.value) {
        if (statusEl) { statusEl.textContent = 'Thank you. Your enquiry has been prepared.'; }
        return;
      }

      var now = Date.now();
      if (now - lastSubmit < RATE_LIMIT_MS) {
        if (statusEl) { statusEl.textContent = 'Please wait a moment before submitting again.'; }
        return;
      }

      var validName = validateField('name');
      var validEmail = validateField('email');
      var validMessage = validateField('message');

      if (!(validName && validEmail && validMessage)) {
        if (statusEl) { statusEl.textContent = 'Please correct the highlighted fields.'; }
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) { firstInvalid.focus(); }
        return;
      }

      var v = values();
      var subject = 'Project enquiry from ' + v.name;
      var body =
        'Name: ' + v.name + '\n' +
        'Email: ' + v.email + '\n' +
        'Company: ' + (v.company || 'Not provided') + '\n\n' +
        'Project requirements:\n' + v.message + '\n\n' +
        '---\nSent from the aura-labs.in contact form';

      var href = 'mailto:auralab.off@gmail.com' +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      lastSubmit = now;
      if (submitBtn) { submitBtn.disabled = true; }
      if (statusEl) {
        statusEl.textContent = 'Opening your email app. If nothing opens, write to auralab.off@gmail.com directly.';
      }

      window.location.href = href;

      setTimeout(function () {
        if (submitBtn) { submitBtn.disabled = false; }
      }, RATE_LIMIT_MS);
    });

    // Re-enable the button when the visitor returns from the email app.
    window.addEventListener('pageshow', function () {
      if (submitBtn) { submitBtn.disabled = false; }
    });
  }
})();