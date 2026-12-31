/**
 * EMP1R9 — Minimal Editorial Portfolio Logic
 * Smooth crossfades, clean lightbox carousel, video embeds, FAQ, and WhatsApp/Email inquiry.
 */
(function () {
  'use strict';

  const cfg = window.EMP1R9_CONFIG;
  if (!cfg) return;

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
     Header & Mobile Drawer
  ------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById('site-header');
    const menuBtn = document.getElementById('menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    const drawerIg = document.getElementById('drawer-ig');

    const updateHeader = () => {
      header?.classList.toggle('scrolled', window.scrollY > 48);
    };
    window.addEventListener('scroll', updateHeader, { passive: true });
    updateHeader();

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

    menuBtn?.addEventListener('click', () => {
      setDrawer(!drawer?.classList.contains('open'));
    });

    drawer?.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawer(false));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 760 && drawer?.classList.contains('open')) {
        setDrawer(false);
      }
    });
  }

  /* ------------------------------------------------------------------
     Serene Full-Bleed Hero Crossfade
  ------------------------------------------------------------------ */
  function initHero() {
    const media = document.getElementById('hero-media');
    const pager = document.getElementById('hero-pager');
    const kicker = document.getElementById('hero-kicker');
    const title = document.getElementById('hero-title');
    const sub = document.getElementById('hero-sub');

    if (kicker) kicker.textContent = cfg.hero.kicker;
    if (title) title.textContent = cfg.hero.title;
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

    const show = (next) => {
      active = (next + slides.length) % slides.length;
      imgs.forEach((im, i) => im.classList.toggle('active', i === active));
      dots.forEach((d, i) => d.classList.toggle('active', i === active));
    };

    const startAuto = () => {
      window.clearInterval(timer);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = window.setInterval(() => show(active + 1), 6500);
    };

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        show(Number(dot.dataset.dot));
        startAuto();
      });
    });

    if (slides.length > 1) startAuto();
  }

  /* ------------------------------------------------------------------
     Intro Statement & Featured Stories
  ------------------------------------------------------------------ */
  function initIntro() {
    const q = document.getElementById('intro-quote');
    const n = document.getElementById('intro-note');
    if (q) q.textContent = cfg.intro.quote;
    if (n) n.textContent = cfg.intro.note;
  }

  function initStories() {
    const grid = document.getElementById('stories-grid');
    if (!grid) return;

    grid.innerHTML = cfg.stories
      .map(
        (s, idx) => `
      <button type="button" class="story-card reveal" data-story="${idx}" aria-label="Open ${esc(s.title)} gallery">
        <div class="story-media">
          <img src="${esc(s.coverSrc)}" alt="${esc(s.title)}" loading="lazy" />
        </div>
        <div class="story-meta">
          <span>${esc(s.category)}</span>
          <span>${s.slides.length} Frames</span>
        </div>
        <h3 class="story-title">${esc(s.title)}</h3>
        <p class="story-desc">${esc(s.description)}</p>
        <span class="text-link">View Series</span>
      </button>`
      )
      .join('');

    grid.querySelectorAll('[data-story]').forEach((card) => {
      card.addEventListener('click', () => {
        const story = cfg.stories[Number(card.dataset.story)];
        if (!story) return;
        openModal(
          story.slides.map((sl) => ({ src: sl.src, title: sl.title, caption: sl.caption })),
          0
        );
      });
    });
  }

  /* ------------------------------------------------------------------
     Portfolio Filters & Clean Gallery Grid
  ------------------------------------------------------------------ */
  function initPortfolio() {
    const bar = document.getElementById('filter-bar');
    const grid = document.getElementById('portfolio-grid');
    if (!grid) return;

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

    grid.querySelectorAll('[data-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(
          cfg.portfolio.map((p) => ({ src: p.src, title: p.title, caption: p.caption })),
          Number(btn.dataset.idx)
        );
      });
    });

    bar?.querySelectorAll('.filter-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const f = tab.dataset.filter;
        bar.querySelectorAll('.filter-tab').forEach((t) => {
          const active = t === tab;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });
        grid.querySelectorAll('.port-card').forEach((card) => {
          const show = f === 'all' || card.dataset.cat === f;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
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

      sec.querySelectorAll('[data-sec]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const f = cfg.films.secondary[Number(btn.dataset.sec)];
          openModal([{ mode: 'video', title: f.title, caption: f.caption, posterSrc: f.posterSrc, videoSrc: f.videoSrc }], 0);
        });
      });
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

      reels.querySelectorAll('[data-reel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const r = cfg.reels[Number(btn.dataset.reel)];
          openModal(
            [
              {
                mode: 'video',
                title: r.title,
                caption: `${r.tag} reel.`,
                posterSrc: r.posterSrc,
                videoSrc: r.videoSrc,
                instagramUrl: r.instagramUrl
              }
            ],
            0
          );
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     About, FAQ & Inquiry Form
  ------------------------------------------------------------------ */
  function initAboutAndFaq() {
    const photo = document.getElementById('about-photo');
    const paras = document.getElementById('about-paragraphs');
    const fName = document.getElementById('founder-name');
    const fRole = document.getElementById('founder-role');
    const aboutIg = document.getElementById('about-ig');
    const faqList = document.getElementById('faq-list');

    if (photo) photo.src = cfg.about.portraitSrc;
    if (fName) fName.textContent = cfg.about.founderName;
    if (fRole) fRole.textContent = cfg.about.founderRole;
    if (paras) paras.innerHTML = cfg.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    if (aboutIg) {
      aboutIg.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a class="text-link" href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)}</a>`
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
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)} — ${esc(ig.label)}</a>`
        )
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
     Lightbox / Carousel / Video Modal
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
        ? items
            .map(
              (_, i) =>
                `<button type="button" class="modal-dot ${i === idx ? 'active' : ''}" data-md="${i}" aria-label="Slide ${i + 1}"></button>`
            )
            .join('')
        : '';
      mDots.querySelectorAll('[data-md]').forEach((d) => {
        d.addEventListener('click', () => {
          idx = Number(d.dataset.md);
          renderModal();
        });
      });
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
    document.body.classList.remove('modal-open');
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
    if (Math.abs(dx) > 48) {
      idx = (idx + (dx < 0 ? 1 : -1) + items.length) % items.length;
      renderModal();
    }
  }, { passive: true });
  document.addEventListener('keydown', (e) => {
    if (!modal?.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight' && items.length > 1) { idx = (idx + 1) % items.length; renderModal(); }
    if (e.key === 'ArrowLeft' && items.length > 1) { idx = (idx - 1 + items.length) % items.length; renderModal(); }
  });

  /* Subtle Scroll Reveal */
  function initReveals() {
    const els = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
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
      { threshold: 0.1 }
    );
    els.forEach((e) => io.observe(e));
  }

  initHeader();
  initHero();
  initIntro();
  initStories();
  initPortfolio();
  initFilms();
  initAboutAndFaq();
  initInquiry();
  initReveals();
})();
