/**
 * EMP1R9 — Fine-Art Editorial Monograph Logic
 * Serene opening veil, top reading hairline, asymmetrical story spreads,
 * shareable full-page Story Reader (#story/<slug>), Gallery / Hover-Preview Index,
 * subtle scroll parallax, zoom lightbox, films modal, FAQ, and WhatsApp/Email/Copy inquiry.
 */
(function () {
  'use strict';

  const cfg = window.EMP1R9_CONFIG;
  if (!cfg) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const esc = (s = '') =>
    String(s)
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
     Quiet Linen Opening Veil (no counters, fast & serene)
  ------------------------------------------------------------------ */
  function initOpeningVeil() {
    const veil = document.getElementById('opening-veil');
    if (!veil || prefersReduced) {
      veil?.classList.add('is-done');
      document.body.classList.add('is-entered');
      return;
    }
    window.setTimeout(() => {
      veil.classList.add('is-leaving');
      document.body.classList.add('is-entered');
      window.setTimeout(() => veil.classList.add('is-done'), 800);
    }, 680);
  }

  /* ------------------------------------------------------------------
     Header, Reading Progress Hairline & Mobile Drawer
  ------------------------------------------------------------------ */
  function initChrome() {
    const header = document.getElementById('site-header');
    const rail = document.getElementById('scroll-rail-fill');
    const menuBtn = document.getElementById('menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const drawerIg = document.getElementById('drawer-ig');

    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 48);
      if (rail) {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        rail.style.transform = `scaleX(${Math.min(1, y / docH).toFixed(4)})`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (drawerIg) {
      drawerIg.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)}</a>`
        )
        .join(' &nbsp;·&nbsp; ');
    }

    const setDrawer = (open) => {
      menuBtn?.classList.toggle('open', open);
      menuBtn?.setAttribute('aria-expanded', String(open));
      drawer?.classList.toggle('open', open);
      drawer?.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('modal-open', open);
    };

    menuBtn?.addEventListener('click', () => setDrawer(!drawer?.classList.contains('open')));
    drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760 && drawer?.classList.contains('open')) setDrawer(false);
    });
  }

  /* ------------------------------------------------------------------
     Serene Full-Bleed Hero
  ------------------------------------------------------------------ */
  function initHero() {
    const media = document.getElementById('hero-media');
    const pager = document.getElementById('hero-pager');
    const counter = document.getElementById('hero-counter');
    const kicker = document.getElementById('hero-kicker');
    const title = document.getElementById('hero-title');
    const sub = document.getElementById('hero-sub');

    if (kicker) kicker.textContent = cfg.hero.kicker;
    if (title) title.innerHTML = cfg.hero.titleHtml;
    if (sub) sub.textContent = cfg.hero.subtitle;

    const slides = cfg.hero.slides || [];
    if (!media || slides.length === 0) return;

    media.innerHTML = slides
      .map(
        (s, i) =>
          `<img class="hero-slide ${i === 0 ? 'active' : ''}" src="${esc(s.src)}" alt="${esc(s.alt || 'EMP1R9')}" />`
      )
      .join('');

    const imgs = Array.from(media.querySelectorAll('.hero-slide'));
    let active = 0;
    let timer = null;

    if (pager && slides.length > 1) {
      pager.innerHTML = slides
        .map(
          (_, i) =>
            `<button type="button" class="hero-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="Show slide ${i + 1}"></button>`
        )
        .join('');
    }
    const dots = pager ? Array.from(pager.querySelectorAll('.hero-dot')) : [];

    const setSlide = (next) => {
      active = (next + slides.length) % slides.length;
      imgs.forEach((im, i) => im.classList.toggle('active', i === active));
      dots.forEach((d, i) => d.classList.toggle('active', i === active));
      if (counter) {
        counter.textContent = `${String(active + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      }
    };

    const restart = () => {
      window.clearInterval(timer);
      if (prefersReduced) return;
      timer = window.setInterval(() => {
        if (!document.body.classList.contains('modal-open')) setSlide(active + 1);
      }, 6800);
    };

    dots.forEach((d) =>
      d.addEventListener('click', () => {
        setSlide(Number(d.dataset.dot));
        restart();
      })
    );

    if (slides.length > 1) restart();
  }

  /* ------------------------------------------------------------------
     Intro Statement & Editorial Triad
  ------------------------------------------------------------------ */
  function initIntro() {
    const q = document.getElementById('intro-quote');
    const n = document.getElementById('intro-note');
    const p = document.getElementById('pillars-row');
    if (q) q.innerHTML = cfg.intro.quoteHtml;
    if (n) n.textContent = cfg.intro.note;
    if (p) {
      p.innerHTML = cfg.intro.pillars
        .map(
          (pl) => `
        <div>
          <div class="pillar-roman">${esc(pl.roman)}</div>
          <h3 class="pillar-title">${esc(pl.title)}</h3>
          <p class="pillar-desc">${esc(pl.desc)}</p>
        </div>`
        )
        .join('');
    }
  }

  /* ------------------------------------------------------------------
     Asymmetrical Editorial Stories + Full-Page Story Reader
  ------------------------------------------------------------------ */
  function renderStoryCard(s, idx, variant, offset) {
    const ratio = variant === 'wide' ? 'ratio-wide' : 'ratio-tall';
    const frameCount = s.blocks.reduce((acc, b) => {
      if (b.type === 'pair') return acc + b.items.length;
      if (b.type === 'full' || b.type === 'wide') return acc + 1;
      return acc;
    }, 0);
    return `
      <button type="button" class="story-card reveal ${offset ? 'is-offset' : ''}" data-open-story="${idx}" aria-label="Read ${esc(s.title)} story">
        <div class="story-media ${ratio}">
          <img src="${esc(s.coverSrc)}" alt="${esc(s.title)}" loading="lazy" />
        </div>
        <div class="story-meta">
          <span>${esc(s.category)} · ${esc(s.location)}</span>
          <span>${frameCount} Frames</span>
        </div>
        <h3 class="story-title">${esc(s.title)}</h3>
        <p class="story-desc">${esc(s.description)}</p>
        <span class="text-link">Read Story</span>
      </button>`;
  }

  function initStories() {
    const wrap = document.getElementById('editorial-stories');
    if (!wrap) return;

    const list = cfg.stories || [];
    const rows = [];
    for (let i = 0; i < list.length; i += 2) {
      const reversed = (i / 2) % 2 === 1;
      const a = list[i];
      const b = list[i + 1];
      if (b) {
        rows.push(`
          <div class="ed-row ${reversed ? 'is-reversed' : ''}">
            ${renderStoryCard(a, i, reversed ? 'tall' : 'wide', reversed)}
            ${renderStoryCard(b, i + 1, reversed ? 'wide' : 'tall', !reversed)}
          </div>`);
      } else {
        rows.push(`<div class="ed-row">${renderStoryCard(a, i, 'wide', false)}</div>`);
      }
    }
    wrap.innerHTML = rows.join('');

    wrap.querySelectorAll('[data-open-story]').forEach((btn) => {
      btn.addEventListener('click', () => openStoryReader(Number(btn.dataset.openStory), true));
    });
  }

  const reader = document.getElementById('story-reader');
  const srMeta = document.getElementById('sr-bar-meta');
  const srKicker = document.getElementById('sr-kicker');
  const srTitle = document.getElementById('sr-title');
  const srSub = document.getElementById('sr-sub');
  const srFlow = document.getElementById('sr-flow');
  const srClose = document.getElementById('sr-close');
  const srNextBtn = document.getElementById('sr-next-btn');
  const srNextTitle = document.getElementById('sr-next-title');

  let currentStoryIdx = 0;

  function openStoryReader(index, pushHash = false) {
    const list = cfg.stories || [];
    const st = list[index];
    if (!st || !reader) return;

    currentStoryIdx = index;
    srMeta.textContent = `${st.category} · ${st.location}`;
    srKicker.textContent = `${st.category} · ${st.location}`;
    srTitle.textContent = st.title;
    srSub.textContent = st.description;

    // Collect all image slides in this story so clicking any photo zooms into the lightbox!
    const storyPhotos = [];
    srFlow.innerHTML = st.blocks
      .map((block) => {
        if (block.type === 'quote') {
          return `<blockquote class="sr-quote">${esc(block.text)}</blockquote>`;
        }
        if (block.type === 'pair') {
          const imgsHtml = block.items
            .map((it) => {
              const pIdx = storyPhotos.length;
              storyPhotos.push({ src: it.src, title: st.title, caption: it.caption || '' });
              return `<figure style="margin:0;"><img src="${esc(it.src)}" alt="${esc(it.caption || st.title)}" data-sr-zoom="${pIdx}" loading="lazy" />${it.caption ? `<figcaption class="sr-caption">${esc(it.caption)}</figcaption>` : ''}</figure>`;
            })
            .join('');
          return `<div class="sr-block-pair">${imgsHtml}</div>`;
        }
        const pIdx = storyPhotos.length;
        storyPhotos.push({ src: block.src, title: st.title, caption: block.caption || '' });
        const cls = block.type === 'wide' ? 'sr-block-wide' : 'sr-block-full';
        return `<figure class="${cls}" style="margin-inline:auto;margin-block:0;"><img src="${esc(block.src)}" alt="${esc(block.caption || st.title)}" data-sr-zoom="${pIdx}" loading="lazy" />${block.caption ? `<figcaption class="sr-caption">${esc(block.caption)}</figcaption>` : ''}</figure>`;
      })
      .join('');

    srFlow.querySelectorAll('[data-sr-zoom]').forEach((img) => {
      img.addEventListener('click', () => openModal(storyPhotos, Number(img.dataset.srZoom)));
    });

    const nextIdx = (index + 1) % list.length;
    srNextTitle.textContent = list[nextIdx].title;
    srNextBtn.onclick = () => openStoryReader(nextIdx, true);

    reader.scrollTop = 0;
    reader.classList.add('open');
    reader.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    srClose?.focus();

    if (pushHash) {
      history.replaceState(null, '', `#story/${st.slug}`);
    }
  }

  function closeStoryReader() {
    if (!reader?.classList.contains('open')) return;
    reader.classList.remove('open');
    reader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (window.location.hash.startsWith('#story/')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  srClose?.addEventListener('click', closeStoryReader);

  // Open direct shareable story URL on load (#story/their-story)
  function checkInitialHash() {
    const hash = window.location.hash;
    if (hash.startsWith('#story/')) {
      const slug = hash.replace('#story/', '').trim();
      const idx = (cfg.stories || []).findIndex((s) => s.slug === slug);
      if (idx !== -1) openStoryReader(idx, false);
    }
  }

  /* ------------------------------------------------------------------
     Selected Works — Asymmetrical Gallery + Hover-Preview Index
  ------------------------------------------------------------------ */
  function initPortfolio() {
    const bar = document.getElementById('filter-bar');
    const grid = document.getElementById('portfolio-grid');
    const indexEl = document.getElementById('portfolio-index');
    const btnGallery = document.getElementById('mode-gallery');
    const btnIndex = document.getElementById('mode-index');
    const preview = document.getElementById('hover-preview');
    const previewImg = document.getElementById('hover-preview-img');
    if (!grid || !indexEl) return;

    const tabs = [
      ['all', 'All'],
      ['weddings', 'Weddings & Pre-Weddings'],
      ['editorial', 'Editorial & Portraits'],
      ['events', 'Events & Concerts']
    ];

    if (bar) {
      bar.innerHTML = tabs
        .map(
          ([key, label], i) =>
            `<button type="button" class="filter-tab ${i === 0 ? 'active' : ''}" data-filter="${key}" role="tab" aria-selected="${i === 0}">${label}</button>`
        )
        .join('');
    }

    const modalList = cfg.portfolio.map((p) => ({ src: p.src, title: p.title, caption: p.caption }));

    // Gallery markup
    grid.innerHTML = cfg.portfolio
      .map(
        (item, idx) => `
      <button type="button" class="port-card reveal" data-cat="${esc(item.category)}" data-idx="${idx}" aria-label="View ${esc(item.title)}">
        <div class="port-media">
          <img src="${esc(item.src)}" alt="${esc(item.title)}" loading="lazy" />
        </div>
        <div class="port-caption">
          <span class="port-title">${esc(item.title)}</span>
          <span class="port-tag">${esc(item.categoryLabel)}</span>
        </div>
      </button>`
      )
      .join('');

    // Editorial Index markup
    indexEl.innerHTML = cfg.portfolio
      .map(
        (item, idx) => `
      <button type="button" class="idx-row" data-cat="${esc(item.category)}" data-idx="${idx}" data-preview="${esc(item.src)}">
        <span class="idx-num">${String(idx + 1).padStart(2, '0')}</span>
        <span class="idx-title">${esc(item.title)}</span>
        <span class="idx-cat">${esc(item.categoryLabel)}</span>
        <span class="idx-arrow" aria-hidden="true">→</span>
      </button>`
      )
      .join('');

    grid.querySelectorAll('[data-idx]').forEach((b) =>
      b.addEventListener('click', () => openModal(modalList, Number(b.dataset.idx)))
    );
    indexEl.querySelectorAll('[data-idx]').forEach((b) =>
      b.addEventListener('click', () => openModal(modalList, Number(b.dataset.idx)))
    );

    // Smooth floating preview image on desktop hover over Index rows
    if (finePointer && preview && previewImg) {
      let px = 0;
      let py = 0;
      let tx = 0;
      let ty = 0;
      let rafId = null;

      const animatePreview = () => {
        px += (tx - px) * 0.16;
        py += (ty - py) * 0.16;
        preview.style.left = `${px}px`;
        preview.style.top = `${py}px`;
        if (preview.classList.contains('show')) {
          rafId = requestAnimationFrame(animatePreview);
        } else {
          rafId = null;
        }
      };

      indexEl.addEventListener('pointermove', (e) => {
        tx = e.clientX + 18;
        ty = e.clientY;
        if (!rafId && preview.classList.contains('show')) {
          px = tx;
          py = ty;
          rafId = requestAnimationFrame(animatePreview);
        }
      });

      indexEl.querySelectorAll('.idx-row').forEach((row) => {
        row.addEventListener('pointerenter', () => {
          previewImg.src = row.dataset.preview;
          preview.classList.add('show');
          if (!rafId) rafId = requestAnimationFrame(animatePreview);
        });
      });

      indexEl.addEventListener('pointerleave', () => {
        preview.classList.remove('show');
      });
    }

    // Category filter applies to both Gallery & Index simultaneously
    bar?.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const f = tab.dataset.filter;
        bar.querySelectorAll('.filter-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        [...grid.querySelectorAll('.port-card'), ...indexEl.querySelectorAll('.idx-row')].forEach((el) => {
          el.classList.toggle('is-hidden', f !== 'all' && el.dataset.cat !== f);
        });
      });
    });

    // View mode toggle (Gallery <-> Index)
    const setMode = (mode) => {
      const isIdx = mode === 'index';
      grid.style.display = isIdx ? 'none' : 'grid';
      indexEl.classList.toggle('is-hidden', !isIdx);
      btnGallery?.classList.toggle('active', !isIdx);
      btnIndex?.classList.toggle('active', isIdx);
      btnGallery?.setAttribute('aria-pressed', String(!isIdx));
      btnIndex?.setAttribute('aria-pressed', String(isIdx));
      preview?.classList.remove('show');
    };
    btnGallery?.addEventListener('click', () => setMode('gallery'));
    btnIndex?.addEventListener('click', () => setMode('index'));
  }

  /* ------------------------------------------------------------------
     Films & Reels
  ------------------------------------------------------------------ */
  const playIcon = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;

  function initFilms() {
    const feat = document.getElementById('featured-film');
    const sec = document.getElementById('secondary-films');
    const reels = document.getElementById('reels-grid');

    if (feat && cfg.films.featured) {
      const f = cfg.films.featured;
      feat.innerHTML = `
        <button type="button" class="film-btn ratio-16-9" id="feat-film-btn" aria-label="Play ${esc(f.title)}">
          <img src="${esc(f.posterSrc)}" alt="${esc(f.title)}" loading="lazy" />
          <span class="play-circle" aria-hidden="true">${playIcon}</span>
        </button>
        <div>
          <p class="label">${esc(f.duration)}</p>
          <h3 class="film-info-title">${esc(f.title)}</h3>
          <p class="film-info-desc">${esc(f.description)}</p>
          <button type="button" class="btn btn-light" id="feat-film-cta">Watch Film</button>
        </div>`;

      const openFeat = () =>
        openModal([{ mode: 'video', title: f.title, caption: f.description, posterSrc: f.posterSrc, videoSrc: f.videoSrc }], 0);
      document.getElementById('feat-film-btn')?.addEventListener('click', openFeat);
      document.getElementById('feat-film-cta')?.addEventListener('click', openFeat);
    }

    if (sec) {
      sec.innerHTML = (cfg.films.secondary || [])
        .map(
          (f, i) => `
        <button type="button" data-sec="${i}" aria-label="Play ${esc(f.title)}">
          <div class="film-btn ratio-16-9">
            <img src="${esc(f.posterSrc)}" alt="${esc(f.title)}" loading="lazy" />
            <span class="play-circle sm" aria-hidden="true">${playIcon}</span>
          </div>
          <div class="sec-film-meta">
            <h4 class="sec-film-title">${esc(f.title)}</h4>
            <span class="sec-film-dur">${esc(f.duration)}</span>
          </div>
        </button>`
        )
        .join('');
      sec.querySelectorAll('[data-sec]').forEach((b) =>
        b.addEventListener('click', () => {
          const f = cfg.films.secondary[Number(b.dataset.sec)];
          openModal([{ mode: 'video', title: f.title, caption: f.caption, posterSrc: f.posterSrc, videoSrc: f.videoSrc }], 0);
        })
      );
    }

    if (reels) {
      reels.innerHTML = (cfg.reels || [])
        .map(
          (r, i) => `
        <button type="button" class="reel-card" data-reel="${i}" aria-label="Preview ${esc(r.title)}">
          <div class="film-btn ratio-9-16">
            <img src="${esc(r.posterSrc)}" alt="${esc(r.title)}" loading="lazy" />
            <span class="play-circle sm" aria-hidden="true">${playIcon}</span>
          </div>
          <div class="reel-meta">
            <div class="reel-tag">${esc(r.tag)}</div>
            <div class="reel-title">${esc(r.title)}</div>
          </div>
        </button>`
        )
        .join('');
      reels.querySelectorAll('[data-reel]').forEach((b) =>
        b.addEventListener('click', () => {
          const r = cfg.reels[Number(b.dataset.reel)];
          openModal(
            [{ mode: 'video', title: r.title, caption: `${r.tag} reel.`, posterSrc: r.posterSrc, videoSrc: r.videoSrc, instagramUrl: r.instagramUrl }],
            0
          );
        })
      );
    }
  }

  /* ------------------------------------------------------------------
     About, Roman-Numeral Process & FAQ
  ------------------------------------------------------------------ */
  function initAboutAndFaq() {
    const photo = document.getElementById('about-photo');
    const paras = document.getElementById('about-paragraphs');
    const fName = document.getElementById('founder-name');
    const fRole = document.getElementById('founder-role');
    const aboutIg = document.getElementById('about-ig');
    const procGrid = document.getElementById('process-grid');
    const faqList = document.getElementById('faq-list');

    if (photo) photo.src = cfg.about.portraitSrc;
    if (fName) fName.textContent = cfg.about.founderName;
    if (fRole) fRole.textContent = cfg.about.founderRole;
    if (paras) paras.innerHTML = cfg.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    if (aboutIg) {
      aboutIg.innerHTML = cfg.contact.instagram
        .map((ig) => `<a class="text-link" href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)}</a>`)
        .join('');
    }
    if (procGrid) {
      procGrid.innerHTML = cfg.process
        .map(
          (p) => `
        <div>
          <div class="proc-num">${esc(p.roman)}</div>
          <h3 class="proc-title">${esc(p.title)}</h3>
          <p class="proc-desc">${esc(p.desc)}</p>
        </div>`
        )
        .join('');
    }
    if (faqList) {
      faqList.innerHTML = cfg.faqs
        .map(
          (item, idx) => `
        <div class="faq-item ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-q" aria-expanded="${idx === 0}" aria-controls="faq-a-${idx}">
            <span>${esc(item.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-a" id="faq-a-${idx}">
            <div class="faq-a-inner"><p>${esc(item.a)}</p></div>
          </div>
        </div>`
        )
        .join('');
      faqList.querySelectorAll('.faq-q').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const wasOpen = item.classList.contains('open');
          faqList.querySelectorAll('.faq-item').forEach((el) => {
            el.classList.remove('open');
            el.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
          });
          if (!wasOpen) {
            item.classList.add('open');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     Inquiry Form (WhatsApp + Prefilled Email + Copy Brief)
  ------------------------------------------------------------------ */
  function initInquiry() {
    const phoneEl = document.getElementById('contact-phone');
    const emailEl = document.getElementById('contact-email');
    const cityEl = document.getElementById('contact-city');
    const bookingEl = document.getElementById('booking-note');
    const footerIg = document.getElementById('footer-ig');
    const yearEl = document.getElementById('footer-year');

    const cleanPhone = String(cfg.contact.whatsappNumber || '').replace(/\D/g, '');
    if (bookingEl) bookingEl.textContent = cfg.contact.bookingNote;
    if (cityEl) cityEl.textContent = `${cfg.brand.city} · Worldwide`;
    if (yearEl) yearEl.textContent = cfg.brand.year;
    if (phoneEl) {
      phoneEl.innerHTML = `<a href="https://wa.me/${cleanPhone}" target="_blank" rel="noopener noreferrer">${esc(cfg.contact.whatsappDisplay)}</a>`;
    }
    if (emailEl) {
      emailEl.innerHTML = `<a href="mailto:${cfg.contact.email}">${esc(cfg.contact.email)}</a>`;
    }
    if (footerIg) {
      footerIg.innerHTML = cfg.contact.instagram
        .map((ig) => `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)} — ${esc(ig.label)}</a>`)
        .join('');
    }

    const form = document.getElementById('inquiry-form');
    const status = document.getElementById('form-status');
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      const name = form.querySelector('#inq-name').value.trim();
      const phone = form.querySelector('#inq-phone').value.trim();
      const email = form.querySelector('#inq-email').value.trim();
      const service = form.querySelector('#inq-service').value;
      const dates = form.querySelector('#inq-dates').value.trim();
      const location = form.querySelector('#inq-location').value.trim();
      const message = form.querySelector('#inq-message').value.trim();

      setErr('err-name', name.length < 2 ? 'Please enter your name.' : '');
      setErr('err-phone', phone.length < 7 ? 'Please enter a valid phone number.' : '');
      setErr('err-email', email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Please enter a valid email.' : '');
      setErr('err-service', !service ? 'Please select a service.' : '');
      if (!valid) return;

      const summary = [
        'EMP1R9 Inquiry',
        `Name: ${name}`,
        `WhatsApp / Phone: ${phone}`,
        email ? `Email: ${email}` : null,
        `Service: ${service}`,
        dates ? `Date(s): ${dates}` : null,
        location ? `City / Venue: ${location}` : null,
        message ? `Details: ${message}` : null
      ]
        .filter(Boolean)
        .join('\n');

      const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(summary)}`;
      const mailUrl = `mailto:${cfg.contact.email}?subject=${encodeURIComponent('EMP1R9 Inquiry — ' + name)}&body=${encodeURIComponent(summary)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');

      if (status) {
        status.innerHTML = `
          <div>Your inquiry is ready. If WhatsApp did not open automatically, choose an option below:</div>
          <div class="status-actions">
            <a class="text-link" href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
            <a class="text-link" href="${mailUrl}">Send via Email</a>
            <button type="button" class="status-copy-btn" id="copy-brief-btn">Copy Message</button>
          </div>`;
        status.classList.add('show');
        document.getElementById('copy-brief-btn')?.addEventListener('click', async () => {
          const btn = document.getElementById('copy-brief-btn');
          try {
            await navigator.clipboard.writeText(summary);
            if (btn) btn.textContent = 'Copied';
          } catch (_) {
            if (btn) btn.textContent = 'Select & Copy';
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     Clean Zoom Lightbox & Video Modal
  ------------------------------------------------------------------ */
  const modal = document.getElementById('lightbox-modal');
  const mMedia = document.getElementById('modal-media');
  const mCounter = document.getElementById('modal-counter');
  const mTitle = document.getElementById('modal-title');
  const mCap = document.getElementById('modal-caption');
  const mDots = document.getElementById('modal-dots');
  const mPrev = document.getElementById('modal-prev');
  const mNext = document.getElementById('modal-next');
  const mClose = document.getElementById('modal-close');

  let items = [];
  let idx = 0;
  let lastFocus = null;
  let touchX = 0;

  function parseVideo(url) {
    if (!url || !url.trim()) return null;
    const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
    if (yt) return { type: 'iframe', src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0` };
    const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vm) return { type: 'iframe', src: `https://player.vimeo.com/video/${vm[1]}?autoplay=1` };
    return { type: 'video', src: url.trim() };
  }

  function renderModal() {
    const it = items[idx];
    if (!it) return;
    const multi = items.length > 1;
    mPrev.style.display = multi ? 'grid' : 'none';
    mNext.style.display = multi ? 'grid' : 'none';
    mCounter.textContent = multi
      ? `${String(idx + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`
      : 'PREVIEW';
    mTitle.textContent = it.title || '';
    mCap.innerHTML = it.instagramUrl
      ? `${esc(it.caption || '')}<a href="${safeHref(it.instagramUrl)}" target="_blank" rel="noopener noreferrer">View on Instagram</a>`
      : esc(it.caption || '');

    if (it.mode === 'video') {
      const embed = parseVideo(it.videoSrc);
      if (embed?.type === 'iframe') {
        mMedia.innerHTML = `<iframe src="${embed.src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(it.title)}"></iframe>`;
      } else if (embed?.type === 'video') {
        mMedia.innerHTML = `<video src="${esc(embed.src)}" controls autoplay playsinline poster="${esc(it.posterSrc || '')}"></video>`;
      } else {
        mMedia.innerHTML = `<img src="${esc(it.posterSrc)}" alt="${esc(it.title)}" />`;
      }
    } else {
      mMedia.innerHTML = `<img src="${esc(it.src)}" alt="${esc(it.title)}" />`;
    }

    if (mDots) {
      mDots.innerHTML = multi
        ? items.map((_, i) => `<button type="button" class="modal-dot ${i === idx ? 'active' : ''}" data-md="${i}" aria-label="Slide ${i + 1}"></button>`).join('')
        : '';
      mDots.querySelectorAll('[data-md]').forEach((d) =>
        d.addEventListener('click', () => { idx = Number(d.dataset.md); renderModal(); })
      );
    }
  }

  function openModal(list, start = 0) {
    lastFocus = document.activeElement;
    items = list;
    idx = start;
    renderModal();
    modal?.classList.add('open');
    modal?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    mClose?.focus();
  }

  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    if (!reader?.classList.contains('open')) {
      document.body.classList.remove('modal-open');
    }
    if (mMedia) mMedia.innerHTML = '';
    lastFocus?.focus?.();
  }

  mClose?.addEventListener('click', closeModal);
  mPrev?.addEventListener('click', () => { idx = (idx - 1 + items.length) % items.length; renderModal(); });
  mNext?.addEventListener('click', () => { idx = (idx + 1) % items.length; renderModal(); });
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  modal?.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  modal?.addEventListener('touchend', (e) => {
    if (items.length <= 1) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) { idx = (idx + (dx < 0 ? 1 : -1) + items.length) % items.length; renderModal(); }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (modal?.classList.contains('open')) {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight' && items.length > 1) { idx = (idx + 1) % items.length; renderModal(); }
      if (e.key === 'ArrowLeft' && items.length > 1) { idx = (idx - 1 + items.length) % items.length; renderModal(); }
      return;
    }
    if (reader?.classList.contains('open') && e.key === 'Escape') {
      closeStoryReader();
    }
  });

  /* Subtle Scroll Reveals */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (prefersReduced || !('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
  }

  initOpeningVeil();
  initChrome();
  initHero();
  initIntro();
  initStories();
  initPortfolio();
  initFilms();
  initAboutAndFaq();
  initInquiry();
  initReveals();
  checkInitialHash();
})();
