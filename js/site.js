(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* ---------- stat slider (home) ---------- */
  var statVal = document.getElementById('statVal');
  if (statVal) {
    var facts = [
      ['107+', 'Years since we opened our doors'],
      ['2', 'World champions'],
      ['3', 'Olympic medallists'],
      ['6', 'Commonwealth golds won']
    ];
    var i = 0,
      lab = document.getElementById('statLabel'),
      idx = document.getElementById('idxNow'),
      prog = document.getElementById('prog'),
      prev = document.getElementById('prev'),
      next = document.getElementById('next'),
      DUR = 5000, timer;
    function replay(el) { el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; }
    function render() {
      statVal.textContent = facts[i][0];
      lab.textContent = facts[i][1];
      idx.textContent = String(i + 1).padStart(2, '0');
      replay(statVal); replay(lab);
    }
    function startProg() {
      if (reduce || !prog) return;
      prog.style.transition = 'none'; prog.style.transform = 'scaleX(0)';
      requestAnimationFrame(function () {
        prog.style.transition = 'transform ' + DUR + 'ms linear';
        prog.style.transform = 'scaleX(1)';
      });
    }
    function cycle() { if (timer) clearInterval(timer); if (reduce) return; timer = setInterval(function () { i = (i + 1) % facts.length; render(); startProg(); }, DUR); }
    function go(d) { i = (i + d + facts.length) % facts.length; render(); startProg(); cycle(); }
    if (next) next.addEventListener('click', function () { go(1); });
    if (prev) prev.addEventListener('click', function () { go(-1); });
    render(); startProg(); cycle();
  }

  /* ---------- hero parallax ---------- */
  var band = document.querySelector('[data-parallax]');
  if (band && !reduce) {
    var bimg = band.querySelector('img'), ticking = false;
    function upd() {
      var r = band.getBoundingClientRect(), vh = window.innerHeight;
      var p = (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2);
      p = Math.max(-1, Math.min(1, p));
      bimg.style.transform = 'translateY(' + (p * r.height * 0.06).toFixed(1) + 'px) scale(1.12)';
      ticking = false;
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    upd();
  }

  /* ---------- scroll reveal ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      reveals.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }
  /* ---------- nav dropdown (hover via CSS; Escape closes on keyboard nav) ---------- */
  var ddMenus = document.querySelectorAll('.nav__dd-menu');
  if (ddMenus.length) {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        ddMenus.forEach(function (m) { m.closest('.nav__dd').querySelector('.nav__dd-btn').blur(); });
      }
    });
  }

  /* ---------- mobile nav toggle ---------- */
  var navToggle = document.querySelector('.nav__toggle');
  if (navToggle) {
    var mobileNav = document.querySelector('.nav');
    function closeMobileNav() {
      mobileNav.classList.remove('mob-open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    }
    navToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      var isOpen = navToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) { closeMobileNav(); } else {
        mobileNav.classList.add('mob-open');
        navToggle.setAttribute('aria-expanded', 'true');
        document.body.classList.add('nav-open');
      }
    });
    mobileNav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMobileNav); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMobileNav(); });
  }

  /* ---------- contact form → mailto ---------- */
  var contactForm = document.querySelector('.form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var g = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; };
      var fname = g('fname'), sname = g('sname'), email = g('email'),
          phone = g('phone'), ability = g('ability'), notes = g('notes');
      var body = [
        'First name: ' + (fname || '—'),
        'Surname:    ' + (sname || '—'),
        'Email:      ' + (email || '—'),
        'Phone:      ' + (phone || '—'),
        'Ability:    ' + (ability || '—'),
        'Notes:      ' + (notes || 'None')
      ].join('\n');
      var subject = 'Training enquiry — ' + fname + ' ' + sname;
      window.location.href = 'mailto:douglas.lvaac@hotmail.co.uk?subject='
        + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

})();
