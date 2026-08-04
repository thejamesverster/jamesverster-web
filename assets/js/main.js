/* James Verster — site interactions
   Everything here is progressive enhancement: the page is fully readable
   with JavaScript disabled. */

(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;

  /* ── scroll: progress bar, sticky nav, grid parallax ─────────────── */

  var nav = document.getElementById('nav');
  var bar = document.querySelector('.nav__progress span');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || 0;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (y / max) * 100 : 0;

    if (bar) bar.style.width = pct.toFixed(2) + '%';
    if (nav) nav.classList.toggle('is-stuck', y > 12);
    if (!reduced) document.documentElement.style.setProperty('--scroll', (y / (window.innerHeight || 1)).toFixed(3));

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ── reveal on scroll ────────────────────────────────────────────── */

  var revealables = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window) || reduced) {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(revealables, function (el, i) {
      el.style.transitionDelay = (Math.min(i, 4) * 0.06) + 's';
      io.observe(el);
    });
  }

  /* ── active section in nav ───────────────────────────────────────── */

  var sections = document.querySelectorAll('section[id]');
  var navLinks = document.querySelectorAll('.nav__links a[href*="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        Array.prototype.forEach.call(navLinks, function (a) {
          a.classList.toggle('is-active', a.getAttribute('href').indexOf('#' + id) > -1);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Array.prototype.forEach.call(sections, function (s) { spy.observe(s); });
  }

  /* ── mobile menu ─────────────────────────────────────────────────── */

  var toggle = document.querySelector('.nav__toggle');
  var drawer = document.getElementById('nav-drawer');

  if (toggle && drawer && nav) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('is-open', !open);
      drawer.hidden = open;
    });

    drawer.addEventListener('click', function (e) {
      if (e.target.tagName !== 'A') return;
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
      drawer.hidden = true;
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) toggle.click();
    });
  }

  /* ── pointer: ambient glow, card spotlight, HUD readout ──────────── */

  if (fine && !reduced) {
    document.body.classList.add('hud-on');

    var hudX = document.querySelector('[data-hud="x"]');
    var hudY = document.querySelector('[data-hud="y"]');
    var root = document.documentElement;
    var pending = false;
    var lastX = 0, lastY = 0;

    document.addEventListener('pointermove', function (e) {
      lastX = e.clientX; lastY = e.clientY;
      if (pending) return;
      pending = true;

      window.requestAnimationFrame(function () {
        pending = false;

        root.style.setProperty('--mx', ((lastX / window.innerWidth) * 100).toFixed(2) + '%');
        root.style.setProperty('--my', ((lastY / window.innerHeight) * 100).toFixed(2) + '%');

        if (hudX) hudX.textContent = 'X ' + pad(lastX);
        if (hudY) hudY.textContent = 'Y ' + pad(lastY + window.scrollY);
      });
    }, { passive: true });

    function pad(n) {
      var s = (Math.round(n * 10) / 10).toFixed(1);
      while (s.length < 5) s = '0' + s;
      return s;
    }

    /* card spotlight follows the cursor inside each card */
    Array.prototype.forEach.call(document.querySelectorAll('.card'), function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--cx', (((e.clientX - r.left) / r.width) * 100).toFixed(1) + '%');
        card.style.setProperty('--cy', (((e.clientY - r.top) / r.height) * 100).toFixed(1) + '%');
      }, { passive: true });
    });
  }

  /* ── hero name: per-letter reveal ────────────────────────────────────
     Split into spans so each letter can rise into place. The name stays in
     the HTML for search engines and for anyone without JavaScript, and the
     spans are the same width as the plain text, so nothing reflows. */

  var letters = document.querySelector('[data-letters]');

  if (letters && !reduced) {
    var text = letters.textContent;
    var frag = document.createDocumentFragment();

    for (var n = 0; n < text.length; n++) {
      var span = document.createElement('span');
      span.className = 'ltr';
      span.textContent = text[n] === ' ' ? ' ' : text[n];
      span.style.animationDelay = (0.15 + n * 0.045).toFixed(3) + 's';
      frag.appendChild(span);
    }

    letters.textContent = '';
    letters.appendChild(frag);
    letters.classList.add('is-split');
  }

  /* ── print button (CV page) ──────────────────────────────────────── */

  var printBtn = document.querySelector('[data-print]');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

})();
