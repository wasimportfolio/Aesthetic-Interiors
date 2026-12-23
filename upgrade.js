(function () {
  // only one FAQ answer open at a time
  var faqs = document.querySelectorAll('#faq details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js';
  s.onload = function () {
    var lenis = new Lenis({ lerp: 0.09 });
    document.querySelectorAll('dialog').forEach(function (d) { d.setAttribute('data-lenis-prevent', ''); });
    (function raf(t) { lenis.raf(t); requestAnimationFrame(raf); })(0);

    // smooth glide for menu and button links
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      var el = document.querySelector(a.getAttribute('href'));
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    });
  };
  document.body.appendChild(s);
})();
