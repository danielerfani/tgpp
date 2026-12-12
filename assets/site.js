/* Header state and reveal-on-scroll. Everything works without this file. */
(function () {
  'use strict';
  var d = document.documentElement;
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var head = document.querySelector('.head');
  if (head) {
    var busy = false;
    var set = function () { head.classList.toggle('is-solid', window.scrollY > 24); busy = false; };
    window.addEventListener('scroll', function () { if (!busy) { busy = true; requestAnimationFrame(set); } }, { passive: true });
    set();
  }

  var els = document.querySelectorAll('[data-rv]');
  if (still || !('IntersectionObserver' in window)) {
    els.forEach(function (el) { el.classList.add('is-in'); });
    return;
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  els.forEach(function (el) { io.observe(el); });
  d.classList.add('js-ready');
})();
