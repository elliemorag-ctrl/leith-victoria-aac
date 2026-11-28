/* Leith Victoria AAC — Main JS */

(function () {
  'use strict';

  /* ── Mobile nav toggle ──────────────────────────────────── */
  const toggle = document.querySelector('.nav__toggle');
  const menu   = document.querySelector('.nav__menu');

  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('is-open');
      document.body.classList.toggle('nav-open');
    });

    /* Close nav when a link is clicked (single-page feel on mobile) */
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('nav-open');
      });
    });

    /* Close nav on Escape key */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('nav-open');
        toggle.focus();
      }
    });

    /* Close nav if viewport widens past mobile breakpoint */
    const mq = window.matchMedia('(min-width: 861px)');
    mq.addEventListener('change', function (e) {
      if (e.matches) {
        toggle.setAttribute('aria-expanded', 'false');
        menu.classList.remove('is-open');
        document.body.classList.remove('nav-open');
      }
    });
  }

  /* ── Dropdown nav ───────────────────────────────────────── */
  document.querySelectorAll('.nav__dropdown-toggle').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      const expanded = this.getAttribute('aria-expanded') === 'true';
      /* Close all other dropdowns first */
      document.querySelectorAll('.nav__dropdown-toggle[aria-expanded="true"]').forEach(function (other) {
        if (other !== btn) other.setAttribute('aria-expanded', 'false');
      });
      this.setAttribute('aria-expanded', String(!expanded));
    });
  });

  /* Close dropdown on outside click */
  document.addEventListener('click', function () {
    document.querySelectorAll('.nav__dropdown-toggle[aria-expanded="true"]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  /* Close dropdown on Escape */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.nav__dropdown-toggle[aria-expanded="true"]').forEach(function (btn) {
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      });
    }
  });

  /* ── Mark active nav link based on current URL ──────────── */
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.nav__menu a, .footer__col a').forEach(function (link) {
    const linkPath = link.getAttribute('href');
    if (linkPath && (linkPath === currentPath || linkPath === './' + currentPath)) {
      link.setAttribute('aria-current', 'page');
    }
  });

  /* Mark About dropdown as active when on a sub-page */
  document.querySelectorAll('.nav__dropdown-menu a[aria-current="page"]').forEach(function (link) {
    link.closest('.nav__dropdown').classList.add('nav__dropdown--active');
  });

  /* ── Text slide animation ───────────────────────────────── */
  function wrapSlideText(el) {
    var text = el.textContent.trim();
    if (!text) return;
    el.innerHTML = '<span class="btn__text">'
      + '<span class="btn__text-visible">' + text + '</span>'
      + '<span class="btn__text-clone" aria-hidden="true">' + text + '</span>'
      + '</span>';
  }

  /* Buttons and card CTAs */
  document.querySelectorAll('.btn--primary, .btn--outline, .training-card__cta').forEach(wrapSlideText);

  /* Nav links */
  document.querySelectorAll('.nav__menu a').forEach(wrapSlideText);

  /* Dropdown toggles — preserve the chevron SVG after wrapping */
  document.querySelectorAll('.nav__dropdown-toggle').forEach(function (btn) {
    var svg = btn.querySelector('svg');
    var text = '';
    btn.childNodes.forEach(function (node) {
      if (node.nodeType === 3) text += node.textContent;
    });
    text = text.trim();
    if (!text) return;
    btn.innerHTML = '<span class="btn__text">'
      + '<span class="btn__text-visible">' + text + '</span>'
      + '<span class="btn__text-clone" aria-hidden="true">' + text + '</span>'
      + '</span>';
    if (svg) btn.appendChild(svg);
  });

  /* ── Banner spotlight: distorted colour reveal on hover ─── */
  var banner = document.getElementById('full-banner');
  if (banner) {
    var colourLayer = banner.querySelector('.full-banner__colour');
    var RADIUS     = 600;
    var currentR   = 0;
    var lastX      = 0;
    var lastY      = 0;
    var animFrame  = null;
    var animating  = false;

    function setMask(r, x, y) {
      var grad = 'radial-gradient(circle ' + r + 'px at ' + x + 'px ' + y + 'px, black 20%, transparent 100%)';
      colourLayer.style.webkitMaskImage = grad;
      colourLayer.style.maskImage       = grad;
    }

    function animateTo(targetR, duration) {
      cancelAnimationFrame(animFrame);
      var startR   = currentR;
      var startTs  = null;
      animating = true;
      function step(ts) {
        if (!startTs) startTs = ts;
        var t = Math.min((ts - startTs) / duration, 1);
        /* ease-in-out cubic */
        var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        currentR = startR + (targetR - startR) * e;
        setMask(currentR, lastX, lastY);
        if (t < 1) {
          animFrame = requestAnimationFrame(step);
        } else {
          animating = false;
        }
      }
      animFrame = requestAnimationFrame(step);
    }

    banner.addEventListener('mouseenter', function (e) {
      var rect = banner.getBoundingClientRect();
      lastX = e.clientX - rect.left;
      lastY = e.clientY - rect.top;
      animateTo(RADIUS, 400);
    });

    banner.addEventListener('mousemove', function (e) {
      var rect = banner.getBoundingClientRect();
      lastX = e.clientX - rect.left;
      lastY = e.clientY - rect.top;
      if (!animating) {
        currentR = RADIUS;
        setMask(RADIUS, lastX, lastY);
      }
    });

    banner.addEventListener('mouseleave', function () {
      animateTo(0, 600);
    });
  }

  /* ── Parallax on scroll ──────────────────────────────────── */
  var PARALLAX_FACTOR = 0.2;

  /* Hero parallax */
  var heroBg = document.querySelector('.hero__bg');
  if (heroBg) {
    function updateHeroParallax() {
      var offset = window.scrollY * PARALLAX_FACTOR;
      heroBg.style.transform = 'translateY(' + offset + 'px)';
    }
    window.addEventListener('scroll', updateHeroParallax, { passive: true });
    updateHeroParallax();
  }

  /* Full-banner parallax */
  var parallaxBanner = document.getElementById('full-banner');
  if (parallaxBanner) {
    var parallaxLayers = parallaxBanner.querySelectorAll('.full-banner__bw, .full-banner__colour');

    function updateBannerParallax() {
      var rect = parallaxBanner.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      var offset   = (progress - 0.5) * rect.height * PARALLAX_FACTOR;
      parallaxLayers.forEach(function (layer) {
        layer.style.transform = 'translateY(' + offset + 'px)';
      });
    }

    window.addEventListener('scroll', updateBannerParallax, { passive: true });
    updateBannerParallax();
  }

  /* ── Sticky header shadow on scroll ─────────────────────── */
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10
        ? '0 2px 20px rgba(0,0,0,0.6)'
        : 'none';
    }, { passive: true });
  }

  /* ── Badge coin tilt on hover ───────────────────────────────── */
  (function () {
    var badge = document.querySelector('.hero__badge');
    if (!badge) return;
    var coin  = badge.querySelector('.hero__coin');
    var glare = badge.querySelector('.hero__coin-glare');
    if (!coin) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var MAX    = 18;
    var raf    = null;
    var active = false;
    var tRX = 0, tRY = 0;
    var cRX = 0, cRY = 0;

    function lerp(a, b, t) { return a + (b - a) * t; }

    function frame() {
      cRX = lerp(cRX, tRX, 0.14);
      cRY = lerp(cRY, tRY, 0.14);
      coin.style.transform = 'rotateX(' + cRX.toFixed(2) + 'deg) rotateY(' + cRY.toFixed(2) + 'deg)';
      if (glare) {
        var gx = 50 - (cRY / MAX) * 22;
        var gy = 50 + (cRX / MAX) * 22;
        glare.style.background = 'radial-gradient(circle at ' + gx.toFixed(1) + '% ' + gy.toFixed(1) + '%, rgba(255,255,255,0.30) 0%, transparent 52%)';
      }
      if (active || Math.abs(cRX) > 0.05 || Math.abs(cRY) > 0.05) {
        raf = requestAnimationFrame(frame);
      } else {
        cRX = 0; cRY = 0;
        coin.style.transform = '';
        if (glare) glare.style.background = '';
        raf = null;
      }
    }

    badge.addEventListener('mousemove', function (e) {
      var r  = badge.getBoundingClientRect();
      var dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
      var dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
      tRX = -dy * MAX;
      tRY =  dx * MAX;
      active = true;
      if (!raf) raf = requestAnimationFrame(frame);
    });

    badge.addEventListener('mouseleave', function () {
      tRX = 0; tRY = 0;
      active = false;
      if (!raf) raf = requestAnimationFrame(frame);
    });
  }());

  /* ── All pages: pill nav on scroll, logo fades in place ───── */
  if (header) {
    var navLogo = header.querySelector('.nav__logo');
    var FADE_RANGE = 120; /* px over which logo fades out */

    function updateNav() {
      var y = window.scrollY;

      /* Toggle pill state immediately on any scroll */
      header.classList.toggle('is-scrolled', y > 0);

      /* Fade logo smoothly over first FADE_RANGE px */
      if (navLogo) {
        navLogo.style.opacity = Math.max(0, 1 - y / FADE_RANGE);
      }
    }

    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav(); /* run once on load */
  }

})();

