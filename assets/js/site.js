(function () {
  'use strict';

  var C = window.ASTARA || {};

  function digits(s) { return String(s || '').replace(/\D/g, ''); }

  function waNumber() {
    var d = digits(C.whatsapp);
    if (!d) return '';
    if (d.charAt(0) === '0') d = '62' + d.slice(1);
    else if (d.charAt(0) === '8') d = '62' + d;
    if (d.length < 10 || d.length > 15) {
      if (window.console) console.warn('Astara: nomor WhatsApp di config.js tidak valid.');
      return '';
    }
    return d;
  }

  var WA = waNumber();
  var EMAIL = String(C.email || '').trim();
  var IG = String(C.instagram || '').trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/\/$/, '');

  function waLink(text) {
    return 'https://wa.me/' + WA + (text ? '?text=' + encodeURIComponent(text) : '');
  }

  function setWaLink(a, text) {
    if (!WA) { a.setAttribute('href', '#kontak'); a.removeAttribute('target'); a.removeAttribute('rel'); return; }
    a.setAttribute('href', waLink(text));
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener noreferrer');
  }

  /* ---------- Kontak: satu sumber (assets/js/config.js) ---------- */
  document.querySelectorAll('[data-wa]').forEach(function (a) {
    setWaLink(a, a.getAttribute('data-wa'));
  });

  document.querySelectorAll('a[data-email]').forEach(function (a) {
    if (!EMAIL) { a.setAttribute('href', '#kontak'); return; }
    a.setAttribute('href', 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(a.getAttribute('data-email')));
  });

  var have = { whatsapp: !!WA, email: !!EMAIL, instagram: !!IG };
  document.querySelectorAll('[data-needs]').forEach(function (el) {
    el.classList.toggle('hidden', !have[el.getAttribute('data-needs')]);
  });

  function fillContact(kind, text, href) {
    document.querySelectorAll('[data-fill="' + kind + '"]').forEach(function (span) {
      var a = document.createElement('a');
      a.className = 'font-semibold text-[#F1F2E9] underline';
      a.textContent = text;
      a.href = href;
      if (kind !== 'email') { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      span.replaceWith(a);
    });
  }
  if (WA) fillContact('whatsapp', String(C.whatsapp).trim(), waLink(''));
  if (EMAIL) fillContact('email', EMAIL, 'mailto:' + EMAIL);
  if (IG) fillContact('instagram', '@' + IG, 'https://instagram.com/' + IG);

  if (IG) document.querySelectorAll('[data-fill-ig]').forEach(function (a) {
    a.href = 'https://instagram.com/' + IG; a.target = '_blank'; a.rel = 'noopener noreferrer';
  });

  if (C.showClients === false) {
    var klien = document.getElementById('klien');
    if (klien) klien.classList.add('hidden');
  }

  /* ---------- Menu HP ---------- */
  var drawer = document.getElementById('mobile-drawer');
  var backdrop = document.getElementById('mobile-drawer-backdrop');
  var menuBtn = document.getElementById('menu-open');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('-translate-x-full', !open);
    if (open) drawer.removeAttribute('inert'); else drawer.setAttribute('inert', '');
    if (backdrop) backdrop.classList.toggle('hidden', !open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) { var first = drawer.querySelector('a, button'); if (first) first.focus(); }
    else if (menuBtn && document.activeElement && drawer.contains(document.activeElement)) menuBtn.focus();
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setDrawer(true); });
  document.querySelectorAll('[data-drawer-close]').forEach(function (el) {
    el.addEventListener('click', function () { setDrawer(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && !drawer.classList.contains('-translate-x-full')) setDrawer(false);
  });

  /* ---------- Menu aktif saat scroll ---------- */
  var spyIds = ['beranda', 'produk', 'cara-pesan', 'kontak'];
  var navLinks = document.querySelectorAll('[data-nav]');
  function spy() {
    var current = 'beranda';
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) current = 'kontak';
    else spyIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) current = id;
    });
    navLinks.forEach(function (a) {
      if (a.getAttribute('data-nav') === current) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  var spyTick = false;
  window.addEventListener('scroll', function () {
    if (spyTick) return;
    spyTick = true;
    requestAnimationFrame(function () { spyTick = false; spy(); });
  }, { passive: true });
  spy();

  /* ---------- Slider hero ---------- */
  (function () {
    var slider = document.getElementById('hero-slider');
    if (!slider) return;
    var slides = slider.querySelectorAll('.hero-slide');
    var dots = document.querySelectorAll('#slider-dots .slider-dot');
    var prev = document.getElementById('slider-prev');
    var next = document.getElementById('slider-next');
    var idx = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) {
        var on = n === idx;
        s.classList.toggle('opacity-100', on);
        s.classList.toggle('opacity-0', !on);
        s.classList.toggle('pointer-events-none', !on);
        s.setAttribute('aria-hidden', on ? 'false' : 'true');
      });
      dots.forEach(function (d, n) {
        d.classList.toggle('bg-[#768948]', n === idx);
        d.classList.toggle('bg-[#D9DBD0]', n !== idx);
        if (n === idx) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function start() {
      if (reduce) return;
      stop();
      timer = setInterval(function () { show(idx + 1); }, 5000);
    }
    if (prev) prev.addEventListener('click', function () { show(idx - 1); start(); });
    if (next) next.addEventListener('click', function () { show(idx + 1); start(); });
    dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); start(); }); });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', start);
    show(0);
    start();
  })();

  /* ---------- Tab katalog ---------- */
  (function () {
    var tabs = document.querySelectorAll('.category-tab');
    var panels = document.querySelectorAll('.tab-panel');

    function activate(sel) {
      tabs.forEach(function (t) {
        var on = t === sel;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.setAttribute('tabindex', on ? '0' : '-1');
        ['text-[#374F82]', 'border-b-2', 'border-[#768948]', 'font-bold'].forEach(function (c) { t.classList.toggle(c, on); });
        t.classList.toggle('text-[#565B62]', !on);
        t.classList.toggle('font-medium', !on);
      });
      var target = sel.getAttribute('aria-controls');
      panels.forEach(function (p) { p.classList.toggle('hidden', p.id !== target); });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        var n = i;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        else return;
        e.preventDefault();
        tabs[n].focus();
        activate(tabs[n]);
      });
    });
  })();

   /* ---------- FAQ (buka-tutup halus) ---------- */
  document.querySelectorAll('#faq-accordion .faq-trigger').forEach(function (t) {
    var content = t.nextElementSibling;
    var icon = t.querySelector('.faq-icon');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.addEventListener('click', function () {
      var open = t.getAttribute('aria-expanded') === 'true';
      t.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (icon) icon.textContent = open ? '+' : '−';
      if (calm) { content.classList.toggle('hidden', open); return; }
      content.style.overflow = 'hidden';
      var tr = 'height .35s ease, opacity .3s ease, margin-top .35s ease';
      if (open) {
        content.style.height = content.scrollHeight + 'px';
        void content.offsetHeight;
        content.style.transition = tr;
        content.style.height = '0px';
        content.style.opacity = '0';
        content.style.marginTop = '0px';
        content.addEventListener('transitionend', function f(e) {
          if (e.propertyName !== 'height') return;
          content.removeEventListener('transitionend', f);
          content.classList.add('hidden');
          content.style.cssText = '';
        });
      } else {
        content.classList.remove('hidden');
        content.style.height = '0px';
        content.style.opacity = '0';
        content.style.marginTop = '0px';
        void content.offsetHeight;
        content.style.transition = tr;
        content.style.height = content.scrollHeight + 'px';
        content.style.opacity = '1';
        content.style.marginTop = '.75rem';
        content.addEventListener('transitionend', function f(e) {
          if (e.propertyName !== 'height') return;
          content.removeEventListener('transitionend', f);
          content.style.cssText = '';
        });
      }
    });
  });

  /* ---------- Pilih beberapa produk -> satu pesan WhatsApp ---------- */
  (function () {
    var boxes = Array.prototype.slice.call(document.querySelectorAll('.tab-panel input[type="checkbox"]'));
    var tray = document.getElementById('tray');
    if (!boxes.length || !tray) return;
    var count = document.getElementById('tray-count');
    var names = document.getElementById('tray-names');
    var send = document.getElementById('tray-send');
    var clear = document.getElementById('tray-clear');

    function nameOf(box) {
      var card = box.closest('.flex.flex-col');
      var h = card && card.querySelector('h3');
      return h ? h.textContent.trim() : '';
    }
    boxes.forEach(function (b) { b.setAttribute('aria-label', 'Pilih ' + nameOf(b)); });

    function update() {
      var picked = boxes.filter(function (b) { return b.checked; }).map(nameOf);
      tray.classList.toggle('hidden', picked.length === 0);
      document.body.classList.toggle('has-tray', picked.length > 0);
      if (!picked.length) return;
      count.textContent = picked.length + ' produk dipilih';
      names.textContent = picked.join(', ');
      var msg = 'Halo Astara, saya ingin minta penawaran untuk produk berikut:\n' +
        picked.map(function (n) { return '- ' + n; }).join('\n');
      setWaLink(send, msg);
    }
    boxes.forEach(function (b) { b.addEventListener('change', update); });
    clear.addEventListener('click', function () {
      boxes.forEach(function (b) { b.checked = false; });
      update();
    });
    update();
  })();
})();
/* Header transparan di atas hero, jadi bilah kaca setelah melewatinya */
(function () {
  var header = document.querySelector('header.fixed');
  var hero = document.getElementById('beranda');
  if (!header || !hero) return;
  function update() {
    var photo = hero.querySelector('.hero-img');
    var hasPhoto = photo && photo.complete && photo.naturalWidth > 0;
    var overHero = hero.getBoundingClientRect().bottom > header.offsetHeight;
    header.classList.toggle('hdr-clear', !!(hasPhoto && overHero));
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', update);
  var photo = hero.querySelector('.hero-img');
  if (photo) photo.addEventListener('load', update);
  update();
})();
/* ===== Logo klien berjalan (marquee) ===== */
(function () {
  if (!document.documentElement.classList.contains('js')) return;
  var track = document.querySelector('#klien .flex-wrap');
  if (!track || !track.children.length) return;

  var box = document.createElement('div');
  box.className = 'klien-marquee';
  track.parentNode.insertBefore(box, track);
  box.appendChild(track);
  track.classList.add('klien-track');

  function clones(list) {
    list.forEach(function (el) {
      var c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      var im = c.querySelector('img');
      if (im) im.alt = '';
      track.appendChild(c);
    });
  }

  var originals = [].slice.call(track.children);
  var setW = track.scrollWidth, guard = 0;
  while (setW < 1440 && guard++ < 6) { clones(originals); setW = track.scrollWidth; }
  clones([].slice.call(track.children));
  track.style.setProperty('--klien-dur', Math.round(setW / 50) + 's');
})();
/* ===== Animasi scroll Astara ===== */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.classList.contains('js')) return;

  var qa = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var targets = [];

  /* 1. Judul muncul kata per kata */
  qa('.hero-h1, #produk h2, #cara-pesan h2, #faq h2, #klien h2, #kontak h2').forEach(function (h) {
    var words = h.textContent.trim().split(/\s+/);
    h.setAttribute('aria-label', words.join(' '));
    h.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span');
      s.className = 'wd';
      s.setAttribute('aria-hidden', 'true');
      s.style.setProperty('--i', i);
      s.textContent = w;
      h.appendChild(s);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
    h.classList.add('rv-title');
    if (h.classList.contains('hero-h1')) h.style.setProperty('--base', '200ms');
    targets.push(h);
  });

  /* 2. Elemen naik dan memudar. Jeda tetap (data-d) atau berurutan otomatis */
  function add(sel, cls, delay) {
    qa(sel).forEach(function (el) {
      el.classList.add(cls || 'rv');
      if (delay) { el.setAttribute('data-d', delay); el.style.setProperty('--d', delay); }
      targets.push(el);
    });
  }
  add('.hero-p', 'rv', 650);
  add('.hero-cta', 'rv', 850);
  add('section h2 + p');
  add('.hero + section .grid > *');
  add('.tab-panel > *');
  add('#cara-pesan > .grid > *', 'rv-step');
  add('#faq-accordion .faq-item');
  add('#klien .klien-marquee');
  add('#kontak > div');
  add('.ft-brand');
  add('.ft-cols > *');
  add('.ft-bottom');
  add('.ft-line', 'rv-line');

  var io = new IntersectionObserver(function (entries) {
    var k = 0;
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      if (!el.hasAttribute('data-d') && !el.classList.contains('rv-title')) {
        el.style.setProperty('--d', Math.min(k, 5) * 110);
        k++;
      }
      el.classList.add('is-in');
      io.unobserve(el);
    });
  }, { threshold: 0.1, rootMargin: '0px' });

  targets.forEach(function (el) { io.observe(el); });
})();