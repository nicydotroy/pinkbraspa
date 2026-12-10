(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });
    document.querySelectorAll('.has-sub > a').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (window.innerWidth <= 960) {
          var li = a.parentElement;
          if (!li.classList.contains('open')) { e.preventDefault(); li.classList.add('open'); }
        }
      });
    });
  }

  // Hero slider
  var slides = document.querySelectorAll('.hero__slide');
  if (slides.length > 1) {
    var i = 0, timer;
    var show = function (n) {
      slides[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active');
    };
    var start = function () { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 5000); };
    var prev = document.querySelector('.hero__arrow--prev');
    var next = document.querySelector('.hero__arrow--next');
    if (prev) prev.addEventListener('click', function () { show(i - 1); start(); });
    if (next) next.addEventListener('click', function () { show(i + 1); start(); });
    start();
  }

  // Count-up stats
  var counters = document.querySelectorAll('[data-count]');
  var run = function (el) {
    var target = +el.dataset.count, suffix = el.dataset.suffix || '', t0 = null;
    var step = function (ts) {
      t0 = t0 || ts;
      var p = Math.min((ts - t0) / 1600, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { io.observe(c); });
  } else {
    counters.forEach(run);
  }

  // Booking date: no past dates
  var date = document.querySelector('input[name="date"]');
  if (date) date.min = new Date().toISOString().split('T')[0];
})();
