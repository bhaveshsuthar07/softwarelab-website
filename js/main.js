/* SoftwareLab – small, dependency-free interactions */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Header shadow after scrolling
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  function closeMenu() { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Open menu'); }
  btn.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Reveal on scroll
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Count-up numbers (₹ amounts in Indian format)
  function inr(n) { return n.toLocaleString('en-IN'); }
  var counters = document.querySelectorAll('.count');
  function run(el) {
    var to = parseInt(el.getAttribute('data-to'), 10), rupee = el.textContent.trim().charAt(0) === '₹';
    if (reduce || !to) return;
    var start = null, dur = 1200;
    function step(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
      el.textContent = (rupee ? '₹' : '') + inr(v);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { run(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { co.observe(c); });
  }

  // Highlight the menu item of the section on screen
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) so.observe(s); });
  }

  // CSM "notify me": opens the visitor's email app with a ready message (no server needed)
  var form = document.getElementById('notify-form');
  var input = document.getElementById('notify-email');
  var msg = document.getElementById('notify-msg');
  var CONTACT = 'bhsuthar1998@gmail.com';
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
      msg.textContent = 'Please enter a valid email address.';
      msg.className = 'notify-msg bad';
      input.focus();
      return;
    }
    var body = 'Please tell me when CSM – Cricket Score Manager is ready.\n\nMy email: ' + v;
    window.location.href = 'mailto:' + CONTACT + '?subject=' + encodeURIComponent('Notify me: Cricket Score Manager') + '&body=' + encodeURIComponent(body);
    msg.textContent = 'Thanks! Your email app opened with the message – just press Send.';
    msg.className = 'notify-msg ok';
    form.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
