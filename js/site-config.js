/**
 * ============================================================================
 * EMP1R9 — CENTRAL SITE & MEDIA CONFIGURATION
 * ============================================================================
 * Every headline, contact detail, photo path, carousel slide, film, and reel
 * lives right here. Replace any image/video path with real exports from
 * @emp1r9.in or @emp1r9 dropped inside `media/`.
 * ============================================================================
 */

window.EMP1R9_CONFIG = {
  brand: {
    name: "EMP1R9",
    city: "India",
    coverage: "Available for destination commissions worldwide",
    year: "2026"
  },

  contact: {
    whatsappNumber: "917203043955",
    whatsappDisplay: "+91 72030 43955",
    email: "dhavalmayavanshi@gmail.com",
    instagram: [
      {
        handle: "@emp1r9.in",
        label: "EMP1R9 India · Weddings & Live Events",
        url: "https://www.instagram.com/emp1r9.in/"
      },
      {
        handle: "@emp1r9",
        label: "EMPIRE · Stories, Portraits & Cinema",
        url: "https://www.instagram.com/emp1r9/"
      }
    ]
  },

  /**
   * 3D Hero Archive Shelf — 8 signature proofs turned in 3D space.
   * `world` matches the tab filter: "weddings" | "her" | "scenes" | "faces"
   */
  shelf: [
    {
      id: "01",
      world: "weddings",
      title: "Udaipur Dusk Arches",
      meta: "Their Story · Portra 400",
      stock: "KODAK PORTRA 400 · 35MM",
      src: "media/hero/hero-01.jpg",
      caption: "Couple silhouetted beneath sandstone palace arches at blue-hour dusk."
    },
    {
      id: "02",
      world: "her",
      title: "Vermilion in Motion",
      meta: "Her · Golden Hour",
      stock: "LEICA M6 · 35MM F/1.4",
      src: "media/hero/hero-02.jpg",
      caption: "Sheer silk dupatta caught in shutter-drag wind across lime plaster."
    },
    {
      id: "03",
      world: "weddings",
      title: "Sparkler Exit",
      meta: "Their Story · Direct Flash",
      stock: "35MM FLASH · ISO 800",
      src: "media/stories/story-01-their-story.jpg",
      caption: "Unscripted night laughter framed through a corridor of warm sparklers."
    },
    {
      id: "04",
      world: "her",
      title: "Window Chiaroscuro",
      meta: "Her · Medium Format",
      stock: "HASSELBLAD · PORTRA 400",
      src: "media/stories/story-02-her.jpg",
      caption: "Quiet heirloom portrait shaped by a single timber heritage window."
    },
    {
      id: "05",
      world: "scenes",
      title: "Rain-Washed Stepwell",
      meta: "Scenes · Blue Hour",
      stock: "CINESTILL 800T · 50MM",
      src: "media/stories/story-03-scenes.jpg",
      caption: "Wet stone reflections and brass diyas holding stillness after monsoon dusk."
    },
    {
      id: "06",
      world: "faces",
      title: "Backstage Haze",
      meta: "Faces · Silver Gelatin",
      stock: "ILFORD HP5 400 · PUSH +1",
      src: "media/stories/story-04-faces.jpg",
      caption: "Raw backstage laughter pushed a stop for unmistakable grain and grit."
    },
    {
      id: "07",
      world: "faces",
      title: "Venetian Shadow Study",
      meta: "Faces · Editorial",
      stock: "MEDIUM FORMAT B&W",
      src: "media/portfolio/edt-01-mono.jpg",
      caption: "Geometric afternoon shadows carved across raw handloom silk."
    },
    {
      id: "08",
      world: "scenes",
      title: "Crimson Stage Beams",
      meta: "Scenes · Live Concert",
      stock: "CINESTILL 800T · 28MM",
      src: "media/portfolio/evt-01-stage.jpg",
      caption: "Tungsten and vermilion halation slicing through late-night Mumbai haze."
    }
  ],

  /**
   * Scroll-illuminated manifesto (words fill dim ash -> luminous bone on scroll).
   * Surround italic vermilion key words with *asterisks*.
   */
  manifesto: {
    statement:
      "We do not chase perfection or stiff poses. We wait for the *honest* pause, the *raw* laugh, and the light that turns memory into *timeless* cinema.",
    note:
      "Bringing together @emp1r9.in and @emp1r9 under one roof — Dhaval Mayavanshi photographs multi-day Indian weddings, editorial portraits, live concerts, and atmospheric films across India and worldwide."
  },

  /**
   * Four Alternating Magazine Chapters (multi-slide carousels)
   */
  stories: [
    {
      num: "01",
      id: "STORY-01",
      category: "Weddings & Pre-Weddings",
      location: "Destination · India",
      title: "Their <em>Story</em>",
      excerpt:
        "Intimate couple narratives and multi-day celebrations — unscripted emotion, heritage architecture, and quiet glances held in warm analog light.",
      coverSrc: "media/stories/story-01-their-story.jpg",
      back1: "media/hero/hero-01.jpg",
      back2: "media/portfolio/wed-01-mandap.jpg",
      slides: [
        { id: "01·A", src: "media/stories/story-01-their-story.jpg", title: "Their Story — Sparkler Exit", caption: "Direct on-camera flash · Reception night" },
        { id: "01·B", src: "media/hero/hero-01.jpg", title: "Their Story — Dusk Arches", caption: "Udaipur courtyard silhouette · Portra 400" },
        { id: "01·C", src: "media/portfolio/wed-01-mandap.jpg", title: "Their Story — The Mandap", caption: "Twilight marigold canopy over reflection pool" },
        { id: "01·D", src: "media/portfolio/wed-02-detail.jpg", title: "Their Story — Held Hands", caption: "Henna, antique silk & deep crimson velvet" }
      ]
    },
    {
      num: "02",
      id: "STORY-02",
      category: "Bridal & Editorial",
      location: "Natural Light & Heritage",
      title: "<em>Her</em>",
      excerpt:
        "Expressive bridal portraiture and poised fashion studies — sunlit silhouettes, tactile textiles, and unhurried stillness.",
      coverSrc: "media/stories/story-02-her.jpg",
      back1: "media/hero/hero-02.jpg",
      back2: "media/portfolio/wed-02-detail.jpg",
      slides: [
        { id: "02·A", src: "media/stories/story-02-her.jpg", title: "Her — Window Study", caption: "Natural chiaroscuro beside carved wood shutters" },
        { id: "02·B", src: "media/hero/hero-02.jpg", title: "Her — Vermilion Veil", caption: "Shutter-drag motion in golden hour shaft" },
        { id: "02·C", src: "media/portfolio/wed-02-detail.jpg", title: "Her — Heirloom Detail", caption: "Late-afternoon dust-mote study on silk & velvet" }
      ]
    },
    {
      num: "03",
      id: "STORY-03",
      category: "Travel & Atmosphere",
      location: "After Rain & Dusk",
      title: "<em>Scenes</em>",
      excerpt:
        "Quiet courtyards, brass lamp reflections, desert highways, and the fleeting stillness between the main events.",
      coverSrc: "media/stories/story-03-scenes.jpg",
      back1: "media/films/film-01-showreel.jpg",
      back2: "media/portfolio/scn-01-diyas.jpg",
      slides: [
        { id: "03·A", src: "media/stories/story-03-scenes.jpg", title: "Scenes — Stepwell Blue Hour", caption: "Wet Rajasthani stone lit by brass diyas" },
        { id: "03·B", src: "media/films/film-01-showreel.jpg", title: "Scenes — Desert Escape", caption: "Vintage open-top run through Jaipur twilight dust" },
        { id: "03·C", src: "media/portfolio/scn-01-diyas.jpg", title: "Scenes — Colonnade Walk", caption: "Solitary figure crossing quiet arches" }
      ]
    },
    {
      num: "04",
      id: "STORY-04",
      category: "Portraits & Live Events",
      location: "Raw & Unposed",
      title: "<em>Faces</em>",
      excerpt:
        "Character-driven portraits, silver-gelatin backstage grins, and high-voltage concert rooms shot up close without asking anyone to freeze.",
      coverSrc: "media/stories/story-04-faces.jpg",
      back1: "media/portfolio/edt-01-mono.jpg",
      back2: "media/portfolio/evt-01-stage.jpg",
      slides: [
        { id: "04·A", src: "media/stories/story-04-faces.jpg", title: "Faces — Backstage HP5", caption: "Raw silver-gelatin portrait in side spotlight" },
        { id: "04·B", src: "media/portfolio/edt-01-mono.jpg", title: "Faces — Blind Shadows", caption: "Sculpted diagonal sunlight on raw concrete" },
        { id: "04·C", src: "media/portfolio/evt-01-stage.jpg", title: "Faces — Live Pulse", caption: "Mumbai indie stage washed in vermilion halation" }
      ]
    }
  ],

  /**
   * Filterable 35mm Contact Sheet / Open Spread Archive (9 frames)
   * Visitors can Mark any frame with red wax pencil to attach to their Call Sheet!
   */
  portfolio: [
    {
      id: "01A",
      category: "weddings",
      categoryLabel: "Weddings",
      stock: "PORTRA 400",
      title: "Twilight Mandap Pool",
      src: "media/portfolio/wed-01-mandap.jpg",
      caption: "Open-air ceremony framed in marigolds and brass reflections."
    },
    {
      id: "02A",
      category: "editorial",
      categoryLabel: "Editorial",
      stock: "ILFORD HP5",
      title: "Concrete & Venetian Light",
      src: "media/portfolio/edt-01-mono.jpg",
      caption: "Monochrome high-fashion study shot in natural afternoon hard light."
    },
    {
      id: "03A",
      category: "events",
      categoryLabel: "Events",
      stock: "CINESTILL 800T",
      title: "Vermilion Spotlight",
      src: "media/portfolio/evt-01-stage.jpg",
      caption: "Live Mumbai concert haze cutting through tungsten beams."
    },
    {
      id: "04A",
      category: "weddings",
      categoryLabel: "Weddings",
      stock: "PORTRA 400",
      title: "Silk, Henna & Velvet",
      src: "media/portfolio/wed-02-detail.jpg",
      caption: "Intimate ceremony hands detail bathed in late-afternoon sun."
    },
    {
      id: "05A",
      category: "editorial",
      categoryLabel: "Editorial",
      stock: "PORTRA 800",
      title: "Monsoon Stepwell Diyas",
      src: "media/portfolio/scn-01-diyas.jpg",
      caption: "Atmospheric blue-hour detail along wet carved sandstone."
    },
    {
      id: "06A",
      category: "events",
      categoryLabel: "Events",
      stock: "ILFORD HP5",
      title: "Green Room Encore",
      src: "media/portfolio/evt-02-backstage.jpg",
      caption: "Unposed artist portrait minutes before stepping back on stage."
    },
    {
      id: "07A",
      category: "weddings",
      categoryLabel: "Weddings",
      stock: "PORTRA 400",
      title: "Udaipur Courtyard Arch",
      src: "media/portfolio/wed-03-arch.jpg",
      caption: "Lantern-lit heritage arch framing a quiet post-ceremony breath."
    },
    {
      id: "08A",
      category: "editorial",
      categoryLabel: "Editorial",
      stock: "HASSELBLAD 120",
      title: "Quiet Window Grace",
      src: "media/stories/story-02-her.jpg",
      caption: "Soft chiaroscuro portrait study inside an old heritage home."
    },
    {
      id: "09A",
      category: "events",
      categoryLabel: "Events",
      stock: "CINESTILL 800T",
      title: "Sparkler Corridor",
      src: "media/stories/story-01-their-story.jpg",
      caption: "Raw reception exit movement captured on direct flash."
    }
  ],

  /**
   * Screening Room — Anamorphic widescreen films & hanging 9:16 Reels
   */
  films: {
    featured: {
      id: "FILM-01",
      title: "Soul, Rhythm & Vermilion Dust",
      timecode: "TC 00:00:00:00 — 00:03:45:12",
      description:
        "2026 Director's Showreel — weddings, open-road twilight runs, raw sound design, and live stage electricity. Paste any MP4 path, YouTube URL, or Vimeo URL in site-config.js to play straight in the theater.",
      posterSrc: "media/films/film-01-showreel.jpg",
      videoSrc: ""
    },
    secondary: [
      {
        id: "FILM-02",
        title: "Destination Wedding Trailer",
        duration: "02:30",
        posterSrc: "media/films/film-02-mandap.jpg",
        videoSrc: "",
        caption: "Wedding film slot — drop an MP4 into media/films/ or paste a YouTube/Vimeo link."
      },
      {
        id: "FILM-03",
        title: "Concert & Aftermovie Cut",
        duration: "01:45",
        posterSrc: "media/films/film-03-concert.jpg",
        videoSrc: "",
        caption: "Live music & event aftermovie slot — supports MP4, YouTube, or Vimeo."
      }
    ]
  },

  reels: [
    {
      id: "REEL-01",
      tag: "Sangeet · 9:16",
      title: "Slow-Shutter Spin",
      posterSrc: "media/reels/reel-01-sangeet.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9.in/"
    },
    {
      id: "REEL-02",
      tag: "Studio · 9:16",
      title: "Red Curtain Shadow",
      posterSrc: "media/reels/reel-02-studio.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9/"
    },
    {
      id: "REEL-03",
      tag: "Live · 9:16",
      title: "Stage Pulse Cut",
      posterSrc: "media/reels/reel-03-stage.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9.in/"
    },
    {
      id: "REEL-04",
      tag: "Editorial · 9:16",
      title: "Golden Hour Veil",
      posterSrc: "media/reels/reel-04-veil.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9/"
    }
  ],

  about: {
    founderName: "Dhaval Mayavanshi",
    founderRole: "Founder & Creative Director · EMP1R9 (EMPIRE)",
    paragraphs: [
      "EMP1R9 is built on one stubborn rule: photograph how it actually felt, not how a checklist says it should look.",
      "Working unobtrusively across multi-day Indian weddings, intimate portrait rooms, and loud late-night concert pits, Dhaval brings a calm 35mm documentary eye — letting real shadows, candid motion, and quiet pauses carry every frame."
    ]
  },

  process: [
    {
      num: "01",
      title: "Date & Brief",
      desc: "Send your dates, venue, and any shortlisted proof frames straight via the Call Sheet or WhatsApp."
    },
    {
      num: "02",
      title: "Direction Call",
      desc: "We align on light, pacing, event schedule, team footprint, and build a custom commission proposal."
    },
    {
      num: "03",
      title: "On Location",
      desc: "Quiet documentary coverage blended with effortless editorial direction — never hijacking your day."
    },
    {
      num: "04",
      title: "Archive Delivery",
      desc: "Hand-graded high-resolution stills, vertical social cuts, and full-length films delivered online."
    }
  ],

  faqs: [
    {
      q: "Do you travel across India and internationally?",
      a: "Yes. EMP1R9 is based in India and travels nationwide and worldwide for destination weddings, pre-weddings, editorial campaigns, and live concerts. Travel and stay logistics are clearly outlined in every proposal."
    },
    {
      q: "Can we commission photography and cinema together?",
      a: "Absolutely. Our stills and film crew shoot under one shared visual direction so your photographs, highlight film, and vertical 9:16 reels feel like pieces of the exact same world."
    },
    {
      q: "How early should we lock our wedding dates?",
      a: "Peak Indian wedding dates typically reserve 4 to 9 months in advance. For editorial shoots, portraits, and concerts, drop a message anytime for live availability."
    },
    {
      q: "How do @emp1r9.in and @emp1r9 relate?",
      a: "Both Instagram handles belong to Dhaval Mayavanshi and the EMP1R9 studio — this website unifies the strongest weddings, portraits, atmospheric scenes, and films from both worlds."
    },
    {
      q: "How is investment / pricing structured?",
      a: "Every brief is quoted individually around coverage days, city, crew size, film deliverables, and print albums. Send your Call Sheet above to receive a tailored quote on WhatsApp or email."
    }
  ]
};