/* ── Text line reveal ───────────────────────────────────────── */
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var STAGGER_MS = 110;

  /* Split on <br> tags (headings with explicit breaks) */
  function splitOnBr(el) {
    var parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = '';
    return parts.map(function (html) {
      var wrap  = document.createElement('div');
      wrap.className = 'anim-line-wrap';
      var inner = document.createElement('div');
      inner.className = 'anim-line';
      inner.innerHTML = html.trim();
      wrap.appendChild(inner);
      el.appendChild(wrap);
      return inner;
    });
  }

  /* Split by detected rendered lines (word-position grouping) */
  function splitByLayout(el) {
    var text  = el.textContent.trim();
    var words = text.split(/\s+/);

    el.innerHTML = words.map(function (w) {
      return '<span style="display:inline-block">' + w + '</span>';
    }).join(' ');

    var spans    = Array.from(el.querySelectorAll('span'));
    var groups   = [];
    var curGroup = null;
    var curY     = null;

    spans.forEach(function (s) {
      var y = Math.round(s.getBoundingClientRect().top);
      if (curY === null || Math.abs(y - curY) > 4) {
        curGroup = [];
        groups.push(curGroup);
        curY = y;
      }
      curGroup.push(s.textContent);
    });

    el.innerHTML = '';
    return groups.map(function (lineWords) {
      var wrap  = document.createElement('div');
      wrap.className = 'anim-line-wrap';
      var inner = document.createElement('div');
      inner.className = 'anim-line';
      inner.textContent = lineWords.join(' ');
      wrap.appendChild(inner);
      el.appendChild(wrap);
      return inner;
    });
  }

  function splitElement(el) {
    return /<br\s*\/?>/i.test(el.innerHTML) ? splitOnBr(el) : splitByLayout(el);
  }

  function revealLines(lines, baseDelay) {
    lines.forEach(function (line, i) {
      setTimeout(function () {
        line.classList.add('is-visible');
      }, baseDelay + i * STAGGER_MS);
    });
  }

  /* ── Hero: fire on load ──────────────────────────────── */
  var heroTitle = document.querySelector('.hero__title');
  var heroBody  = document.querySelector('.hero__body');
  var heroBtns  = document.querySelector('.hero__actions');

  if (heroTitle) {
    var heroLines = splitOnBr(heroTitle);
    if (heroBody) heroLines = heroLines.concat(splitByLayout(heroBody));

    revealLines(heroLines, 150);

    if (heroBtns) {
      heroBtns.style.cssText += 'opacity:0;transform:translateY(14px);transition:opacity 0.7s ease,transform 0.7s ease;';
      setTimeout(function () {
        heroBtns.style.opacity   = '1';
        heroBtns.style.transform = 'translateY(0)';
      }, 150 + heroLines.length * STAGGER_MS + 80);
    }
  }

  /* ── Scroll-triggered: fire when element enters viewport ── */
  var SCROLL_SELECTORS = [
    '.section-intro h2',
    '.section-intro p',
    '.section-label',
    '.training-card__title',
    '.training-card__text',
    '.history-cta__heading',
    '.history-cta__body',
    '.footer__tagline',
    '.page-hero__title',
    '.page-hero__subtitle',
  ].join(', ');

  var lineMap  = new WeakMap();
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var lines = lineMap.get(entry.target);
      if (lines) revealLines(lines, 0);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll(SCROLL_SELECTORS).forEach(function (el) {
    /* Skip elements already handled (hero) or inside ticker */
    if (el.closest('.hero') || el.closest('.sponsor-strip')) return;
    var lines = splitElement(el);
    lineMap.set(el, lines);
    observer.observe(el);
  });

}());
