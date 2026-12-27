# EMP1R9 — Photography & Films Portfolio Website

A luxury, responsive portfolio website for **EMP1R9** (`@emp1r9.in` & `@emp1r9`), designed with a hybrid **obsidian cinema + warm ivory editorial** aesthetic, bespoke **`E19` / `EMP1R9` SVG logo suite**, multi-slide Instagram carousel lightboxes, films & vertical reels player, booking process, FAQ, and WhatsApp-ready inquiry form.

## Quick Customization (No Coding Needed)

All text, contact details, and media paths live in **one file**: [`js/site-config.js`](js/site-config.js).

### 1. Update Client Details
Open `js/site-config.js` and edit:
- `brand.city` — e.g. `"Mumbai, India"`
- `contact.whatsappNumber` — digits only with country code, e.g. `"919876543210"`
- `contact.whatsappDisplay` — formatted number shown on the page
- `contact.email` — studio email address
- `about.founderName`, `about.paragraphs`, and `testimonials`

### 2. Swap in Real Instagram Photos, Carousels & Videos
1. Export your favorite posts, carousel slides, and reels from `@emp1r9.in` and `@emp1r9`.
2. Drop them into the matching folder inside `media/`:
   - `media/hero/` — hero background image(s) or short MP4 reel
   - `media/stories/` — carousel story cover images & slide images
   - `media/portfolio/` — weddings, editorial & event stills
   - `media/films/` — widescreen film posters / MP4 files
   - `media/reels/` — vertical `9:16` reel posters / MP4 files
   - `media/about/` — founder / studio portrait
3. Paste each relative path into the matching `src`, `coverSrc`, `posterSrc`, or `videoSrc` field in `js/site-config.js` (YouTube & Vimeo URLs also work automatically for films).
4. Commit and push to GitHub — GitHub Pages updates the live site automatically.

## Logo Suite & Brand Kit
Open [`brand-kit.html`](brand-kit.html) (also linked in the site footer) to review and download every `EMP1R9` vector SVG logo variant (`assets/brand/`).
