/**
 * EMP1R9 — Design 02: Upgraded Big-Print 3D Archive Shelf Logic
 * Features darkroom shutter preloader, HUGE crystal-clear center print,
 * clean slender spines (no awkward 3D protruding box sides), honest labels,
 * drag/swipe/keyboard controls, Safelight mode & fullscreen lightbox.
 */
(function () {
  'use strict';

  const cfg = window.EMP1R9_CONFIG;
  if (!cfg) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const esc = (s = '') =>
    String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Honest, category-based display metadata (no fake gear/film stock claims!)
  const HONEST_META = {
    '01': 'Their Story · Destination Wedding',
    '02': 'Her · Golden Hour Portrait',
    '03': 'Their Story · Reception Night',
    '04': 'Her · Heritage Window Light',
    '05': 'Scenes · Monsoon Blue Hour',
    '06': 'Faces · Backstage Monochrome',
    '07': 'Faces · Sculpted Shadow Study',
    '08': 'Scenes · Live Concert Stage'
  };

  const items = (cfg.shelf || []).map((it) => ({
    ...it,
    honestMeta: HONEST_META[it.id] || it.category || 'EMP1R9 Archive'
  }));

  /* 1. Shutter Preloader */
  function initLoader() {
    const loader = document.getElementById('shutter-loader');
    const countEl = document.getElementById('shutter-count');
    const fillEl = document.getElementById('shutter-bar-fill');
    if (!loader || prefersReduced) {
      loader?.classList.add('is-done');
      document.body.classList.add('hero-ready');
      return;
    }
    const t0 = performance.now();
    const dur = 680;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 2.2);
      if (countEl) countEl.textContent = String(Math.round(eased * 19)).padStart(2, '0');
      if (fillEl) fillEl.style.transform = `scaleX(${eased.toFixed(3)})`;
      if (p < 1) {
        requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          loader.classList.add('is-opening');
          document.body.classList.add('hero-ready');
          setTimeout(() => loader.classList.add('is-done'), 760);
        }, 120);
      }
    };
    requestAnimationFrame(tick);
  }

  /* 2. Safelight Mode */
  function initSafelight() {
    const btn = document.getElementById('safelight-toggle');
    const lbl = document.getElementById('safelight-label');
    const apply = (on) => {
      document.documentElement.dataset.mode = on ? 'safelight' : 'paper';
      btn?.setAttribute('aria-pressed', String(on));
      if (lbl) lbl.textContent = on ? 'Paper' : 'Safelight';
      try {
        localStorage.setItem('emp1r9-mode', on ? 'safelight' : 'paper');
      } catch (_) {}
    };
    try {
      if (localStorage.getItem('emp1r9-mode') === 'safelight') apply(true);
    } catch (_) {}
    btn?.addEventListener('click', () => apply(document.documentElement.dataset.mode !== 'safelight'));
  }

  /* 3. Desktop Viewfinder Reticle Cursor */
  const cur = { el: document.getElementById('cursor-reticle'), lbl: document.getElementById('cursor-label'), tx: -100, ty: -100, x: -100, y: -100 };
  if (finePointer && !prefersReduced && cur.el) {
    document.body.classList.add('has-custom-cursor');
    cur.el.classList.add('visible');
    window.addEventListener('pointermove', (e) => {
      cur.tx = e.clientX;
      cur.ty = e.clientY;
      const t = e.target;
      cur.el.classList.remove('is-btn', 'is-spine', 'is-label');
      if (t?.closest?.('[data-cursor]')) {
        cur.el.classList.add('is-label');
        if (cur.lbl) cur.lbl.textContent = t.closest('[data-cursor]').getAttribute('data-cursor');
      } else if (t?.closest?.('.bs-spine')) {
        cur.el.classList.add('is-spine');
      } else if (t?.closest?.('a,button')) {
        cur.el.classList.add('is-btn');
      }
    }, { passive: true });
  }

  /* 4. Big-Print 3D Archive Shelf */
  const wrap = document.getElementById('bs-stage-wrap');
  const stage = document.getElementById('bs-stage');
  const tabsWrap = document.getElementById('bs-tabs');
  const tabInd = document.getElementById('bs-tab-ind');
  const titleWrap = document.getElementById('bs-title');
  const metaWrap = document.getElementById('bs-meta');
  const countLbl = document.getElementById('bs-count');
  const prevBtn = document.getElementById('bs-prev');
  const nextBtn = document.getElementById('bs-next');
  const inspectBtn = document.getElementById('bs-inspect');
  const quickGrid = document.getElementById('bs-gallery-grid');

  const N = items.length;
  const COPIES = 3;
  const TOTAL = N * COPIES;
  const els = [];

  for (let v = 0; v < TOTAL; v++) {
    const idx = v % N;
    const item = items[idx];
    const el = document.createElement('div');
    el.className = 'bs-item';
    el.innerHTML = `
      <div class="bs-spine" role="button" tabindex="-1" aria-label="Show ${esc(item.title)}">
        <img class="bs-spine-thumb" src="${esc(item.src)}" alt="" loading="eager" />
        <span class="bs-spine-name">${esc(item.title)}</span>
        <span class="bs-spine-idx">${esc(item.id)}</span>
      </div>
      <div class="bs-cover" data-cursor="FULL" role="button" tabindex="-1" aria-label="Inspect ${esc(item.title)} fullscreen">
        <div class="bs-cover-inner">
          <img src="${esc(item.src)}" alt="${esc(item.title)}" loading="eager" />
        </div>
      </div>
    `;
    stage.appendChild(el);

    const obj = { el, v, idx, hover: 0, hTarget: 0 };
    el.addEventListener('pointerenter', () => { obj.hTarget = 1; });
    el.addEventListener('pointerleave', () => { obj.hTarget = 0; });
    el.addEventListener('click', () => {
      if (didDrag) return;
      const r = wrapRel(v - s);
      if (Math.abs(r) < 0.36) {
        openModal(idx);
      } else {
        targetS = s + r;
        syncMeta(Math.sign(r) || 1);
      }
    });
    els.push(obj);
  }

  let H = 460;
  let W_COVER = 580;
  let WS = 58;
  let GAP = 14;

  function measure() {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;height:var(--shelf-print-h);visibility:hidden;pointer-events:none;';
    document.body.appendChild(probe);
    H = Math.max(220, probe.getBoundingClientRect().height || 440);
    probe.remove();

    // Generous 4:3 large-format museum print so the photo is crystal-clear & commanding!
    W_COVER = Math.min(window.innerWidth * 0.76, H * 1.32);
    WS = Math.max(42, H * 0.135);
    GAP = Math.max(10, H * 0.032);
    if (window.innerWidth < 580) {
      W_COVER = window.innerWidth * 0.74;
      H = W_COVER * 0.86;
      WS = 38;
      GAP = 8;
    }

    stage.style.setProperty('--bs-h', `${H}px`);
    stage.style.setProperty('--bs-w', `${W_COVER}px`);
    stage.style.setProperty('--bs-ws', `${WS}px`);
  }
  measure();
  window.addEventListener('resize', measure, { passive: true });

  const wrapRel = (d) => (((d + TOTAL / 2) % TOTAL) + TOTAL) % TOTAL - TOTAL / 2;
  const smoothstep = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
  const B = (r) => (Math.abs(r) < 1 ? (r + Math.sin(Math.PI * r) / Math.PI) * 0.5 : r > 0 ? 0.5 : -0.5);

  let s = N;
  let targetS = N;
  let activeIdx = 0;
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let tX = 0;
  let tY = 0;

  const tabs = Array.from(tabsWrap.querySelectorAll('.bs-tab'));
  function setTab(world) {
    const active = tabs.find((t) => t.dataset.world === world) || tabs[0];
    tabs.forEach((t) => {
      const isA = t === active;
      t.classList.toggle('active', isA);
      t.setAttribute('aria-selected', String(isA));
    });
    if (tabInd && active) {
      tabInd.style.width = `${active.offsetWidth}px`;
      tabInd.style.transform = `translateX(${active.offsetLeft}px)`;
    }
  }
  setTab(items[0].world);
  setTimeout(() => setTab(items[activeIdx].world), 140);

  function swapText(parent, htmlTag, text, dir, extraClass = '') {
    if (!parent) return;
    const target = htmlTag ? parent.querySelector(htmlTag) || parent : parent;
    const prev = Array.from(target.querySelectorAll('.bs-slide-txt'));
    const next = document.createElement('span');
    next.className = `bs-slide-txt ${extraClass}`.trim();
    next.textContent = text;
    next.style.position = 'relative';
    target.appendChild(next);

    if (prefersReduced || prev.length === 0) {
      prev.forEach((p) => p.remove());
      return;
    }
    prev.forEach((old) => {
      old.style.position = 'absolute';
      old.style.left = '0';
      old.style.right = '0';
      old.animate(
        [{ transform: 'translateY(0%)' }, { transform: `translateY(${-dir * 108}%)` }],
        { duration: 520, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'forwards' }
      ).onfinish = () => old.remove();
    });
    next.animate(
      [{ transform: `translateY(${dir * 108}%)` }, { transform: 'translateY(0%)' }],
      { duration: 540, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', fill: 'both' }
    );
  }

  function syncMeta(dir = 1) {
    const idx = ((Math.round(targetS) % N) + N) % N;
    if (idx === activeIdx) return;
    activeIdx = idx;
    const it = items[idx];
    if (countLbl) countLbl.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    swapText(titleWrap, 'h1', it.title, dir);
    swapText(metaWrap, null, it.honestMeta, dir, 'is-meta');
    setTab(it.world);
  }

  function jumpToIdx(idx) {
    const curIdx = ((Math.round(targetS) % N) + N) % N;
    let diff = idx - curIdx;
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;
    targetS += diff;
    syncMeta(diff >= 0 ? 1 : -1);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const f = items.findIndex((it) => it.world === tab.dataset.world);
      if (f !== -1) jumpToIdx(f);
    });
  });

  prevBtn?.addEventListener('click', () => { targetS = Math.round(targetS) - 1; syncMeta(-1); });
  nextBtn?.addEventListener('click', () => { targetS = Math.round(targetS) + 1; syncMeta(1); });
  inspectBtn?.addEventListener('click', () => openModal(activeIdx));

  // Quick Sheet index cards jump straight to print on shelf
  if (quickGrid) {
    quickGrid.innerHTML = items.map((it, i) => `
      <button type="button" class="bs-g-card" data-jump="${i}" data-cursor="FOCUS">
        <img src="${esc(it.src)}" alt="${esc(it.title)}" loading="lazy" />
        <div class="bs-g-meta">${esc(it.id)} · ${esc(it.honestMeta)}</div>
        <h3 class="bs-g-title">${esc(it.title)}</h3>
      </button>
    `).join('');
    quickGrid.querySelectorAll('[data-jump]').forEach((b) => {
      b.addEventListener('click', () => {
        jumpToIdx(Number(b.dataset.jump));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  // Drag / Swipe / Keys
  let dragging = false;
  let didDrag = false;
  let startX = 0;
  let startS = 0;

  wrap.addEventListener('pointerdown', (e) => {
    dragging = true;
    didDrag = false;
    startX = e.clientX;
    startS = targetS;
  });
  window.addEventListener('pointermove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 6) didDrag = true;
    targetS = startS - dx / Math.max(160, W_COVER * 0.65);
  }, { passive: true });
  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (didDrag) {
      const dir = targetS > s ? 1 : -1;
      targetS = Math.round(targetS);
      syncMeta(dir);
      setTimeout(() => { didDrag = false; }, 40);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (document.body.classList.contains('modal-open')) return;
    if (e.key === 'ArrowRight') { targetS = Math.round(targetS) + 1; syncMeta(1); }
    if (e.key === 'ArrowLeft') { targetS = Math.round(targetS) - 1; syncMeta(-1); }
  });

  // Main 60fps loop — clean flat-to-front turn (NO ugly rotated dark box sides!)
  let lastT = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    if (finePointer && !prefersReduced && cur.el) {
      const ck = 1 - Math.exp(-16 * dt);
      cur.x += (cur.tx - cur.x) * ck;
      cur.y += (cur.ty - cur.y) * ck;
      cur.el.style.transform = `translate3d(${cur.x}px, ${cur.y}px, 0)`;
    }

    const sk = prefersReduced ? 1 : 1 - Math.exp(-8.5 * dt);
    s += (targetS - s) * sk;

    const rect = wrap.getBoundingClientRect();
    const cy = rect.top + rect.height / 2;
    const onCover = finePointer && !prefersReduced &&
      Math.abs(mx - window.innerWidth / 2) < W_COVER * 0.5 &&
      Math.abs(my - cy) < H * 0.5 && Math.abs(targetS - s) < 0.35;

    const tYGoal = onCover ? ((mx - window.innerWidth / 2) / (W_COVER * 0.5)) * 7 : 0;
    const tXGoal = onCover ? -((my - cy) / (H * 0.5)) * 4.5 : 0;
    const tk = 1 - Math.exp(-7 * dt);
    tY += (tYGoal - tY) * tk;
    tX += (tXGoal - tX) * tk;

    const halfW = window.innerWidth * 0.5 + W_COVER * 0.9;
    const hk = 1 - Math.exp(-12 * dt);

    for (let i = 0; i < els.length; i++) {
      const o = els[i];
      const r = wrapRel(o.v - s);
      const x = r * (WS + GAP) + (W_COVER - WS + GAP * 2.2) * B(r);

      if (Math.abs(x) > halfW) {
        o.el.style.visibility = 'hidden';
        continue;
      }
      o.el.style.visibility = 'visible';

      const open = smoothstep(Math.max(0, 1 - Math.abs(r)));
      const isSpine = Math.abs(r) > 0.45;
      o.hover += ((isSpine ? o.hTarget : 0) - o.hover) * hk;

      // Subtle clean turn between flat spine (0deg -> 90deg hidden) and straight crystal-clear cover (-90deg -> 0deg facing front)
      const spineEl = o.el.querySelector('.bs-spine');
      const coverEl = o.el.querySelector('.bs-cover');

      const zPush = open * 90;
      const yLift = -o.hover * 20;
      const fadeSpines = Math.max(0.32, 1 - Math.max(0, Math.abs(r) - 1.5) * 0.14);

      o.el.style.zIndex = String(Math.round(100 - Math.abs(r) * 5));
      o.el.style.opacity = String(open > 0.05 ? 1 : fadeSpines);
      o.el.classList.toggle('is-active', open > 0.85);

      const baseTransform = `translate3d(${x.toFixed(1)}px, ${yLift.toFixed(1)}px, ${zPush.toFixed(1)}px)`;
      o.el.style.transform = baseTransform;

      if (spineEl) {
        spineEl.style.transform = `rotateY(${(open * 90).toFixed(1)}deg)`;
        spineEl.style.opacity = String(Math.max(0, 1 - open * 1.4));
      }
      if (coverEl) {
        coverEl.style.transform = `rotateZ(${(-1.2 * open).toFixed(2)}deg) rotateX(${(tX * open).toFixed(2)}deg) rotateY(${(-90 + 90 * open + tY * open).toFixed(1)}deg)`;
        coverEl.style.opacity = String(Math.min(1, open * 1.4));
        coverEl.style.setProperty('--bs-shadow', (open * 0.48).toFixed(2));
      }
    }

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  /* 5. Fullscreen Lightbox Modal */
  const modal = document.getElementById('lightbox-modal');
  const mFrame = document.getElementById('modal-frame');
  const mCount = document.getElementById('modal-counter');
  const mTitle = document.getElementById('modal-title');
  const mCap = document.getElementById('modal-cap');
  const mRail = document.getElementById('modal-rail');
  const mClose = document.getElementById('modal-close');
  const mPrev = document.getElementById('modal-prev');
  const mNext = document.getElementById('modal-next');
  let mIdx = 0;

  function renderModal() {
    const it = items[mIdx];
    mCount.textContent = `PRINT ${String(mIdx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
    mTitle.textContent = it.title;
    mCap.textContent = `${it.honestMeta} — ${it.caption}`;
    mFrame.innerHTML = `<img src="${esc(it.src)}" alt="${esc(it.title)}" />`;
    mRail.innerHTML = items.map((_, i) => `<button type="button" class="modal-dot ${i === mIdx ? 'active' : ''}" data-md="${i}" aria-label="Print ${i + 1}"></button>`).join('');
    mRail.querySelectorAll('[data-md]').forEach((d) => d.addEventListener('click', () => { mIdx = Number(d.dataset.md); renderModal(); }));
  }

  function openModal(idx) {
    mIdx = idx;
    renderModal();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    mClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    mFrame.innerHTML = '';
  }

  mClose.addEventListener('click', closeModal);
  mPrev.addEventListener('click', () => { mIdx = (mIdx - 1 + N) % N; renderModal(); });
  mNext.addEventListener('click', () => { mIdx = (mIdx + 1) % N; renderModal(); });
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight') { mIdx = (mIdx + 1) % N; renderModal(); }
    if (e.key === 'ArrowLeft') { mIdx = (mIdx - 1 + N) % N; renderModal(); }
  });

  initLoader();
  initSafelight();
})();
