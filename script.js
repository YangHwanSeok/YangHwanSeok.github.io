/* Personal homepage — small enhancements.
   The page works fully without this file; it only adds:
   1. a light/dark toggle that remembers the choice
   2. highlighting of the current section in the top menu
   3. a fallback to initials when the profile photo is missing */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- 1. Theme toggle ---------- */
  var toggle = document.querySelector('.theme-toggle');
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function currentTheme() {
    var saved = root.getAttribute('data-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return media && media.matches ? 'dark' : 'light';
  }

  function syncToggle() {
    if (toggle) toggle.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
  }

  if (toggle) {
    toggle.hidden = false;
    syncToggle();

    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode: just don't remember */ }
      syncToggle();
    });

    if (media) {
      if (media.addEventListener) media.addEventListener('change', syncToggle);
      else if (media.addListener) media.addListener(syncToggle);
    }
  }

  /* ---------- 2. Current-section highlight ---------- */
  var nav = document.querySelector('.site-nav ul');
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = [];
  links.forEach(function (link) {
    var section = document.getElementById(link.getAttribute('href').slice(1));
    if (section) sections.push({ link: link, el: section });
  });

  var active = null;

  function setActive(item) {
    if (item === active) return;
    if (active) active.link.removeAttribute('aria-current');
    active = item;
    if (!item) return;
    item.link.setAttribute('aria-current', 'location');

    // On phones the menu scrolls sideways: keep the highlighted item in view
    if (nav && nav.scrollWidth > nav.clientWidth) {
      var l = item.link.offsetLeft;
      var r = l + item.link.offsetWidth;
      if (l < nav.scrollLeft || r > nav.scrollLeft + nav.clientWidth) {
        nav.scrollLeft = l - 16;
      }
    }
  }

  var header = document.querySelector('.site-header');
  var clickLock = false;   // true from a menu click until the visitor scrolls on their own

  // Current section = the last one whose top has scrolled up to just below the header.
  // Cheap (a handful of position reads), so it runs directly on every scroll event.
  function update() {
    if (clickLock) return;
    var line = (header ? header.getBoundingClientRect().bottom : 0) + 24;
    var current = sections[0] || null;   // top of the page: the first section
    sections.forEach(function (s) {
      if (s.el.getBoundingClientRect().top <= line) current = s;
    });
    // At the very bottom, the last (short) section can never reach the line
    var doc = document.documentElement;
    if (sections.length && window.pageYOffset > 0 &&
        window.innerHeight + window.pageYOffset >= doc.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    setActive(current);
  }

  // A clicked menu item stays highlighted even if the page cannot scroll far enough
  // to bring that section under the header (short sections near the bottom).
  // The lock ends as soon as the visitor scrolls by themselves.
  function releaseLock() { clickLock = false; }
  sections.forEach(function (s) {
    s.link.addEventListener('click', function () {
      setActive(s);
      clickLock = true;
    });
  });

  if (sections.length) {
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
      window.addEventListener(type, releaseLock, { passive: true });
    });
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Sideways menu on phones: hint that there is more ---------- */
  function updateNavFade() {
    if (!nav) return;
    var max = nav.scrollWidth - nav.clientWidth;
    nav.classList.toggle('fade-left', max > 1 && nav.scrollLeft > 1);
    nav.classList.toggle('fade-right', max > 1 && nav.scrollLeft < max - 1);
  }
  if (nav) {
    nav.addEventListener('scroll', updateNavFade, { passive: true });
    window.addEventListener('resize', updateNavFade);
    updateNavFade();
  }

  /* ---------- 3. Missing profile photo -> show initials ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('img[data-fallback]'), function (img) {
    function fail() { img.parentNode && img.parentNode.removeChild(img); }
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail);
  });
})();
