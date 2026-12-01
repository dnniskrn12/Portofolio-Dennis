(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const root = document.documentElement;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const EMAIL = 'denniskurnia33@gmail.com';

  /* =========================================================
     Loader: tandai sudah dilihat, lalu buang dari DOM
     ========================================================= */
  try { sessionStorage.setItem('seen', '1'); } catch (e) { /* abaikan */ }
  const loader = $('#loader');
  if (loader) setTimeout(() => loader.remove(), 3400);

  /* =========================================================
     Tahun otomatis di footer
     ========================================================= */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* =========================================================
     Tema terang / gelap
     ========================================================= */
  const themeBtn = $('#theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#0d0f17' : '#f3f5f9');
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Beralih ke mode terang' : 'Beralih ke mode gelap');
      themeBtn.setAttribute('aria-pressed', String(theme === 'dark'));
    }
  }

  function storedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  applyTheme(root.getAttribute('data-theme') || 'light');

  // Ikuti pengaturan sistem selama pengunjung belum memilih sendiri
  darkQuery.addEventListener('change', (e) => {
    if (!storedTheme()) applyTheme(e.matches ? 'dark' : 'light');
  });

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('theme', next); } catch (e) { /* abaikan */ }

      // Efek lingkaran membesar dari tombol (jika browser mendukung)
      if (!document.startViewTransition || reduceMotion) {
        applyTheme(next);
        return;
      }
      const rect = themeBtn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

      const transition = document.startViewTransition(() => applyTheme(next));
      transition.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    });
  }

  /* =========================================================
     Navigasi: indikator geser + scroll spy
     ========================================================= */
  const dockLinks = $$('.dock-list a');
  const indicator = $('.dock-indicator');

  function moveIndicator() {
    if (!indicator) return;
    const active = $('.dock-list a.active');
    if (!active) { indicator.style.opacity = '0'; return; }
    indicator.style.opacity = '1';
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
  }

  function setActive(id) {
    let changed = false;
    dockLinks.forEach((a) => {
      const on = a.getAttribute('href') === '#' + id;
      if (on && !a.classList.contains('active')) changed = true;
      a.classList.toggle('active', on);
    });
    if (changed) moveIndicator();
  }

  moveIndicator();
  window.addEventListener('resize', moveIndicator);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  window.addEventListener('load', moveIndicator);

  const spySections = $$('main section[id]');
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    spySections.forEach((s) => spy.observe(s));
  }

  /* =========================================================
     Scroll: progress bar + tombol ke atas
     ========================================================= */
  const progressBar = $('.scroll-progress span');
  const toTop = $('#back-to-top');
  let ticking = false;

  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
    if (progressBar) progressBar.style.setProperty('--p', p.toFixed(4));
    if (toTop) toTop.classList.toggle('show', scrollY > 600);
    // Di dasar halaman, section terakhir tidak sempat menyentuh garis pengamatan
    if (max > 0 && scrollY >= max - 4) setActive('contact');
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* =========================================================
     Teks mengetik di hero
     ========================================================= */
  const typedEl = $('#typed');
  const roles = ['Full-stack Web Developer', 'UI/UX Designer', 'Flutter Developer', 'Computer Vision Enthusiast'];

  if (typedEl && !reduceMotion) {
    let wi = 0, ci = roles[0].length, deleting = true;
    const step = () => {
      const word = roles[wi];
      ci += deleting ? -1 : 1;
      typedEl.textContent = word.slice(0, ci);
      let delay = deleting ? 35 : 70;
      if (!deleting && ci === word.length) { deleting = true; delay = 1700; }
      else if (deleting && ci === 0) { deleting = false; wi = (wi + 1) % roles.length; delay = 350; }
      setTimeout(step, delay);
    };
    // Mulai setelah kata pertama sempat terbaca
    setTimeout(step, root.classList.contains('skip-loader') ? 2200 : 4800);
  }

  /* =========================================================
     Marquee: gandakan isi agar looping mulus
     ========================================================= */
  const marqueeTrack = $('.marquee-track');
  if (marqueeTrack) {
    const group = $('.marquee-group', marqueeTrack);
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    marqueeTrack.appendChild(clone);
  }

  /* =========================================================
     Angka & meter: animasi saat masuk layar
     ========================================================= */
  const counters = $$('[data-count]');
  const meters = $$('.meter');

  function countUp(el) {
    const end = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.decimals || '0', 10);
    const dur = 1300;
    const t0 = performance.now();
    const frame = (now) => {
      const p = Math.min((now - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (end * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  if ('IntersectionObserver' in window && !reduceMotion) {
    counters.forEach((el) => { el.textContent = (0).toFixed(parseInt(el.dataset.decimals || '0', 10)); });
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.hasAttribute('data-count')) countUp(el);
        if (el.classList.contains('meter')) el.classList.add('go');
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((el) => io.observe(el));
    meters.forEach((el) => io.observe(el));
  } else {
    meters.forEach((el) => el.classList.add('go'));
  }

  /* =========================================================
     Filter proyek
     ========================================================= */
  const filterBtns = $$('.filter-btn');
  const cards = $$('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      const f = btn.dataset.filter;
      cards.forEach((card) => {
        const show = f === 'all' || card.dataset.cat.split(' ').includes(f);
        card.hidden = !show;
        card.classList.remove('pop');
        if (show && !reduceMotion) {
          void card.offsetWidth; // restart animasi
          card.classList.add('pop');
        }
      });
    });
  });

