/**
 * EMP1R9 — Interactive Portfolio, Carousel Lightbox, Film Player & Inquiry Logic
 * Reads all content, contact details, and swap-ready media paths from window.EMP1R9_CONFIG.
 */
(function () {
  'use strict';

  const cfg = window.EMP1R9_CONFIG;
  if (!cfg) return;

  const esc = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const safeHref = (url = '') => {
    const trimmed = String(url).trim();
    if (/^(https?:\/\/|mailto:|tel:|#)/i.test(trimmed)) return trimmed;
    return '#';
  };

  function isRealMedia(src) {
    return typeof src === 'string' && src.trim().length > 0;
  }

  function renderMediaSlot({
    id = 'SLOT',
    src = '',
    alt = 'EMP1R9 frame',
    aspect = 'aspect-4-5',
    tone = 'light',
    label = 'Swap with IG photo',
    ratioText = '',
    hint = ''
  }) {
    const toneClass = tone === 'dark' ? 'tone-dark' : '';
    const monogramPath =
      tone === 'dark'
        ? 'assets/brand/emp1r9-monogram-gold.svg'
        : 'assets/brand/emp1r9-monogram-obsidian.svg';

    if (isRealMedia(src)) {
      return `
        <div class="media-slot ${aspect} ${toneClass}">
          <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" />
        </div>`;
    }

    return `
      <div class="media-slot ${aspect} ${toneClass} is-empty" role="img" aria-label="${esc(alt)} — swap-ready slot ${esc(id)}">
        <div class="slot-plate">
          <div class="slot-top">
            <span>${esc(id)}</span>
            <span>${esc(ratioText)}</span>
          </div>
          <div class="slot-center">
            <img src="${monogramPath}" alt="" aria-hidden="true" />
            <span class="slot-center-label">${esc(label)}</span>
          </div>
          <div class="slot-bottom">
            <span>Ready for IG Media</span>
            <span>${esc(hint ? hint.split('/').pop() : 'site-config.js')}</span>
          </div>
        </div>
      </div>`;
  }

  function parseVideoEmbed(rawUrl) {
    if (!isRealMedia(rawUrl)) return null;
    const url = rawUrl.trim();
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch) {
      return {
        type: 'iframe',
        src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`
      };
    }
    const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeoMatch) {
      return {
        type: 'iframe',
        src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`
      };
    }
    return { type: 'video', src: url };
  }

  /* ------------------------------------------------------------------
     1. Populate Hero
  ------------------------------------------------------------------ */
  function initHero() {
    const backdrop = document.getElementById('hero-backdrop');
    const kicker = document.getElementById('hero-kicker');
    const title = document.getElementById('hero-title');
    const subtitle = document.getElementById('hero-subtitle');
    const primaryCta = document.getElementById('hero-primary-cta');
    const secondaryCta = document.getElementById('hero-secondary-cta');
    const handlesEl = document.getElementById('hero-handles');
    const slotTag = document.getElementById('hero-slot-tag');

    if (kicker) kicker.textContent = cfg.hero.kicker;
    if (title) title.innerHTML = cfg.hero.titleHtml;
    if (subtitle) subtitle.textContent = cfg.hero.subtitle;
    if (primaryCta) primaryCta.textContent = cfg.hero.primaryCta;
    if (secondaryCta) secondaryCta.textContent = cfg.hero.secondaryCta;

    if (handlesEl) {
      handlesEl.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(ig.handle)}</a>`
        )
        .join('<span aria-hidden="true">·</span>');
    }

    if (backdrop) {
      const realSlides = (cfg.hero.slides || []).filter((s) => isRealMedia(s.src));
      if (isRealMedia(cfg.hero.videoSrc)) {
        backdrop.innerHTML = `<video class="hero-media-layer active" src="${esc(
          cfg.hero.videoSrc
        )}" autoplay muted loop playsinline></video>`;
        if (slotTag) slotTag.hidden = true;
      } else if (realSlides.length > 0) {
        backdrop.innerHTML = realSlides
          .map(
            (s, i) =>
              `<img class="hero-media-layer ${i === 0 ? 'active' : ''}" src="${esc(
                s.src
              )}" alt="${esc(s.alt || 'EMP1R9')}" />`
          )
          .join('');
        if (slotTag) slotTag.hidden = true;

        if (realSlides.length > 1) {
          let activeIdx = 0;
          const imgs = backdrop.querySelectorAll('.hero-media-layer');
          window.setInterval(() => {
            imgs[activeIdx].classList.remove('active');
            activeIdx = (activeIdx + 1) % imgs.length;
            imgs[activeIdx].classList.add('active');
          }, 5500);
        }
      }
    }
  }

  /* ------------------------------------------------------------------
     2. Manifesto
  ------------------------------------------------------------------ */
  function initManifesto() {
    const eyebrow = document.getElementById('manifesto-eyebrow');
    const heading = document.getElementById('manifesto-heading');
    const copy = document.getElementById('manifesto-paragraphs');
    const disc = document.getElementById('manifesto-disciplines');
    const left = document.getElementById('manifesto-left');
    const right = document.getElementById('manifesto-right');

    if (eyebrow) eyebrow.textContent = cfg.manifesto.eyebrow;
    if (heading) heading.innerHTML = cfg.manifesto.headingHtml;
    if (copy) {
      copy.innerHTML = cfg.manifesto.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    }
    if (disc) {
      disc.innerHTML = cfg.manifesto.disciplines.map((d) => `<span>${esc(d)}</span>`).join('');
    }
    const [p1, p2] = cfg.manifesto.sidePlates || [];
    if (left && p1) {
      left.innerHTML = renderMediaSlot({
        ...p1,
        tone: 'light',
        alt: p1.label
      });
    }
    if (right && p2) {
      right.innerHTML = renderMediaSlot({
        ...p2,
        tone: 'light',
        alt: p2.label
      });
    }
  }

  /* ------------------------------------------------------------------
     3. Curated Featured Stories (Multi-Slide Carousels)
  ------------------------------------------------------------------ */
  function initStories() {
    const grid = document.getElementById('stories-grid');
    if (!grid) return;

    grid.innerHTML = cfg.stories
      .map(
        (story, idx) => `
      <button type="button" class="story-card interactive-card reveal" data-story-index="${idx}" aria-label="Open ${esc(story.title)} carousel">
        <div class="story-media-wrap">
          <span class="story-carousel-badge">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
              <rect x="3" y="3" width="14" height="14"/>
              <path d="M7 21h14V7"/>
            </svg>
            ${story.slides.length} Slides
          </span>
          ${renderMediaSlot({
            id: story.id,
            src: story.coverSrc,
            alt: story.title,
            aspect: story.aspect || 'aspect-4-3',
            tone: 'light',
            label: story.title,
            ratioText: story.ratioText || '4:3 Landscape',
            hint: story.hint
          })}
        </div>
        <div class="story-meta">
          <span>${esc(story.category)}</span>
          <span>${esc(story.location)}</span>
        </div>
        <h3 class="story-title">${esc(story.title)}</h3>
        <p class="story-excerpt">${esc(story.excerpt)}</p>
        <span class="story-cta">View Story Carousel <span aria-hidden="true">→</span></span>
      </button>`
      )
      .join('');

    grid.querySelectorAll('.story-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.getAttribute('data-story-index'));
        openStoryModal(idx);
      });
    });
  }

  /* ------------------------------------------------------------------
     4. Filterable Portfolio Gallery
  ------------------------------------------------------------------ */
  let currentFilter = 'all';

  function initPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    const tabs = document.querySelectorAll('#portfolio-filters .filter-tab');
    if (!grid) return;

    grid.innerHTML = cfg.portfolio
      .map(
        (item, idx) => `
      <button type="button" class="portfolio-item interactive-card" data-category="${esc(
        item.category
      )}" data-portfolio-index="${idx}" aria-label="View ${esc(item.title)}">
        ${renderMediaSlot({
          id: item.id,
          src: item.src,
          alt: item.title,
          aspect: item.aspect || 'aspect-4-5',
          tone: 'light',
          label: item.title,
          ratioText: item.ratioText || '4:5',
          hint: `media/portfolio/${item.id.toLowerCase()}.jpg`
        })}
        <div class="portfolio-caption">
          <span class="portfolio-title">${esc(item.title)}</span>
          <span class="portfolio-tag">${esc(item.categoryLabel)}</span>
        </div>
      </button>`
      )
      .join('');

    grid.querySelectorAll('.portfolio-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const origIdx = Number(btn.getAttribute('data-portfolio-index'));
        openPortfolioModal(origIdx);
      });
    });

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        currentFilter = tab.getAttribute('data-filter') || 'all';
        tabs.forEach((t) => {
          const isActive = t === tab;
          t.classList.toggle('active', isActive);
          t.setAttribute('aria-selected', String(isActive));
        });
        grid.querySelectorAll('.portfolio-item').forEach((item) => {
          const match = currentFilter === 'all' || item.getAttribute('data-category') === currentFilter;
          item.classList.toggle('hidden', !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------
     5. Films & Vertical Reels Showcase
  ------------------------------------------------------------------ */
  const playIconSvg = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;

  function initFilmsAndReels() {
    const featWrap = document.getElementById('featured-film');
    const secGrid = document.getElementById('secondary-films');
    const reelsGrid = document.getElementById('reels-grid');

    if (featWrap && cfg.films.featured) {
      const f = cfg.films.featured;
      featWrap.innerHTML = `
        <button type="button" class="film-trigger interactive-card" id="open-featured-film" aria-label="Play ${esc(f.title)}">
          <span class="play-orb" aria-hidden="true">${playIconSvg}</span>
          ${renderMediaSlot({
            id: f.id,
            src: f.posterSrc,
            alt: f.title,
            aspect: 'aspect-16-9',
            tone: 'dark',
            label: f.title,
            ratioText: f.ratioText,
            hint: 'media/films/showreel.mp4'
          })}
        </button>
        <div>
          <p class="film-info-meta">${esc(f.meta)} · ${esc(f.duration)}</p>
          <h3 class="film-info-title">${esc(f.title)}</h3>
          <p class="film-info-desc">${esc(f.description)}</p>
          <button type="button" class="btn btn-outline-light" id="open-featured-film-btn">Preview Film Slot</button>
        </div>`;

      const openFeat = () =>
        openVideoModal({
          id: f.id,
          title: f.title,
          caption: f.description,
          posterSrc: f.posterSrc,
          videoSrc: f.videoSrc,
          aspect: 'aspect-16-9',
          ratioText: f.ratioText
        });
      document.getElementById('open-featured-film')?.addEventListener('click', openFeat);
      document.getElementById('open-featured-film-btn')?.addEventListener('click', openFeat);
    }

    if (secGrid) {
      secGrid.innerHTML = (cfg.films.secondary || [])
        .map(
          (film, idx) => `
        <button type="button" class="film-trigger interactive-card" data-sec-film="${idx}" aria-label="Play ${esc(film.title)}">
          <span class="play-orb sm" aria-hidden="true">${playIconSvg}</span>
          ${renderMediaSlot({
            id: film.id,
            src: film.posterSrc,
            alt: film.title,
            aspect: 'aspect-16-9',
            tone: 'dark',
            label: film.title,
            ratioText: film.ratioText,
            hint: `media/films/${film.id.toLowerCase()}.mp4`
          })}
          <div class="film-card-caption">
            <h4 class="film-card-title">${esc(film.title)}</h4>
            <span class="film-card-dur">${esc(film.duration)}</span>
          </div>
        </button>`
        )
        .join('');

      secGrid.querySelectorAll('[data-sec-film]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const film = cfg.films.secondary[Number(btn.getAttribute('data-sec-film'))];
          openVideoModal({
            id: film.id,
            title: film.title,
            caption: film.caption,
            posterSrc: film.posterSrc,
            videoSrc: film.videoSrc,
            aspect: 'aspect-16-9',
            ratioText: film.ratioText
          });
        });
      });
    }

    if (reelsGrid) {
      reelsGrid.innerHTML = (cfg.reels || [])
        .map(
          (reel, idx) => `
        <button type="button" class="reel-card interactive-card" data-reel-index="${idx}" aria-label="Preview reel ${esc(reel.title)}">
          <div class="film-trigger">
            <span class="play-orb sm" aria-hidden="true">${playIconSvg}</span>
            ${renderMediaSlot({
              id: reel.id,
              src: reel.posterSrc,
              alt: reel.title,
              aspect: 'aspect-9-16',
              tone: 'dark',
              label: reel.title,
              ratioText: '9:16 Reel',
              hint: `media/reels/${reel.id.toLowerCase()}.mp4`
            })}
          </div>
          <div class="reel-meta">
            <span class="reel-tag">${esc(reel.tag)}</span>
            <span class="reel-title">${esc(reel.title)}</span>
          </div>
        </button>`
        )
        .join('');

      reelsGrid.querySelectorAll('[data-reel-index]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const reel = cfg.reels[Number(btn.getAttribute('data-reel-index'))];
          openVideoModal({
            id: reel.id,
            title: reel.title,
            caption: `${reel.tag} — drop an MP4 into media/reels/ or open directly on Instagram.`,
            posterSrc: reel.posterSrc,
            videoSrc: reel.videoSrc,
            aspect: 'aspect-9-16',
            ratioText: '9:16 Vertical Reel',
            instagramUrl: reel.instagramUrl
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------
     6. About, Testimonials, Process & FAQ
  ------------------------------------------------------------------ */
  function initAbout() {
    const portrait = document.getElementById('about-portrait');
    const eyebrow = document.getElementById('about-eyebrow');
    const heading = document.getElementById('about-heading');
    const body = document.getElementById('about-paragraphs');
    const fName = document.getElementById('founder-name');
    const fRole = document.getElementById('founder-role');
    const pillars = document.getElementById('about-pillars');

    if (portrait) {
      portrait.innerHTML = renderMediaSlot({
        ...cfg.about.portrait,
        tone: 'light',
        alt: cfg.about.founderName
      });
    }
    if (eyebrow) eyebrow.textContent = cfg.about.eyebrow;
    if (heading) heading.innerHTML = cfg.about.headingHtml;
    if (body) body.innerHTML = cfg.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
    if (fName) fName.textContent = cfg.about.founderName;
    if (fRole) fRole.textContent = cfg.about.founderRole;
    if (pillars) {
      pillars.innerHTML = cfg.about.pillars
        .map(
          (pl) => `
        <div>
          <div class="pillar-num">${esc(pl.num)}</div>
          <h3 class="pillar-title">${esc(pl.title)}</h3>
          <p class="pillar-desc">${esc(pl.desc)}</p>
        </div>`
        )
        .join('');
    }
  }

  function initTestimonials() {
    const textEl = document.getElementById('quote-text');
    const authorEl = document.getElementById('quote-author');
    const ctxEl = document.getElementById('quote-context');
    const dotsEl = document.getElementById('quote-dots');
    const prevBtn = document.getElementById('quote-prev');
    const nextBtn = document.getElementById('quote-next');
    const items = cfg.testimonials || [];
    if (!textEl || items.length === 0) return;

    let idx = 0;

    function render() {
      const q = items[idx];
      textEl.style.opacity = '0';
      window.setTimeout(() => {
        textEl.textContent = `“${q.quote}”`;
        if (authorEl) authorEl.textContent = q.author;
        if (ctxEl) ctxEl.textContent = q.context;
        textEl.style.opacity = '1';
      }, 150);

      if (dotsEl) {
        dotsEl.innerHTML = items
          .map(
            (_, i) =>
              `<button type="button" class="quote-dot ${i === idx ? 'active' : ''}" aria-label="Show quote ${i + 1}" data-qdot="${i}"></button>`
          )
          .join('');
        dotsEl.querySelectorAll('[data-qdot]').forEach((dot) => {
          dot.addEventListener('click', () => {
            idx = Number(dot.getAttribute('data-qdot'));
            render();
          });
        });
      }
    }

    prevBtn?.addEventListener('click', () => {
      idx = (idx - 1 + items.length) % items.length;
      render();
    });
    nextBtn?.addEventListener('click', () => {
      idx = (idx + 1) % items.length;
      render();
    });

    render();
  }

  function initProcessAndFaq() {
    const procGrid = document.getElementById('process-grid');
    const faqList = document.getElementById('faq-list');

    if (procGrid) {
      procGrid.innerHTML = cfg.process
        .map(
          (step) => `
        <div class="process-step reveal">
          <div class="process-num">${esc(step.num)}</div>
          <h3>${esc(step.title)}</h3>
          <p>${esc(step.desc)}</p>
        </div>`
        )
        .join('');
    }

    if (faqList) {
      faqList.innerHTML = cfg.faqs
        .map(
          (faq, idx) => `
        <div class="faq-item ${idx === 0 ? 'open' : ''}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}" aria-controls="faq-panel-${idx}">
            <span>${esc(faq.q)}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
          <div class="faq-answer" id="faq-panel-${idx}">
            <div class="faq-answer-inner">
              <p>${esc(faq.a)}</p>
            </div>
          </div>
        </div>`
        )
        .join('');

      faqList.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const wasOpen = item.classList.contains('open');
          faqList.querySelectorAll('.faq-item').forEach((el) => {
            el.classList.remove('open');
            el.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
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
     7. Contact Details, WhatsApp FAB & Inquiry Form
  ------------------------------------------------------------------ */
  function initContact() {
    const cityEl = document.getElementById('contact-city');
    const phoneEl = document.getElementById('contact-phone');
    const emailEl = document.getElementById('contact-email');
    const igPair = document.getElementById('contact-ig-pair');
    const footerIg = document.getElementById('footer-ig-links');
    const drawerIg = document.getElementById('drawer-ig-links');
    const bookingEl = document.getElementById('booking-window');
    const fab = document.getElementById('whatsapp-fab');

    if (cityEl) cityEl.textContent = `${cfg.brand.city} · ${cfg.brand.coverage}`;
    if (bookingEl) bookingEl.textContent = cfg.contact.bookingWindow;

    const cleanPhone = String(cfg.contact.whatsappNumber || '').replace(/\D/g, '');
    if (phoneEl) {
      if (cleanPhone) {
        phoneEl.innerHTML = `<a href="https://wa.me/${cleanPhone}" target="_blank" rel="noopener noreferrer">${esc(
          cfg.contact.whatsappDisplay
        )}</a>`;
      } else {
        phoneEl.textContent = cfg.contact.whatsappDisplay;
      }
    }

    if (emailEl) {
      const email = cfg.contact.email || '';
      if (email && !email.includes('[')) {
        emailEl.innerHTML = `<a href="mailto:${esc(email)}">${esc(email)}</a>`;
      } else {
        emailEl.textContent = email;
      }
    }

    const igMarkup = cfg.contact.instagram
      .map(
        (ig) =>
          `<a class="ig-chip" href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(
            ig.handle
          )} <span aria-hidden="true">↗</span></a>`
      )
      .join('');
    if (igPair) igPair.innerHTML = igMarkup;

    if (footerIg) {
      footerIg.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(
              ig.handle
            )} — ${esc(ig.label)}</a>`
        )
        .join('');
    }
    if (drawerIg) {
      drawerIg.innerHTML = cfg.contact.instagram
        .map(
          (ig) =>
            `<a href="${safeHref(ig.url)}" target="_blank" rel="noopener noreferrer">${esc(
              ig.handle
            )} ↗</a>`
        )
        .join(' · ');
    }

    if (fab) {
      if (cleanPhone) {
        const pre = encodeURIComponent(
          `Hello EMP1R9! I'd love to check your availability for a photography/film shoot.`
        );
        fab.setAttribute('href', `https://wa.me/${cleanPhone}?text=${pre}`);
        fab.setAttribute('target', '_blank');
        fab.setAttribute('rel', 'noopener noreferrer');
      } else {
        fab.setAttribute('href', '#inquire');
      }
    }

    const form = document.getElementById('inquiry-form');
    const statusBox = document.getElementById('form-status');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = form.querySelector('#inq-name');
      const phone = form.querySelector('#inq-phone');
      const email = form.querySelector('#inq-email');
      const service = form.querySelector('#inq-service');
      const dates = form.querySelector('#inq-dates');
      const location = form.querySelector('#inq-location');
      const message = form.querySelector('#inq-message');

      const setErr = (id, msg) => {
        const el = document.getElementById(id);
        if (el) el.textContent = msg;
        if (msg) valid = false;
      };

      setErr('err-name', name.value.trim().length < 2 ? 'Please enter your name.' : '');
      setErr('err-phone', phone.value.trim().length < 7 ? 'Please enter a valid WhatsApp / phone number.' : '');
      setErr(
        'err-email',
        email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())
          ? 'Please enter a valid email address.'
          : ''
      );
      setErr('err-service', !service.value ? 'Please select a service.' : '');

      if (!valid) return;

      const summary = [
        `New EMP1R9 Inquiry`,
        `Name: ${name.value.trim()}`,
        `WhatsApp / Phone: ${phone.value.trim()}`,
        email.value.trim() ? `Email: ${email.value.trim()}` : null,
        `Service: ${service.value}`,
        dates.value.trim() ? `Date(s): ${dates.value.trim()}` : null,
        location.value.trim() ? `City / Venue: ${location.value.trim()}` : null,
        message.value.trim() ? `Story / Notes: ${message.value.trim()}` : null
      ]
        .filter(Boolean)
        .join('\n');

      if (cleanPhone) {
        const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(summary)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        statusBox.innerHTML = `<strong>Opening WhatsApp with your inquiry.</strong><br/>If it didn't open automatically, <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="color:var(--gold-soft);text-decoration:underline;">tap here to send on WhatsApp</a>.`;
        statusBox.classList.add('show');
      } else {
        statusBox.innerHTML = `
          <strong>Inquiry preview ready.</strong> Add the studio's WhatsApp number in <code>js/site-config.js</code> to send this directly to WhatsApp.
          <pre>${esc(summary)}</pre>
          <button type="button" class="btn btn-outline-light" id="copy-inquiry-btn" style="min-height:38px;padding:0.45rem 1.1rem;">Copy Inquiry</button>
        `;
        statusBox.classList.add('show');
        document.getElementById('copy-inquiry-btn')?.addEventListener('click', async () => {
          try {
            await navigator.clipboard.writeText(summary);
            const btn = document.getElementById('copy-inquiry-btn');
            if (btn) btn.textContent = 'Copied ✓';
          } catch (_) {
            /* Clipboard unavailable in some previews */
          }
        });
      }
    });
  }

  /* ------------------------------------------------------------------
     8. Unified Lightbox / Carousel / Video Modal
  ------------------------------------------------------------------ */
  const modal = document.getElementById('lightbox-modal');
  const modalFrame = document.getElementById('modal-media-frame');
  const modalCounter = document.getElementById('modal-counter');
  const modalTitle = document.getElementById('modal-title');
  const modalCaption = document.getElementById('modal-caption');
  const modalDots = document.getElementById('modal-dots');
  const modalPrev = document.getElementById('modal-prev');
  const modalNext = document.getElementById('modal-next');
  const modalClose = document.getElementById('modal-close');

  let modalItems = [];
  let modalIdx = 0;
  let lastFocused = null;
  let touchStartX = 0;

  function showModalSlide() {
    const item = modalItems[modalIdx];
    if (!item) return;

    const multi = modalItems.length > 1;
    modalPrev.style.display = multi ? 'grid' : 'none';
    modalNext.style.display = multi ? 'grid' : 'none';
    modalCounter.textContent = multi
      ? `${item.id || 'SLIDE'} · ${String(modalIdx + 1).padStart(2, '0')} / ${String(
          modalItems.length
        ).padStart(2, '0')}`
      : item.id || 'PREVIEW';

    modalTitle.textContent = item.title || '';
    modalCaption.innerHTML = item.instagramUrl
      ? `${esc(item.caption || '')} <a href="${safeHref(
          item.instagramUrl
        )}" target="_blank" rel="noopener noreferrer" style="color:var(--gold-soft);text-decoration:underline;margin-left:0.4rem;">View on Instagram ↗</a>`
      : esc(item.caption || '');

    if (item.mode === 'video') {
      const embed = parseVideoEmbed(item.videoSrc);
      if (embed?.type === 'iframe') {
        modalFrame.innerHTML = `<iframe src="${embed.src}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(item.title)}"></iframe>`;
      } else if (embed?.type === 'video') {
        modalFrame.innerHTML = `<div class="media-slot ${item.aspect || 'aspect-16-9'} tone-dark"><video src="${esc(
          embed.src
        )}" controls autoplay playsinline poster="${esc(item.posterSrc || '')}"></video></div>`;
      } else {
        modalFrame.innerHTML = renderMediaSlot({
          id: item.id,
          src: item.posterSrc,
          alt: item.title,
          aspect: item.aspect || 'aspect-16-9',
          tone: 'dark',
          label: `${item.title} — Add video URL or MP4 in site-config.js`,
          ratioText: item.ratioText || '16:9 Video',
          hint: item.aspect === 'aspect-9-16' ? 'media/reels/' : 'media/films/'
        });
      }
    } else {
      modalFrame.innerHTML = renderMediaSlot({
        id: item.id,
        src: item.src,
        alt: item.title,
        aspect: item.aspect || 'aspect-4-5',
        tone: 'dark',
        label: item.caption || item.title,
        ratioText: item.ratioText || '4:5',
        hint: 'media/stories/'
      });
    }

    if (modalDots) {
      modalDots.innerHTML = multi
        ? modalItems
            .map(
              (_, i) =>
                `<button type="button" class="modal-dot ${
                  i === modalIdx ? 'active' : ''
                }" aria-label="Go to slide ${i + 1}" data-mdot="${i}"></button>`
            )
            .join('')
        : '';
      modalDots.querySelectorAll('[data-mdot]').forEach((d) => {
        d.addEventListener('click', () => {
          modalIdx = Number(d.getAttribute('data-mdot'));
          showModalSlide();
        });
      });
    }
  }

  function openModal(items, startIndex = 0) {
    lastFocused = document.activeElement;
    modalItems = items;
    modalIdx = startIndex;
    showModalSlide();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalClose.focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    modalFrame.innerHTML = ''; // Stop video playback immediately
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function openStoryModal(storyIdx) {
    const story = cfg.stories[storyIdx];
    if (!story) return;
    openModal(
      story.slides.map((s) => ({
        mode: 'image',
        id: s.id,
        src: s.src,
        aspect: s.aspect || 'aspect-4-5',
        ratioText: s.ratioText || '4:5',
        title: story.title,
        caption: s.caption
      })),
      0
    );
  }

  function openPortfolioModal(originalIdx) {
    const filtered = cfg.portfolio
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => currentFilter === 'all' || item.category === currentFilter);
    const startIdx = Math.max(
      0,
      filtered.findIndex(({ idx }) => idx === originalIdx)
    );
    openModal(
      filtered.map(({ item }) => ({
        mode: 'image',
        id: item.id,
        src: item.src,
        aspect: item.aspect || 'aspect-4-5',
        ratioText: item.ratioText,
        title: `${item.title} · ${item.categoryLabel}`,
        caption: item.caption
      })),
      startIdx
    );
  }

  function openVideoModal(videoData) {
    openModal([{ mode: 'video', ...videoData }], 0);
  }

  modalClose?.addEventListener('click', closeModal);
  modalPrev?.addEventListener('click', () => {
    modalIdx = (modalIdx - 1 + modalItems.length) % modalItems.length;
    showModalSlide();
  });
  modalNext?.addEventListener('click', () => {
    modalIdx = (modalIdx + 1) % modalItems.length;
    showModalSlide();
  });
  modal?.addEventListener('click', (e) => {
    if (e.target === modal || e.target.id === 'modal-stage') closeModal();
  });
  modal?.addEventListener(
    'touchstart',
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );
  modal?.addEventListener(
    'touchend',
    (e) => {
      if (modalItems.length <= 1) return;
      const dx = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(dx) > 48) {
        modalIdx = dx < 0
          ? (modalIdx + 1) % modalItems.length
          : (modalIdx - 1 + modalItems.length) % modalItems.length;
        showModalSlide();
      }
    },
    { passive: true }
  );

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowRight' && modalItems.length > 1) {
      modalIdx = (modalIdx + 1) % modalItems.length;
      showModalSlide();
    }
    if (e.key === 'ArrowLeft' && modalItems.length > 1) {
      modalIdx = (modalIdx - 1 + modalItems.length) % modalItems.length;
      showModalSlide();
    }
  });

  /* ------------------------------------------------------------------
     9. Header Scroll, Mobile Drawer & Scroll Reveals
  ------------------------------------------------------------------ */
  function initNavigationAndReveals() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');

    const onScroll = () => {
      header?.classList.toggle('scrolled', window.scrollY > 42);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    function setDrawer(open) {
      toggle?.classList.toggle('open', open);
      toggle?.setAttribute('aria-expanded', String(open));
      drawer?.classList.toggle('open', open);
      drawer?.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('modal-open', open);
    }

    toggle?.addEventListener('click', () => {
      setDrawer(!drawer?.classList.contains('open'));
    });

    drawer?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('open')) setDrawer(false);
    });

    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }
  }

  /* Init everything */
  initHero();
  initManifesto();
  initStories();
  initPortfolio();
  initFilmsAndReels();
  initAbout();
  initTestimonials();
  initProcessAndFaq();
  initContact();
  initNavigationAndReveals();

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = cfg.brand.year || new Date().getFullYear();
})();
