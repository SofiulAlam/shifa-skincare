// SHIFA — interactions
(function () {
  'use strict';

  // Nav background on scroll
  var nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Scroll-reveal via IntersectionObserver
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }

  // Falling magnolia petals
  function makePetals(container, count) {
    var colors = ['#f3e3cf', '#e9cdae', '#d9a878', '#f6efe4', '#e7b488', '#caa074'];
    var frag = document.createDocumentFragment();
    for (var k = 0; k < count; k++) {
      var p = document.createElement('div');
      p.className = 'petal';
      var size = 14 + Math.random() * 26;
      p.style.width = size + 'px';
      p.style.height = (size * 1.42) + 'px';
      p.style.left = (Math.random() * 100) + '%';
      p.style.setProperty('--dur', (11 + Math.random() * 13) + 's');
      p.style.setProperty('--delay', (-Math.random() * 18) + 's');
      p.style.setProperty('--drift', (Math.random() * 240 - 120).toFixed(0) + 'px');
      p.style.setProperty('--op', (0.5 + Math.random() * 0.45).toFixed(2));
      p.style.setProperty('--sway', (3.5 + Math.random() * 4.5) + 's');
      var c = colors[Math.floor(Math.random() * colors.length)];
      p.innerHTML = '<i><svg viewBox="0 0 40 56" xmlns="http://www.w3.org/2000/svg"><path d="M20 1 C33 13 38 35 20 55 C2 35 7 13 20 1 Z" fill="' + c + '"/></svg></i>';
      frag.appendChild(p);
    }
    container.appendChild(frag);
  }
  if (!reduce) {
    document.querySelectorAll('.petals').forEach(function (el) {
      makePetals(el, el.dataset.count ? parseInt(el.dataset.count, 10) : 16);
    });
  }

  // Newsletter (demo only)
  var form = document.getElementById('subForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = form.querySelector('input');
      var btn = form.querySelector('button');
      btn.textContent = 'Welcome ✦';
      btn.style.pointerEvents = 'none';
      input.value = '';
      input.placeholder = 'You are on the list — check your inbox';
    });
  }

  // Consultation form (demo only)
  var consult = document.getElementById('consultForm');
  var success = document.getElementById('consultSuccess');
  if (consult && success) {
    consult.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!consult.checkValidity()) { consult.reportValidity(); return; }
      consult.style.display = 'none';
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
})();
