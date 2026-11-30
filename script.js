/* =========================================================
   AURA LABS | script.js (performance-optimised)
   Vanilla JavaScript, no libraries.
   ========================================================= */

(function () {
  'use strict';

  // ====== SETTINGS ======
  // Paste your Formspree endpoint below (the part after formspree.io/f/).
  var FORM_ENDPOINT = 'https://formspree.io/f/xoedoley';
  var CONTACT_EMAIL = 'auralab.off@gmail.com';
  // ======================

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

  /* ---------- 2. Header state and scroll progress (one update per frame) ---------- */
  var header = $('#siteHeader');
  var progress = $('#scrollProgress');
  var scrollQueued = false;

  function onScroll() {
    scrollQueued = false;
    var y = window.pageYOffset || root.scrollTop;
    var max = root.scrollHeight - window.innerHeight;
    if (progress) {
      progress.style.setProperty('--progress', max > 0 ? Math.min(1, y / max).toFixed(4) : '0');
    }
    if (header) { header.classList.toggle('is-scrolled', y > 24); }
  }

  window.addEventListener('scroll', function () {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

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

  // Stagger siblings with a small delay. The delay is cleared after the entrance,
  // so hover effects respond immediately.
  var countByParent = new Map();
  revealEls.forEach(function (el) {
    var parent = el.parentElement;
    var n = countByParent.get(parent) || 0;
    if (!reduceMotion) { el.style.transitionDelay = Math.min(n, 3) * 90 + 'ms'; }
    countByParent.set(parent, n + 1);
  });

  function showReveal(el) {
    el.classList.add('is-visible');
    el.addEventListener('transitionend', function clear(e) {
      if (e.propertyName === 'transform') {
        el.style.transitionDelay = '';
        el.removeEventListener('transitionend', clear);
      }
    });
  }

  if (reduceMotion || !hasIO) {
    revealEls.forEach(showReveal);
  } else {
    var revealObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          showReveal(en.target);
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* ---------- 7. Animated statistics (facts about this website only) ---------- */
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

  /* ---------- 9. 3D tilt and spotlight on glass cards (mouse only, batched per frame) ---------- */
  if (finePointer && !reduceMotion) {
    $$('.glass:not(.contact-form)').forEach(function (card) {
      var frame = 0;
      var nx = 0.5;
      var ny = 0.5;

      function paint() {
        frame = 0;
        card.style.setProperty('--mx', (nx * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (ny * 100).toFixed(1) + '%');
        card.style.transform =
          'perspective(900px) rotateX(' + ((0.5 - ny) * 7).toFixed(2) + 'deg) ' +
          'rotateY(' + ((nx - 0.5) * 7).toFixed(2) + 'deg) translateY(-4px)';
      }

      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        nx = (e.clientX - r.left) / r.width;
        ny = (e.clientY - r.top) / r.height;
        if (!frame) { frame = window.requestAnimationFrame(paint); }
      });

      card.addEventListener('pointerleave', function () {
        if (frame) { window.cancelAnimationFrame(frame); frame = 0; }
        card.style.transform = '';
      });
    });
  }

  /* ---------- 10. Hero orb parallax (mouse only, batched per frame) ---------- */
  var hero = $('.hero');
  var orbScene = $('.orb-scene');
  if (hero && orbScene && finePointer && !reduceMotion) {
    var heroFrame = 0;
    var hx = 0;
    var hy = 0;

    function paintOrb() {
      heroFrame = 0;
      orbScene.style.transform =
        'translate3d(' + (hx * 24).toFixed(1) + 'px,' + (hy * 24).toFixed(1) + 'px,0)';
    }

    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      hx = (e.clientX - r.left) / r.width - 0.5;
      hy = (e.clientY - r.top) / r.height - 0.5;
      if (!heroFrame) { heroFrame = window.requestAnimationFrame(paintOrb); }
    });

    hero.addEventListener('pointerleave', function () {
      orbScene.style.transform = '';
    });
  }

  /* ---------- 11. Pause hero animations when not visible ---------- */
  var heroEl = $('.hero');
  if (hasIO && heroEl) {
    var heroObserver = new IntersectionObserver(function (entries) {
      heroEl.classList.toggle('is-offscreen', !entries[0].isIntersecting);
    });
    heroObserver.observe(heroEl);
  }

  doc.addEventListener('visibilitychange', function () {
    doc.body.classList.toggle('is-hidden', doc.hidden);
  });

  /* ---------- 12. Contact form ----------
     Checks run in the visitor's browser to catch mistakes.
     Submissions are sent to Formspree, which stores them in your dashboard
     and emails you. No secret keys are used on this page. */
  var form = $('#contactForm');
  if (form) {
    var f = form.elements;
    var fields = {
      name: f.namedItem('name'),
      email: f.namedItem('email'),
      company: f.namedItem('company'),
      message: f.namedItem('message')
    };
    var honeypot = f.namedItem('website');
    var statusEl = $('#formStatus');
    var submitBtn = $('#submitBtn');
    var countEl = $('#message-count');

    var MAX = { name: 100, email: 150, company: 120, message: 2000 };
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var COOLDOWN_MS = 8000;
    var TIMEOUT_MS = 15000;

    var attempted = false;
    var sending = false;
    var lastSent = 0;
    var configured = FORM_ENDPOINT.indexOf('YOUR_FORM_ID') === -1;

    // Removes control characters. Optionally flattens to a single line.
    function clean(value, oneLine) {
      var v = String(value || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
      if (oneLine) { v = v.replace(/[\r\n\t]+/g, ' ').replace(/\s{2,}/g, ' '); }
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
      var msg = rules[key](values()[key]);
      fields[key].setAttribute('aria-invalid', msg ? 'true' : 'false');
      var errEl = $('#' + key + '-error');
      if (errEl) { errEl.textContent = msg; }
      return !msg;
    }

    function clearErrors() {
      ['name', 'email', 'message'].forEach(function (key) {
        fields[key].setAttribute('aria-invalid', 'false');
        var errEl = $('#' + key + '-error');
        if (errEl) { errEl.textContent = ''; }
      });
    }

    function setStatus(msg, type) {
      if (!statusEl) { return; }
      statusEl.textContent = msg;
      statusEl.className = 'form-status' + (type ? ' is-' + type : '');
    }

    function setBusy(on) {
      sending = on;
      if (submitBtn) {
        submitBtn.disabled = on;
        submitBtn.textContent = on ? 'Sending…' : 'Send enquiry';
      }
    }

    function updateCount() {
      if (countEl) { countEl.textContent = fields.message.value.length + ' / ' + MAX.message; }
    }

    // After a failed attempt, re-check fields as the visitor edits them.
    ['name', 'email', 'message'].forEach(function (key) {
      fields[key].addEventListener('blur', function () { if (attempted) { validateField(key); } });
      fields[key].addEventListener('input', function () { if (attempted) { validateField(key); } });
    });
    fields.message.addEventListener('input', updateCount);
    updateCount();

    // Used only until Formspree is configured: opens the visitor's email app.
    function openMailFallback(v) {
      var body =
        'Name: ' + v.name + '\n' +
        'Email: ' + v.email + '\n' +
        'Company: ' + (v.company || 'Not provided') + '\n\n' +
        'Project requirements:\n' + v.message;
      setStatus('Opening your email app…', '');
      window.location.href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent('Project enquiry from ' + v.name) +
        '&body=' + encodeURIComponent(body);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) { return; }
      attempted = true;

      // Honeypot: real visitors never see this field. If it is filled, pretend success.
      if (honeypot && honeypot.value) {
        setStatus('Thank you. Your enquiry has been received.', 'success');
        form.reset();
        updateCount();
        return;
      }

      if (Date.now() - lastSent < COOLDOWN_MS) {
        setStatus('Your enquiry was just sent. Please wait a moment before sending another.', 'error');
        return;
      }

      var okName = validateField('name');
      var okEmail = validateField('email');
      var okMessage = validateField('message');

      if (!(okName && okEmail && okMessage)) {
        setStatus('Please correct the highlighted fields.', 'error');
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) { firstInvalid.focus(); }
        return;
      }

      var v = values();

      if (!configured) {
        openMailFallback(v);
        return;
      }

      setBusy(true);
      setStatus('Sending your enquiry…', '');

      var data = new FormData();
      data.append('name', v.name);
      data.append('email', v.email);
      data.append('company', v.company);
      data.append('message', v.message);
      data.append('_replyto', v.email);
      data.append('_subject', 'New AURA LABS enquiry from ' + v.name);

      var controller = ('AbortController' in window) ? new AbortController() : null;
      var timer = controller
        ? setTimeout(function () { controller.abort(); }, TIMEOUT_MS)
        : null;

      fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' },
        referrerPolicy: 'strict-origin-when-cross-origin',
        signal: controller ? controller.signal : undefined
      })
        .then(function (res) {
          if (!res.ok) { throw new Error('Request failed: ' + res.status); }
          return res;
        })
        .then(function () {
          lastSent = Date.now();
          form.reset();
          clearErrors();
          updateCount();
          setStatus('Thank you. Your enquiry has been sent. We will reply to ' + v.email + ' shortly.', 'success');
        })
        .catch(function () {
          setStatus('We could not send your enquiry. Please try again, or email ' + CONTACT_EMAIL + ' directly.', 'error');
        })
        .then(function () {
          if (timer) { clearTimeout(timer); }
          setBusy(false);
        });
    });
  }
})();
