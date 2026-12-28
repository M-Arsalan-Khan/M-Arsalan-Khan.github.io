// Muhammad Arsalan Khan — V4 bold behaviour (dependency-free)
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  /* Live Pakistan time (Asia/Karachi) */
  var timeFmt = null;
  try { timeFmt = new Intl.DateTimeFormat('en-PK', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Karachi' }); } catch (e) { /* fall through */ }
  function tickClock() {
    if (!timeFmt) return;
    var t = timeFmt.format(new Date());
    var a = document.getElementById('pkTime'); if (a) a.textContent = t + ' PKT';
    var b = document.getElementById('pkTime2'); if (b) b.textContent = t + ' PKT';
  }
  tickClock(); setInterval(tickClock, 20000);

  /* Scroll progress */
  var bar = document.getElementById('progressBar');
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
      ticking = false;
    });
  }, { passive: true });

  /* Custom cursor follower (fine pointers, motion-safe) */
  var cursor = document.getElementById('cursor');
  if (cursor && finePointer && !reduced) {
    var cx = -100, cy = -100, tx = -100, ty = -100;
    document.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
    (function loop() {
      cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18;
      cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px';
      requestAnimationFrame(loop);
    })();
    document.querySelectorAll('a,button,.pill,.exp-head').forEach(function (el) {
      el.addEventListener('mouseenter', function () { cursor.classList.add('grow'); });
      el.addEventListener('mouseleave', function () { cursor.classList.remove('grow'); });
    });
  }

  /* Reveal on scroll */
  var revealEls = document.querySelectorAll('.reveal');
  if (reduced || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  /* Manifesto word-by-word lighting on scroll */
  var manifesto = document.getElementById('manifestoText');
  if (manifesto) {
    var highlight = { 'accurate': 1, 'precision': 1, 'Python': 1, 'safer,': 1, 'faster': 1, 'human.': 1 };
    var words = manifesto.textContent.trim().split(/\s+/);
    manifesto.innerHTML = words.map(function (w) {
      var clean = w.replace(/[^A-Za-z]/g, '');
      return '<span class="w' + (highlight[clean] ? ' hl' : '') + '">' + w + '</span>';
    }).join(' ');
    var wordEls = manifesto.querySelectorAll('.w');
    if (reduced || !('IntersectionObserver' in window)) {
      wordEls.forEach(function (el) { el.classList.add('lit'); });
    } else {
      var wio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            wordEls.forEach(function (el, i) {
              setTimeout(function () { el.classList.add('lit'); }, i * 55);
            });
            wio.disconnect();
          }
        });
      }, { threshold: 0.35 });
      wio.observe(manifesto);
    }
  }

  /* Experience accordion */
  document.querySelectorAll('.exp-row').forEach(function (row) {
    var head = row.querySelector('.exp-head');
    var body = row.querySelector('.exp-body');
    var plus = row.querySelector('.exp-plus');
    if (!head || !body) return;
    head.addEventListener('click', function () {
      var open = head.getAttribute('aria-expanded') === 'true';
      head.setAttribute('aria-expanded', open ? 'false' : 'true');
      body.hidden = open;
      if (plus) plus.textContent = open ? '+' : '−';
    });
  });

  /* Tilt on project terminal + info cards (gentle, fine pointers) + hero photo */
  if (!reduced && finePointer) {
    document.querySelectorAll('[data-tilt], [data-tilt-soft], .info-card').forEach(function (el) {
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var dx = (e.clientX - r.left) / r.width - 0.5;
        var dy = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(900px) rotateX(' + (-dy * 5) + 'deg) rotateY(' + (dx * 6) + 'deg)';
      });
      el.addEventListener('mouseleave', function () { el.style.transform = ''; });
    });

    /* Magnetic buttons */
    document.querySelectorAll('.magnetic').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        var dx = e.clientX - (r.left + r.width / 2);
        var dy = e.clientY - (r.top + r.height / 2);
        btn.style.transform = 'translate(' + dx * 0.22 + 'px,' + dy * 0.28 + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.style.transform = ''; });
    });
  }

  /* Interactive masking demo */
  var demoToggle = document.getElementById('demoToggle');
  var terminal = document.getElementById('demoTerminal');
  if (demoToggle && terminal) {
    demoToggle.addEventListener('click', function () {
      var revealed = terminal.classList.toggle('revealed');
      demoToggle.setAttribute('aria-expanded', revealed ? 'true' : 'false');
      demoToggle.textContent = revealed ? '🙈 Hide them again' : '👁 Reveal the fake values';
    });
  }
})();
