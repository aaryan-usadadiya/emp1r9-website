/**
 * EMP1R9 — Interactive Editorial Monograph, 3D Contact-Sleeve Shelf,
 * Scroll-Illuminated Manifesto, Grease-Pencil Shortlist & Screening Room.
 */
(function () {
  'use strict';

  const cfg = window.EMP1R9_CONFIG;
  if (!cfg) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const esc = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const safeHref = (url = '') => {
    const trimmed = String(url).trim();
    return /^(https?:\/\/|mailto:|tel:|#)/i.test(trimmed) ? trimmed : '#';
  };

  /* ------------------------------------------------------------------
     0. Header: IST Clock, Safelight Toggle, Sliding Nav Pill & Drawer
  ------------------------------------------------------------------ */
  function initChrome() {
    const header = document.getElementById('site-header');
    const clock = document.getElementById('ist-clock');
    const safeBtn = document.getElementById('safelight-toggle');
    const safeLbl = document.getElementById('safelight-label');
    const pill = document.getElementById('nav-pill');
    const slider = document.getElementById('nav-pill-slider');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerHandles = document.getElementById('drawer-handles');

    // Sticky scroll state
    const onScroll = () => {
      header?.classList.toggle('scrolled', window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Live IST clock
    function updateClock() {
      if (!clock) return;
      try {
        const now = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
        clock.textContent = `IST ${now}`;
      } catch (_) {
        clock.textContent = 'IST';
      }
    }
    updateClock();
    window.setInterval(updateClock, 30000);

    // Safelight Darkroom Mode
    function setSafelight(on) {
      document.documentElement.dataset.mode = on ? 'safelight' : 'paper';
      safeBtn?.setAttribute('aria-pressed', String(on));
      if (safeLbl) safeLbl.textContent = on ? 'Paper' : 'Safelight';
      try {
        localStorage.setItem('emp1r9-mode', on ? 'safelight' : 'paper');
      } catch (_) {}
    }

    try {
      if (localStorage.getItem('emp1r9-mode') === 'safelight') setSafelight(true);
    } catch (_) {}

    safeBtn?.addEventListener('click', () => {
      setSafelight(document.documentElement.dataset.mode !== 'safelight');
    });

    // Sliding ink indicator inside top segmented nav pill
    if (pill && slider) {
      const links = Array.from(pill.querySelectorAll('a'));
      const moveSlider = (el) => {
        if (!el) {
          slider.style.opacity = '0';
          links.forEach((a) => a.classList.remove('is-lit'));
          return;
        }
        slider.style.opacity = '1';
        slider.style.width = `${el.offsetWidth}px`;
        slider.style.transform = `translateX(${el.offsetLeft - 3}px)`;
        links.forEach((a) => a.classList.toggle('is-lit', a === el));
      };
      links.forEach((a) => {
        a.addEventListener('mouseenter', () => moveSlider(a));
        a.addEventListener('focus', () => moveSlider(a));
      });
      pill.addEventListener('mouseleave', () => moveSlider(null));
    }

    // Mobile drawer
    if (drawerHandles) {
      drawerHandles.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)} ↗</a>`
        )
        .join(' &nbsp;·&nbsp; ');
    }

    const setDrawer = (open) => {
      toggle?.classList.toggle('open', open);
      toggle?.setAttribute('aria-expanded', String(open));
      drawer?.classList.toggle('open', open);
      drawer?.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('modal-open', open);
    };

    toggle?.addEventListener('click', () => {
      setDrawer(!drawer?.classList.contains('open'));
    });

    drawer?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 820 && drawer?.classList.contains('open')) {
        setDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     1. Custom Viewfinder Reticle Cursor (Smooth Exponential Lerp)
  ------------------------------------------------------------------ */
  const cursor = {
    el: document.getElementById('cursor-reticle'),
    label: document.getElementById('cursor-label'),
    tx: -100,
    ty: -100,
    x: -100,
    y: -100,
    mode: 'default',
    text: ''
  };

  function setCursorState(mode, text = '') {
    if (!cursor.el || !finePointer) return;
    cursor.el.classList.remove('is-btn', 'is-spine', 'is-label');
    if (mode === 'btn') cursor.el.classList.add('is-btn');
    if (mode === 'spine') cursor.el.classList.add('is-spine');
    if (mode === 'label') {
      cursor.el.classList.add('is-label');
      if (cursor.label) cursor.label.textContent = text;
    }
  }

  function initCursor() {
    if (!finePointer || prefersReduced || !cursor.el) return;
    document.body.classList.add('has-custom-cursor');
    cursor.el.classList.add('visible');

    window.addEventListener(
      'pointermove',
      (e) => {
        cursor.tx = e.clientX;
        cursor.ty = e.clientY;
        const hit = e.target;
        if (!hit || !hit.closest) return;

        const tagged = hit.closest('[data-cursor]');
        if (tagged) {
          setCursorState('label', tagged.getAttribute('data-cursor') || 'VIEW');
          return;
        }
        if (hit.closest('.shelf-spine')) {
          setCursorState('spine');
          return;
        }
        if (hit.closest('a, button, input, select, textarea')) {
          setCursorState('btn');
          return;
        }
        setCursorState('default');
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------
     2. 3D Contact-Sleeve Archive Shelf (Endless, Drag, Keys, Tilt)
  ------------------------------------------------------------------ */
  function initHeroShelf() {
    const viewport = document.getElementById('shelf-viewport');
    const stage = document.getElementById('shelf-stage');
    const tabsWrap = document.getElementById('shelf-tabs');
    const tabInd = document.getElementById('shelf-tabs-indicator');
    const prevBtn = document.getElementById('shelf-prev');
    const nextBtn = document.getElementById('shelf-next');
    const rollLbl = document.getElementById('shelf-roll-label');
    const titleMask = document.getElementById('shelf-title');
    const metaMask = document.getElementById('shelf-meta');

    const items = cfg.shelf || [];
    if (!viewport || !stage || items.length === 0) return;

    const N = items.length;
    const COPIES = 3;
    const TOTAL = N * COPIES;

    // Render 3× virtual copies for seamless infinite shelf wrapping
    const tapes = [];
    for (let v = 0; v < TOTAL; v++) {
      const idx = v % N;
      const item = items[idx];
      const el = document.createElement('div');
      el.className = 'shelf-tape';
      el.dataset.v = String(v);
      el.dataset.idx = String(idx);
      el.innerHTML = `
        <div class="shelf-face shelf-spine" role="button" tabindex="-1" aria-label="Select ${esc(item.title)}">
          <img class="spine-thumb" src="${esc(item.src)}" alt="" loading="eager" />
          <span class="spine-title">${esc(item.title)}</span>
          <span class="spine-num">${esc(item.id)}</span>
        </div>
        <div class="shelf-face shelf-cover" data-cursor="INSPECT" role="button" tabindex="-1" aria-label="Inspect ${esc(item.title)}">
          <img src="${esc(item.src)}" alt="${esc(item.title)}" loading="eager" />
          <div class="shelf-cover-frame">
            <div class="cover-top">
              <span class="cover-rec"><i></i>REC · ${esc(item.id)}</span>
              <span>EMP1R9</span>
            </div>
            <div class="cover-bottom">
              <span class="cover-stock">${esc(item.stock)}</span>
              <span class="cover-stock">↗</span>
            </div>
          </div>
        </div>
      `;
      stage.appendChild(el);

      const tapeObj = { el, v, idx, hover: 0, hoverTarget: 0 };
      el.addEventListener('pointerenter', () => {
        tapeObj.hoverTarget = 1;
      });
      el.addEventListener('pointerleave', () => {
        tapeObj.hoverTarget = 0;
      });
      el.addEventListener('click', (e) => {
        if (didDrag) return;
        e.stopPropagation();
        const r = wrapRel(v - s);
        if (Math.abs(r) < 0.38) {
          openShelfLightbox(idx);
        } else {
          targetS = s + r;
          syncActive(Math.sign(r) || 1);
        }
      });
      tapes.push(tapeObj);
    }

    // Geometry sizing from CSS --shelf-h
    let H = 340;
    let ws = 60;
    let d = 240;
    let gap = 12;

    function measure() {
      const probe = document.createElement('div');
      probe.style.cssText = 'position:fixed;height:var(--shelf-h);visibility:hidden;pointer-events:none;';
      document.body.appendChild(probe);
      H = Math.max(190, probe.getBoundingClientRect().height || 320);
      probe.remove();

      ws = H * 0.165;
      d = H * 0.78;
      if (window.innerWidth < 580) {
        d = Math.min(d, window.innerWidth * 0.64);
        ws = Math.max(38, H * 0.17);
      }
      gap = H * 0.035;

      stage.style.setProperty('--tape-h', `${H}px`);
      stage.style.setProperty('--tape-ws', `${ws}px`);
      stage.style.setProperty('--tape-d', `${d}px`);
    }

    measure();
    window.addEventListener('resize', measure, { passive: true });

    const wrapRel = (diff) => {
      let r = ((diff + TOTAL / 2) % TOTAL + TOTAL) % TOTAL - TOTAL / 2;
      return r;
    };

    const smoothstep = (x) => {
      const t = Math.max(0, Math.min(1, x));
      return t * t * (3 - 2 * t);
    };

    // Continuous spacing curve (open cover pushes neighbors aside seamlessly)
    const B = (r) => {
      if (Math.abs(r) < 1) return (r + Math.sin(Math.PI * r) / Math.PI) * 0.5;
      return r > 0 ? 0.5 : -0.5;
    };

    let s = N; // start cleanly on copy 1, item 0
    let targetS = N;
    let activeIdx = 0;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let tiltX = 0;
    let tiltY = 0;

    // Tab indicator helper
    const tabs = tabsWrap ? Array.from(tabsWrap.querySelectorAll('.shelf-tab')) : [];
    function updateTabIndicator(world) {
      if (!tabInd || tabs.length === 0) return;
      const targetTab = tabs.find((t) => t.dataset.world === world) || tabs[0];
      tabs.forEach((t) => {
        const active = t === targetTab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      tabInd.style.width = `${targetTab.offsetWidth}px`;
      tabInd.style.transform = `translateX(${targetTab.offsetLeft}px)`;
    }

    // Masked slide caption swap
    function swapMaskText(container, text, dir, extraClass = '') {
      if (!container) return;
      const prev = Array.from(container.children);
      const next = document.createElement('span');
      next.className = `caption-slide ${extraClass}`.trim();
      next.textContent = text;
      next.style.position = 'relative';
      container.appendChild(next);

      if (prefersReduced || prev.length === 0) {
        prev.forEach((p) => p.remove());
        return;
      }

      prev.forEach((old) => {
        old.style.position = 'absolute';
        old.style.left = '0';
        old.style.right = '0';
        old.animate(
          [
            { transform: 'translateY(0%)' },
            { transform: `translateY(${-dir * 108}%)` }
          ],
          { duration: 560, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
        ).onfinish = () => old.remove();
      });

      next.animate(
        [
          { transform: `translateY(${dir * 108}%)` },
          { transform: 'translateY(0%)' }
        ],
        { duration: 580, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
      );
    }

    function syncActive(dir = 1) {
      const idx = ((Math.round(targetS) % N) + N) % N;
      if (idx === activeIdx) return;
      activeIdx = idx;
      const item = items[idx];
      if (rollLbl) {
        rollLbl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')} · 35MM`;
      }
      swapMaskText(titleMask, item.title, dir);
      swapMaskText(metaMask, item.meta, dir, 'meta');
      updateTabIndicator(item.world);
    }

    updateTabIndicator('all');
    window.setTimeout(() => updateTabIndicator(items[activeIdx].world), 120);

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const w = tab.dataset.world;
        const foundIdx = w === 'all' ? 0 : items.findIndex((i) => i.world === w);
        if (foundIdx === -1) return;
        let diff = foundIdx - (((Math.round(targetS) % N) + N) % N);
        if (diff > N / 2) diff -= N;
        if (diff < -N / 2) diff += N;
        targetS += diff;
        syncActive(diff >= 0 ? 1 : -1);
      });
    });

    const stepBy = (delta) => {
      targetS = Math.round(targetS) + delta;
      syncActive(delta >= 0 ? 1 : -1);
    };

    prevBtn?.addEventListener('click', () => stepBy(-1));
    nextBtn?.addEventListener('click', () => stepBy(1));

    // Keyboard support on viewport
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepBy(-1);
      } else if (e.key === 'Enter') {
        openShelfLightbox(activeIdx);
      }
    });

    // Pointer drag / touch swipe on shelf
    let dragging = false;
    let didDrag = false;
    let startX = 0;
    let startTarget = 0;

    viewport.addEventListener('pointerdown', (e) => {
      if (e.target.closest('.shelf-arrow')) return;
      dragging = true;
      didDrag = false;
      startX = e.clientX;
      startTarget = targetS;
    });

    window.addEventListener(
      'pointermove',
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (!dragging) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) didDrag = true;
        targetS = startTarget - dx / Math.max(120, d * 0.85);
      },
      { passive: true }
    );

    window.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      if (didDrag) {
        const dir = targetS > s ? 1 : -1;
        targetS = Math.round(targetS);
        syncActive(dir);
        window.setTimeout(() => {
          didDrag = false;
        }, 40);
      }
    });

    // Main 60fps animation loop (drives BOTH 3D shelf and custom cursor!)
    let lastT = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - lastT) / 1000);
      lastT = now;

      // Custom cursor exponential smoothing
      if (finePointer && !prefersReduced && cursor.el) {
        const ck = 1 - Math.exp(-16 * dt);
        cursor.x += (cursor.tx - cursor.x) * ck;
        cursor.y += (cursor.ty - cursor.y) * ck;
        cursor.el.style.transform = `translate3d(${cursor.x}px, ${cursor.y}px, 0)`;
      }

      // Smooth shelf motion
      const sk = prefersReduced ? 1 : 1 - Math.exp(-8.5 * dt);
      s += (targetS - s) * sk;

      // Gentle cursor-responsive 3D tilt on active cover
      const rect = viewport.getBoundingClientRect();
      const cy = rect.top + rect.height / 2;
      const onCover =
        finePointer &&
        !prefersReduced &&
        Math.abs(mx - window.innerWidth / 2) < d * 0.58 &&
        Math.abs(my - cy) < H * 0.55 &&
        Math.abs(targetS - s) < 0.35;

      const tYTarget = onCover
        ? ((mx - window.innerWidth / 2) / (d * 0.55)) * 10
        : finePointer && !prefersReduced
        ? ((mx - window.innerWidth / 2) / window.innerWidth) * 4.5
        : 0;
      const tXTarget = onCover ? -((my - cy) / (H * 0.55)) * 6.5 : 0;
      const tk = 1 - Math.exp(-7 * dt);
      tiltY += (tYTarget - tiltY) * tk;
      tiltX += (tXTarget - tiltX) * tk;

      const halfW = window.innerWidth * 0.5 + d * 1.45;
      const hk = 1 - Math.exp(-12 * dt);

      for (let i = 0; i < tapes.length; i++) {
        const t = tapes[i];
        const r = wrapRel(t.v - s);
        const x = r * (ws + gap) + (d - ws + 1.55 * gap) * B(r);

        if (Math.abs(x) > halfW) {
          t.el.style.visibility = 'hidden';
          continue;
        }
        t.el.style.visibility = 'visible';

        const o = smoothstep(Math.max(0, 1 - Math.abs(r)));
        const isSpine = Math.abs(r) > 0.48;
        t.hover += ((isSpine ? t.hoverTarget : 0) - t.hover) * hk;

        const rotY = -90 * o + tiltY * o;
        const rotX = tiltX * o;
        const rotZ = -3.2 * o;
        const tz = o * H * 0.19;
        const ty = -o * H * 0.02 - t.hover * H * 0.05;

        t.el.style.zIndex = String(Math.round(100 - Math.abs(r) * 4));
        t.el.style.transform = `translate3d(${x.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(
          1
        )}px) rotateZ(${rotZ.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

        const sp = t.el.querySelector('.shelf-spine');
        const cv = t.el.querySelector('.shelf-cover');
        if (sp) sp.style.setProperty('--shade', (o * 0.52).toFixed(2));
        if (cv) {
          cv.style.setProperty('--shade', ((1 - o) * 0.48).toFixed(2));
          cv.style.setProperty('--shadow-a', (o * 0.55).toFixed(2));
        }
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------------
     3. Scroll-Illuminated Manifesto (ash -> bone on scroll!)
  ------------------------------------------------------------------ */
  function initManifesto() {
    const el = document.getElementById('manifesto-statement');
    const note = document.getElementById('manifesto-note');
    if (note) note.textContent = cfg.manifesto.note;
    if (!el) return;

    const rawWords = cfg.manifesto.statement.split(/\s+/);
    const spans = rawWords.map((w) => {
      const isEm = /^\*.*\*[.,!?]?$/.test(w);
      const clean = w.replace(/\*/g, '');
      const sp = document.createElement('span');
      sp.className = `manifesto-word${isEm ? ' is-em' : ''}`;
      sp.textContent = `${clean} `;
      el.appendChild(sp);
      return sp;
    });

    if (prefersReduced) {
      spans.forEach((s) => s.classList.add('is-lit'));
      return;
    }

    const section = document.getElementById('manifesto');
    const update = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.2;
      const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end + rect.height * 0.25)));
      const litCount = Math.round(progress * (spans.length + 2));
      spans.forEach((sp, i) => {
        sp.classList.toggle('is-lit', i < litCount);
      });
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------
     4. Featured Stories — 4 Alternating Print-Fan Chapters
  ------------------------------------------------------------------ */
  function initChapters() {
    const list = document.getElementById('chapters-list');
    if (!list) return;

    list.innerHTML = cfg.stories
      .map(
        (st, idx) => `
      <article class="chapter-row reveal-in ${idx % 2 === 1 ? 'is-flipped' : ''}">
        <span class="chapter-bg-num" aria-hidden="true">${esc(st.num)}</span>
        <button type="button" class="chapter-media-deck" data-chapter-idx="${idx}" data-cursor="FLIP ${String(st.slides.length).padStart(2, '0')}" aria-label="Open ${esc(st.title.replace(/<[^>]+>/g, ''))} carousel">
          <div class="deck-card deck-back-2"><img src="${esc(st.back2)}" alt="" loading="lazy" /></div>
          <div class="deck-card deck-back-1"><img src="${esc(st.back1)}" alt="" loading="lazy" /></div>
          <div class="deck-card deck-front">
            <img src="${esc(st.coverSrc)}" alt="${esc(st.title.replace(/<[^>]+>/g, ''))}" loading="lazy" />
            <span class="deck-stamp">${st.slides.length} Frames · Roll ${esc(st.num)}</span>
          </div>
        </button>
        <div class="chapter-copy">
          <div class="chapter-meta">
            <span>${esc(st.num)} / ${esc(st.category)}</span>
            <span>${esc(st.location)}</span>
          </div>
          <h3 class="chapter-title">${st.title}</h3>
          <p class="chapter-excerpt">${esc(st.excerpt)}</p>
          <button type="button" class="chapter-trigger" data-chapter-idx="${idx}">
            Open Carousel Spread <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>`
      )
      .join('');

    list.querySelectorAll('[data-chapter-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openChapterLightbox(Number(btn.getAttribute('data-chapter-idx')));
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Contact Sheet / Open Spread + Grease-Pencil Shortlist Selects
  ------------------------------------------------------------------ */
  const selects = new Set();

  function syncShortlistUI() {
    const tray = document.getElementById('shortlist-tray');
    const trayCount = document.getElementById('tray-count-text');
    const csBox = document.getElementById('cs-shortlist-box');

    const count = selects.size;
    tray?.classList.toggle('show', count > 0);
    if (trayCount) {
      trayCount.textContent = `${String(count).padStart(2, '0')} ${count === 1 ? 'Select' : 'Selects'} Marked`;
    }

    if (csBox) {
      if (count === 0) {
        csBox.innerHTML = `<span class="cs-empty-hint">Mark frames on the Contact Sheet above to attach style references.</span>`;
      } else {
        const chips = Array.from(selects)
          .map((id) => {
            const f = cfg.portfolio.find((p) => p.id === id);
            return `<span class="cs-chip">${esc(id)} · ${esc(f?.title || '')}</span>`;
          })
          .join('');
        csBox.innerHTML = chips;
      }
    }
  }

  function initArchive() {
    const grid = document.getElementById('archive-grid');
    const filters = document.getElementById('archive-filters');
    const btnSheet = document.getElementById('view-sheet');
    const btnSpread = document.getElementById('view-spread');
    const trayClear = document.getElementById('tray-clear');
    if (!grid) return;

    const counts = {
      all: cfg.portfolio.length,
      weddings: cfg.portfolio.filter((p) => p.category === 'weddings').length,
      editorial: cfg.portfolio.filter((p) => p.category === 'editorial').length,
      events: cfg.portfolio.filter((p) => p.category === 'events').length
    };

    if (filters) {
      const defs = [
        ['all', 'All'],
        ['weddings', 'Weddings'],
        ['editorial', 'Editorial'],
        ['events', 'Events']
      ];
      filters.innerHTML = defs
        .map(
          ([key, label], i) =>
            `<button type="button" class="filter-btn ${i === 0 ? 'active' : ''}" data-filter="${key}" role="tab" aria-selected="${i === 0}">${label}<sup>${counts[key]}</sup></button>`
        )
        .join('');
    }

    // Hand-drawn SVG wax-pencil mark around keeper frames (authentic grease-pencil corner frame + subtle loop)
    const waxSvg = `<svg class="wax-ring" viewBox="0 0 200 150" preserveAspectRatio="none" aria-hidden="true">
      <rect x="3" y="3" width="194" height="144" fill="none" stroke="#D63A1F" stroke-width="2.4" vector-effect="non-scaling-stroke"/>
      <path d="M18 14 Q 100 4 182 14 Q 194 75 182 136 Q 100 146 18 136 Q 6 75 18 14 Z"
            fill="none" stroke="#D63A1F" stroke-width="1.35" stroke-linecap="round" stroke-dasharray="6 4" opacity="0.72" vector-effect="non-scaling-stroke"/>
    </svg>`;

    grid.innerHTML = cfg.portfolio
      .map(
        (item, idx) => `
      <div class="frame-card" data-category="${esc(item.category)}" data-frame-id="${esc(item.id)}">
        <div class="frame-edge-top">
          <span>▸ ${esc(item.id)}</span>
          <span>${esc(item.stock)}</span>
        </div>
        <button type="button" class="frame-media-btn" data-port-idx="${idx}" data-cursor="VIEW" aria-label="View ${esc(item.title)}">
          ${waxSvg}
          <img src="${esc(item.src)}" alt="${esc(item.title)}" loading="lazy" />
        </button>
        <div class="frame-edge-bottom">
          <div>
            <div class="frame-title">${esc(item.title)}</div>
            <div class="frame-cat">${esc(item.categoryLabel)}</div>
          </div>
          <button type="button" class="select-mark-btn" data-mark-id="${esc(item.id)}" aria-pressed="false" aria-label="Mark ${esc(item.title)} as reference select">
            <span class="mark-glyph">○</span>
            <span class="mark-text">Mark</span>
          </button>
        </div>
      </div>`
      )
      .join('');

    // Open lightbox on photo click
    grid.querySelectorAll('[data-port-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPortfolioLightbox(Number(btn.getAttribute('data-port-idx')));
      });
    });

    // Red china-marker select toggle
    grid.querySelectorAll('[data-mark-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-mark-id');
        const card = btn.closest('.frame-card');
        if (selects.has(id)) {
          selects.delete(id);
          card?.classList.remove('is-selected');
          btn.setAttribute('aria-pressed', 'false');
          btn.querySelector('.mark-glyph').textContent = '○';
          btn.querySelector('.mark-text').textContent = 'Mark';
        } else {
          selects.add(id);
          card?.classList.add('is-selected');
          btn.setAttribute('aria-pressed', 'true');
          btn.querySelector('.mark-glyph').textContent = '●';
          btn.querySelector('.mark-text').textContent = 'Marked';
        }
        syncShortlistUI();
      });
    });

    trayClear?.addEventListener('click', () => {
      selects.clear();
      grid.querySelectorAll('.frame-card.is-selected').forEach((card) => {
        card.classList.remove('is-selected');
        const b = card.querySelector('.select-mark-btn');
        if (b) {
          b.setAttribute('aria-pressed', 'false');
          b.querySelector('.mark-glyph').textContent = '○';
          b.querySelector('.mark-text').textContent = 'Mark';
        }
      });
      syncShortlistUI();
    });

    // Category filters
    filters?.querySelectorAll('.filter-btn').forEach((tab) => {
      tab.addEventListener('click', () => {
        const f = tab.getAttribute('data-filter');
        filters.querySelectorAll('.filter-btn').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        grid.querySelectorAll('.frame-card').forEach((card) => {
          const show = f === 'all' || card.getAttribute('data-category') === f;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });

    // View mode switch (Contact Sheet vs Open Spread)
    const setView = (mode) => {
      grid.classList.toggle('mode-sheet', mode === 'sheet');
      grid.classList.toggle('mode-spread', mode === 'spread');
      btnSheet?.classList.toggle('active', mode === 'sheet');
      btnSpread?.classList.toggle('active', mode === 'spread');
      btnSheet?.setAttribute('aria-pressed', String(mode === 'sheet'));
      btnSpread?.setAttribute('aria-pressed', String(mode === 'spread'));
    };

    btnSheet?.addEventListener('click', () => setView('sheet'));
    btnSpread?.addEventListener('click', () => setView('spread'));
  }

  /* ------------------------------------------------------------------
     6. Screening Room — Films & Hanging Darkroom Reels
  ------------------------------------------------------------------ */
  const playSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;

  function initScreeningRoom() {
    const featEl = document.getElementById('featured-cinema');
    const secEl = document.getElementById('secondary-films');
    const reelsEl = document.getElementById('reels-grid');

    if (featEl && cfg.films.featured) {
      const f = cfg.films.featured;
      featEl.innerHTML = `
        <button type="button" class="cinema-frame-btn" id="play-featured" data-cursor="PLAY ▸" aria-label="Play ${esc(f.title)}">
          <div class="gate-corners" aria-hidden="true"><span></span><span></span><span></span><span></span></div>
          <span class="play-disc" aria-hidden="true">${playSvg}</span>
          <img src="${esc(f.posterSrc)}" alt="${esc(f.title)}" loading="lazy" />
        </button>
        <div class="cinema-caption-bar">
          <div>
            <h3 class="cinema-title">${esc(f.title)}</h3>
            <p class="cinema-desc">${esc(f.description)}</p>
          </div>
          <div class="cinema-tc">${esc(f.timecode)}</div>
        </div>
      `;
      document.getElementById('play-featured')?.addEventListener('click', () => {
        openVideoLightbox({
          id: f.id,
          title: f.title,
          caption: f.description,
          posterSrc: f.posterSrc,
          videoSrc: f.videoSrc
        });
      });
    }

    if (secEl) {
      secEl.innerHTML = (cfg.films.secondary || [])
        .map(
          (film, i) => `
        <button type="button" class="sec-film-card" data-sec-idx="${i}" data-cursor="PLAY ▸" aria-label="Play ${esc(film.title)}">
          <div class="sec-film-media">
            <span class="play-disc sm" aria-hidden="true">${playSvg}</span>
            <img src="${esc(film.posterSrc)}" alt="${esc(film.title)}" loading="lazy" />
          </div>
          <div class="sec-film-meta">
            <h4 class="sec-film-title">${esc(film.title)}</h4>
            <span class="sec-film-dur">${esc(film.duration)}</span>
          </div>
        </button>`
        )
        .join('');

      secEl.querySelectorAll('[data-sec-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const film = cfg.films.secondary[Number(btn.getAttribute('data-sec-idx'))];
          openVideoLightbox({
            id: film.id,
            title: film.title,
            caption: film.caption,
            posterSrc: film.posterSrc,
            videoSrc: film.videoSrc
          });
        });
      });
    }

    if (reelsEl) {
      reelsEl.innerHTML = (cfg.reels || [])
        .map(
          (reel, i) => `
        <button type="button" class="hanging-reel" data-reel-idx="${i}" data-cursor="PLAY ▸" aria-label="Screen ${esc(reel.title)}">
          <span class="reel-clip" aria-hidden="true"></span>
          <div class="hanging-media">
            <span class="play-disc sm" aria-hidden="true">${playSvg}</span>
            <img src="${esc(reel.posterSrc)}" alt="${esc(reel.title)}" loading="lazy" />
          </div>
          <div class="hanging-meta">
            <div class="hanging-tag">${esc(reel.tag)}</div>
            <div class="hanging-name">${esc(reel.title)}</div>
          </div>
        </button>`
        )
        .join('');

      reelsEl.querySelectorAll('[data-reel-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const reel = cfg.reels[Number(btn.getAttribute('data-reel-idx'))];
          openVideoLightbox({
            id: reel.id,
            title: reel.title,
            caption: `${reel.tag} — ready for MP4 or Instagram link.`,
            posterSrc: reel.posterSrc,
            videoSrc: reel.videoSrc,
            instagramUrl: reel.instagramUrl
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     7. Monograph, Dual IG Worlds, Process Timeline & FAQ Ledger
  ------------------------------------------------------------------ */
  function initMonograph() {
    const body = document.getElementById('about-paragraphs');
    const worlds = document.getElementById('worlds-pair');
    const tl = document.getElementById('timeline-rail');
    const faqEl = document.getElementById('faq-ledger');
    const fName = document.getElementById('founder-name');
    const fRole = document.getElementById('founder-role');

    if (fName) fName.textContent = cfg.about.founderName;
    if (fRole) fRole.textContent = cfg.about.founderRole;
    if (body) body.innerHTML = cfg.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');

    if (worlds) {
      worlds.innerHTML = cfg.contact.instagram
        .map(
          (ig) => `
        <a class="world-link" href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">
          <div class="world-handle">${esc(ig.handle)} <span>↗</span></div>
          <div class="world-desc">${esc(ig.label)}</div>
        </a>`
        )
        .join('');
    }

    if (tl) {
      tl.innerHTML = cfg.process
        .map(
          (p) => `
        <div class="tl-step">
          <div class="tl-num">${esc(p.num)}</div>
          <h3 class="tl-title">${esc(p.title)}</h3>
          <p class="tl-desc">${esc(p.desc)}</p>
        </div>`
        )
        .join('');
    }

    if (faqEl) {
      faqEl.innerHTML = cfg.faqs
        .map(
          (f, idx) => `
        <div class="faq-row ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}" aria-controls="faq-p-${idx}">
            <span class="faq-code">Q.0${idx + 1}</span>
            <span class="faq-q-text">${esc(f.q)}</span>
            <span class="faq-plus" aria-hidden="true">+</span>
          </button>
          <div class="faq-panel" id="faq-p-${idx}">
            <div class="faq-panel-inner">
              <p>${esc(f.a)}</p>
            </div>
          </div>
        </div>`
        )
        .join('');

      faqEl.querySelectorAll('.faq-trigger').forEach((btn) => {
        btn.addEventListener('click', () => {
          const row = btn.closest('.faq-row');
          const wasOpen = row.classList.contains('open');
          faqEl.querySelectorAll('.faq-row').forEach((r) => {
            r.classList.remove('open');
            r.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            row.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     8. Call Sheet Contact & WhatsApp Dispatch Form
  ------------------------------------------------------------------ */
  function initCallSheet() {
    const phoneEl = document.getElementById('cs-phone');
    const emailEl = document.getElementById('cs-email');
    const cityEl = document.getElementById('cs-city');
    const footerIg = document.getElementById('footer-ig-links');
    const yearEl = document.getElementById('footer-year');

    const cleanPhone = String(cfg.contact.whatsappNumber || '').replace(/\D/g, '');
    if (phoneEl) {
      phoneEl.innerHTML = cleanPhone
        ? `<a href="https://wa.me/${cleanPhone}" target="_blank" rel="noopener noreferrer">${esc(cfg.contact.whatsappDisplay)} ↗</a>`
        : esc(cfg.contact.whatsappDisplay);
    }
    if (emailEl) {
      emailEl.innerHTML = `<a href="mailto:${esc(cfg.contact.email)}">${esc(cfg.contact.email)}</a>`;
    }
    if (cityEl) cityEl.textContent = `${cfg.brand.city} · Worldwide`;
    if (yearEl) yearEl.textContent = cfg.brand.year;
    if (footerIg) {
      footerIg.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)} ↗</a>`
        )
        .join('');
    }

    const form = document.getElementById('inquiry-form');
    const status = document.getElementById('form-status');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      let ok = true;

      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) ok = false;
      };

      const name = form.querySelector('#inq-name').value.trim();
      const phone = form.querySelector('#inq-phone').value.trim();
      const email = form.querySelector('#inq-email').value.trim();
      const service = form.querySelector('#inq-service').value;
      const dates = form.querySelector('#inq-dates').value.trim();
      const location = form.querySelector('#inq-location').value.trim();
      const message = form.querySelector('#inq-message').value.trim();

      setErr('err-name', name.length < 2 ? 'Please enter your name.' : '');
      setErr('err-phone', phone.length < 7 ? 'Please enter a valid WhatsApp / phone number.' : '');
      setErr(
        'err-email',
        email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email address.' : ''
      );
      setErr('err-service', !service ? 'Please select a discipline.' : '');
      if (!ok) return;

      const selectLabels = Array.from(selects)
        .map((id) => {
          const item = cfg.portfolio.find((p) => p.id === id);
          return item ? `${id} (${item.title})` : id;
        })
        .join(', ');

      const brief = [
        'EMP1R9 CALL SHEET INQUIRY',
        `Name: ${name}`,
        `WhatsApp: ${phone}`,
        email ? `Email: ${email}` : null,
        `Discipline: ${service}`,
        dates ? `Date(s): ${dates}` : null,
        location ? `City / Venue: ${location}` : null,
        selectLabels ? `Marked Selects: ${selectLabels}` : null,
        message ? `Vision Notes: ${message}` : null
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(brief)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (status) {
        status.innerHTML = `CALL SHEET READY — Opening WhatsApp. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--accent-soft);text-decoration:underline;">Tap here if blocked ↗</a>`;
        status.classList.add('show');
      }
    });
  }

  /* ------------------------------------------------------------------
     9. Unified Darkroom Lightbox / Carousel / Video Modal
  ------------------------------------------------------------------ */
  const modal = document.getElementById('lightbox-modal');
  const modalFrame = document.getElementById('modal-frame');
  const modalCounter = document.getElementById('modal-counter');
  const modalTitle = document.getElementById('modal-title');
  const modalCap = document.getElementById('modal-cap');
  const modalRail = document.getElementById('modal-rail');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalClose = document.getElementById('modal-close');

  let modalItems = [];
  let modalIdx = 0;
  let lastFocus = null;

  function parseVideo(url) {
    if (!url || !url.trim()) return null;
    const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (yt) return { type: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0` };
    const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return { type: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
    return { type: 'video', src: url.trim() };
  }

  function renderModal() {
    const item = modalItems[modalIdx];
    if (!item || !modalFrame) return;

    const multi = modalItems.length > 1;
    modalPrev.style.display = multi ? 'grid' : 'none';
    modalNext.style.display = multi ? 'grid' : 'none';

    modalCounter.textContent = multi
      ? `FRAME ${String(modalIdx + 1).padStart(2, '0')} / ${String(modalItems.length).padStart(2, '0')} · ${item.id || ''}`
      : `SCREENING · ${item.id || 'PREVIEW'}`;

    modalTitle.textContent = item.title || '';
    modalCap.innerHTML = item.instagramUrl
      ? `${esc(item.caption || '')}<a href="${safeHref(item.instagramUrl)}" target="_blank" rel="noopener noreferrer">Open on Instagram ↗</a>`
      : esc(item.caption || '');

    if (item.mode === 'video') {
      const embed = parseVideo(item.videoSrc);
      if (embed?.type === 'iframe') {
        modalFrame.innerHTML = `<iframe src="${embed.src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(item.title)}"></iframe>`;
      } else if (embed?.type === 'video') {
        modalFrame.innerHTML = `<video src="${esc(embed.src)}" controls autoplay playsinline poster="${esc(item.posterSrc || '')}"></video>`;
      } else {
        modalFrame.innerHTML = `<img src="${esc(item.posterSrc)}" alt="${esc(item.title)}" />`;
      }
    } else {
      modalFrame.innerHTML = `<img src="${esc(item.src)}" alt="${esc(item.title)}" />`;
    }

    if (modalRail) {
      modalRail.innerHTML = multi
        ? modalItems
            .map(
              (_, i) =>
                `<button type="button" class="modal-dot ${i === modalIdx ? 'active' : ''}" data-md="${i}" aria-label="Go to slide ${i + 1}"></button>`
            )
            .join('')
        : '';
      modalRail.querySelectorAll('[data-md]').forEach((d) => {
        d.addEventListener('click', () => {
          modalIdx = Number(d.getAttribute('data-md'));
          renderModal();
        });
      });
    }
  }

  function openModal(items, startIdx = 0) {
    lastFocus = document.activeElement;
    modalItems = items;
    modalIdx = startIdx;
    renderModal();
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalClose?.focus();
  }

  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (modalFrame) modalFrame.innerHTML = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openShelfLightbox(idx) {
    openModal(
      cfg.shelf.map((s) => ({ id: s.id, title: s.title, src: s.src, caption: `${s.stock} — ${s.caption}` })),
      idx
    );
  }

  function openChapterLightbox(idx) {
    const ch = cfg.stories[idx];
    if (!ch) return;
    openModal(
      ch.slides.map((sl) => ({ id: sl.id, title: sl.title, src: sl.src, caption: sl.caption })),
      0
    );
  }

  function openPortfolioLightbox(idx) {
    openModal(
      cfg.portfolio.map((p) => ({ id: p.id, title: p.title, src: p.src, caption: `${p.stock} — ${p.caption}` })),
      idx
    );
  }

  function openVideoLightbox(item) {
    openModal([{ ...item, mode: 'video' }], 0);
  }

  modalClose?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => {
    modalIdx = (modalIdx - 1 + modalItems.length) % modalItems.length;
    renderModal();
  });
  modalNext?.addEventListener('click', () => {
    modalIdx = (modalIdx + 1) % modalItems.length;
    renderModal();
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (!modal?.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight' && modalItems.length > 1) {
      modalIdx = (modalIdx + 1) % modalItems.length;
      renderModal();
    }
    if (e.key === 'ArrowLeft' && modalItems.length > 1) {
      modalIdx = (modalIdx - 1 + modalItems.length) % modalItems.length;
      renderModal();
    }
  });

  /* ------------------------------------------------------------------
     10. Scroll Reveals (IntersectionObserver — graceful fallback!)
  ------------------------------------------------------------------ */
  function initReveals() {
    const els = document.querySelectorAll('.reveal-in');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((e) => io.observe(e));
  }

  /* Boot everything */
  initChrome();
  initCursor();
  initHeroShelf();
  initManifesto();
  initChapters();
  initArchive();
  initScreeningRoom();
  initMonograph();
  initCallSheet();
  initReveals();
})();