/* =========================================================
     Sertifikat: carousel yang bisa digeser
     ========================================================= */
  const cert = $('.cert');
  if (cert) {
    const track = $('.cert-track', cert);
    const slides = $$('.cert-card', track);
    const controls = $('.cert-controls', cert);
    const prevB = $('.cert-btn.prev', cert);
    const nextB = $('.cert-btn.next', cert);
    const countEl = $('.cert-count', cert);
    const bar = $('.cert-progress span', cert);
    let cur = 0;

    const atEnd = () => track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    const nearest = () => {
      let best = 0, d = Infinity;
      slides.forEach((s, k) => {
        const diff = Math.abs(s.offsetLeft - track.offsetLeft - track.scrollLeft);
        if (diff < d) { d = diff; best = k; }
      });
      return best;
    };
    const stepTo = (k) => {
      k = Math.max(0, Math.min(slides.length - 1, k));
      track.scrollTo({ left: slides[k].offsetLeft - slides[0].offsetLeft, behavior: reduceMotion ? 'auto' : 'smooth' });
    };

    function update() {
      const scrollable = track.scrollWidth > track.clientWidth + 4;
      controls.hidden = !scrollable && slides.length < 2;
      cur = atEnd() && track.scrollLeft > 0 ? slides.length - 1 : nearest();
      countEl.textContent = `${cur + 1} / ${slides.length}`;
      const p = track.scrollWidth ? (track.scrollLeft + track.clientWidth) / track.scrollWidth : 1;
      bar.style.setProperty('--p', Math.min(1, Math.max(0.05, p)).toFixed(3));
      prevB.disabled = track.scrollLeft <= 2;
      nextB.disabled = atEnd();
    }
    update();

    let ticking2 = false;
    track.addEventListener('scroll', () => {
      if (!ticking2) { ticking2 = true; requestAnimationFrame(() => { update(); ticking2 = false; }); }
    }, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);

    prevB.addEventListener('click', () => stepTo(cur - 1));
    nextB.addEventListener('click', () => stepTo(cur + 1));
    cert.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepTo(cur - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepTo(cur + 1); }
    });

    // Geser dengan mouse (sentuhan sudah bawaan browser)
    let drag = null;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      drag = { x: e.clientX, left: track.scrollLeft, dx: 0, start: cur };
      track.classList.add('drag');
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener('pointermove', (e) => {
      if (!drag) return;
      drag.dx = e.clientX - drag.x;
      track.scrollLeft = drag.left - drag.dx;
    });
    const endDrag = () => {
      if (!drag) return;
      const { dx, start } = drag;
      drag = null;
      track.classList.remove('drag');
      stepTo(Math.abs(dx) > 60 ? start + (dx < 0 ? 1 : -1) : nearest());
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
  }

  /* =========================================================
     Toast, salin email/nomor, dan formulir kontak
     ========================================================= */
  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
      } catch (e) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (err) { /* abaikan */ }
        ta.remove();
      }
      toast('Tersalin: ' + text);
    });
  });

  const form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.user_name.value.trim();
      const mail = form.user_email.value.trim();
      const msg = form.message.value.trim();

      let ok = true;
      [['user_name', name], ['user_email', mail && form.user_email.checkValidity()], ['message', msg]].forEach(([field, valid]) => {
        const box = form[field].closest('.field');
        box.classList.toggle('invalid', !valid);
        if (!valid) ok = false;
      });
      if (!ok) { toast('Lengkapi nama, email yang valid, dan pesan.'); return; }

      const subject = `Pesan dari ${name} (via portofolio)`;
      const body = `${msg}\n\n--\n${name}\n${mail}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      toast('Membuka aplikasi email Anda...');
    });
    form.addEventListener('input', (e) => e.target.closest('.field')?.classList.remove('invalid'));
  }

  /* =========================================================
     Cahaya tepi kartu mengikuti mouse
     ========================================================= */
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.glow');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--gx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--gy', (e.clientY - r.top) + 'px');
  });

  /* =========================================================
     Kursor kustom + sorot latar + efek magnet + riak klik
     Hanya aktif di perangkat dengan mouse
     ========================================================= */
  if (finePointer) {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    const tag = $('.tag', ring);
    const spot = $('.bg-fx .spotlight');
    let mx = innerWidth / 2, my = innerHeight / 2;
    let rx = mx, ry = my;
    let started = false;

    root.classList.add('has-cursor');

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (!started) { started = true; rx = mx; ry = my; root.classList.add('cursor-on'); }
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    }, { passive: true });

    const ease = reduceMotion ? 1 : 0.17;
    (function loop() {
      rx += (mx - rx) * ease;
      ry += (my - ry) * ease;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      if (spot) {
        spot.style.setProperty('--mx', rx + 'px');
        spot.style.setProperty('--my', ry + 'px');
      }
      requestAnimationFrame(loop);
    })();

    document.addEventListener('pointerover', (e) => {
      const t = e.target;
      if (!t.closest) return;
      const label = t.closest('[data-cursor]');
      const link = t.closest('a, button, [role="button"], label, select, summary');
      const text = t.closest('input, textarea');
      if (label) tag.textContent = label.dataset.cursor;
      root.classList.toggle('cur-label', !!label);
      root.classList.toggle('cur-link', !!link && !label);
      root.classList.toggle('cur-text', !!text);
    });

    document.addEventListener('pointerdown', (e) => {
      root.classList.add('cur-down');
      if (reduceMotion || e.pointerType !== 'mouse') return;
      const r = document.createElement('span');
      r.className = 'click-ripple';
      r.style.left = e.clientX + 'px';
      r.style.top = e.clientY + 'px';
      r.addEventListener('animationend', () => r.remove());
      document.body.appendChild(r);
    });
    document.addEventListener('pointerup', () => root.classList.remove('cur-down'));

    root.addEventListener('mouseleave', () => root.classList.add('cur-hide'));
    root.addEventListener('mouseenter', () => root.classList.remove('cur-hide'));

    // Tombol "magnet": bergeser sedikit mengikuti mouse
    if (!reduceMotion) {
      $$('.magnetic').forEach((el) => {
        el.addEventListener('pointermove', (e) => {
          const r = el.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.32;
          el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        el.addEventListener('pointerleave', () => { el.style.transform = ''; });
      });
    }
  }
})();