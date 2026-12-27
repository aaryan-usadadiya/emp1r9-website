/**
 * ============================================================================
 * EMP1R9 — CENTRAL SITE & MEDIA CONFIGURATION
 * ============================================================================
 * HOW TO UPDATE THIS WEBSITE:
 * 1. Contact details: Replace the bracketed placeholder values in `contact`.
 * 2. Photos & Carousels: Drop exported Instagram files inside `media/...`
 *    and paste the file path into the matching `src` field below.
 *    Example: src: "media/portfolio/wedding-01.jpg"
 * 3. Videos & Reels: Paste an MP4 path ("media/reels/reel-01.mp4"),
 *    YouTube URL, or Vimeo URL into `videoSrc`.
 *
 * Leaving a `src` empty ("") automatically renders an architectural
 * swap-ready exhibition plate displaying its Slot ID & ideal aspect ratio.
 * ============================================================================
 */

window.EMP1R9_CONFIG = {
  brand: {
    name: "EMP1R9",
    displayTitle: "EMPIRE",
    tagline: "Weddings · Stories · Films",
    city: "India",
    coverage: "Available for destination commissions worldwide",
    year: "2026"
  },

  contact: {
    // Digits only with country code for wa.me link
    whatsappNumber: "917203043955",
    whatsappDisplay: "+91 72030 43955",
    email: "dhavalmayavanshi@gmail.com",
    bookingWindow: "Now booking 2027 & select 2026 dates",
    instagram: [
      {
        handle: "@emp1r9.in",
        label: "EMP1R9 India",
        url: "https://www.instagram.com/emp1r9.in/"
      },
      {
        handle: "@emp1r9",
        label: "EMPIRE · Weddings, Stories & Films",
        url: "https://www.instagram.com/emp1r9/"
      }
    ]
  },

  hero: {
    // Optional background video (e.g. "media/hero/showreel.mp4")
    videoSrc: "",
    // Optional rotating hero still frames (leave src empty to display cinema canvas)
    slides: [
      { id: "HERO-01", src: "", alt: "EMP1R9 signature frame" },
      { id: "HERO-02", src: "", alt: "EMP1R9 editorial frame" }
    ],
    kicker: "Weddings · Stories · Films",
    titleHtml: "Documenting <em>honest</em>, raw &amp; timeless stories.",
    subtitle:
      "By Dhaval Mayavanshi — crafting candid wedding narratives, expressive portraits, atmospheric scenes, and timeless films from India for destinations worldwide.",
    primaryCta: "Explore Portfolio",
    secondaryCta: "Check Availability"
  },

  manifesto: {
    eyebrow: "The Studio",
    headingHtml: "Honest, raw &amp;<br/><em>timeless</em> storytelling.",
    paragraphs: [
      "Guided by the spirit of EMPIRE, Dhaval Mayavanshi approaches every wedding, portrait, and live celebration with quiet observation — letting warmth, light, and unscripted emotion lead the frame.",
      "Every commission brings together the strongest visual stories from both worlds — @emp1r9.in and @emp1r9 — unified across stills, carousels, and cinema."
    ],
    disciplines: ["Weddings", "Stories", "Films", "Portraits & Scenes"],
    sidePlates: [
      {
        id: "INTRO-01",
        src: "",
        aspect: "aspect-3-4",
        label: "Signature portrait frame",
        ratioText: "3:4 Portrait",
        hint: "media/hero/intro-01.jpg"
      },
      {
        id: "INTRO-02",
        src: "",
        aspect: "aspect-3-4",
        label: "Candid moment frame",
        ratioText: "3:4 Portrait",
        hint: "media/hero/intro-02.jpg"
      }
    ]
  },

  /**
   * Curated Featured Stories — inspired by EMP1R9's real IG highlight worlds
   * (Their Story, Her, Scenes, Faces) and supports multi-slide carousels.
   */
  stories: [
    {
      id: "STORY-01",
      category: "Weddings & Pre-Weddings",
      location: "Destination · India",
      meta: "Carousel Story",
      title: "Their Story",
      excerpt:
        "Intimate couple narratives and multi-day celebrations — unscripted emotion, heritage architecture, and quiet glances held in warm light.",
      aspect: "aspect-4-3",
      coverSrc: "",
      ratioText: "4:3 Landscape",
      hint: "media/stories/story-01-cover.jpg",
      slides: [
        { id: "STORY-01·A", src: "", aspect: "aspect-4-3", ratioText: "4:3", caption: "Slide 1 — Establishing venue or portrait frame" },
        { id: "STORY-01·B", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 2 — Candid ceremony moment" },
        { id: "STORY-01·C", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 3 — Bridal & couple portrait" },
        { id: "STORY-01·D", src: "", aspect: "aspect-4-3", ratioText: "4:3", caption: "Slide 4 — Celebration & evening lights" }
      ]
    },
    {
      id: "STORY-02",
      category: "Bridal & Editorial",
      location: "On-Location & Heritage",
      meta: "Carousel Story",
      title: "Her",
      excerpt:
        "Expressive bridal portraiture and poised editorial frames — warm sunlit silhouettes, rich textures, and timeless grace.",
      aspect: "aspect-4-3",
      coverSrc: "",
      ratioText: "4:3 Landscape",
      hint: "media/stories/story-02-cover.jpg",
      slides: [
        { id: "STORY-02·A", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 1 — Key bridal or editorial portrait" },
        { id: "STORY-02·B", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 2 — Detail & movement" },
        { id: "STORY-02·C", src: "", aspect: "aspect-4-3", ratioText: "4:3", caption: "Slide 3 — Wide architectural frame" }
      ]
    },
    {
      id: "STORY-03",
      category: "Travel & Atmosphere",
      location: "Natural Light & Outdoors",
      meta: "Carousel Story",
      title: "Scenes",
      excerpt:
        "Quiet spaces, golden light, textures, and fleeting stillness between the big moments — where atmosphere tells its own story.",
      aspect: "aspect-4-3",
      coverSrc: "",
      ratioText: "4:3 Landscape",
      hint: "media/stories/story-03-cover.jpg",
      slides: [
        { id: "STORY-03·A", src: "", aspect: "aspect-3-2", ratioText: "3:2", caption: "Slide 1 — Wide atmospheric frame" },
        { id: "STORY-03·B", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 2 — Detail & light study" },
        { id: "STORY-03·C", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 3 — Closing ambient frame" }
      ]
    },
    {
      id: "STORY-04",
      category: "Portraits & Events",
      location: "Live & Unposed",
      meta: "Carousel Story",
      title: "Faces",
      excerpt:
        "Character-driven portraits, raw laughter, artist studies, and expressive moments captured up close without forcing a pose.",
      aspect: "aspect-4-3",
      coverSrc: "",
      ratioText: "4:3 Landscape",
      hint: "media/stories/story-04-cover.jpg",
      slides: [
        { id: "STORY-04·A", src: "", aspect: "aspect-3-2", ratioText: "3:2", caption: "Slide 1 — Lead character frame" },
        { id: "STORY-04·B", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 2 — Candid close-up" },
        { id: "STORY-04·C", src: "", aspect: "aspect-4-5", ratioText: "4:5", caption: "Slide 3 — Raw energy & crowd" }
      ]
    }
  ],

  /**
   * Filterable Portfolio Grid — unified from @emp1r9.in & @emp1r9.
   * Allowed `category` values: "weddings" | "editorial" | "events"
   */
  portfolio: [
    {
      id: "WED-01",
      category: "weddings",
      categoryLabel: "Weddings",
      aspect: "aspect-4-5",
      ratioText: "4:5 Portrait",
      title: "Bridal Portrait Frame",
      location: "Weddings & Pre-Weddings",
      src: "",
      caption: "Swap with an exported IG portrait from @emp1r9.in or @emp1r9."
    },
    {
      id: "EDT-01",
      category: "editorial",
      categoryLabel: "Editorial",
      aspect: "aspect-4-3",
      ratioText: "4:3 Landscape",
      title: "Fashion Editorial Study",
      location: "Editorial & Portraits",
      src: "",
      caption: "Swap with a high-contrast fashion or portrait frame."
    },
    {
      id: "EVT-01",
      category: "events",
      categoryLabel: "Events",
      aspect: "aspect-4-5",
      ratioText: "4:5 Portrait",
      title: "Stage & Spotlight",
      location: "Events & Concerts",
      src: "",
      caption: "Swap with a live concert or evening event vertical frame."
    },
    {
      id: "WED-02",
      category: "weddings",
      categoryLabel: "Weddings",
      aspect: "aspect-3-2",
      ratioText: "3:2 Landscape",
      title: "Ceremony Wide Frame",
      location: "Weddings & Pre-Weddings",
      src: "",
      caption: "Swap with a grand ceremony or mandap wide shot."
    },
    {
      id: "EDT-02",
      category: "editorial",
      categoryLabel: "Editorial",
      aspect: "aspect-4-5",
      ratioText: "4:5 Portrait",
      title: "Monochrome Character",
      location: "Editorial & Portraits",
      src: "",
      caption: "Swap with a black-and-white editorial portrait."
    },
    {
      id: "EVT-02",
      category: "events",
      categoryLabel: "Events",
      aspect: "aspect-3-2",
      ratioText: "3:2 Landscape",
      title: "The Encore",
      location: "Events & Concerts",
      src: "",
      caption: "Swap with a crowd or stage-light landscape shot."
    },
    {
      id: "WED-03",
      category: "weddings",
      categoryLabel: "Weddings",
      aspect: "aspect-4-5",
      ratioText: "4:5 Portrait",
      title: "Unscripted Laughter",
      location: "Weddings & Pre-Weddings",
      src: "",
      caption: "Swap with a candid couple or sangeet frame."
    },
    {
      id: "EDT-03",
      category: "editorial",
      categoryLabel: "Editorial",
      aspect: "aspect-3-4",
      ratioText: "3:4 Portrait",
      title: "Studio Light Direction",
      location: "Editorial & Portraits",
      src: "",
      caption: "Swap with a sculpted studio portrait."
    },
    {
      id: "EVT-03",
      category: "events",
      categoryLabel: "Events",
      aspect: "aspect-4-3",
      ratioText: "4:3 Landscape",
      title: "Nightlife & Atmosphere",
      location: "Events & Concerts",
      src: "",
      caption: "Swap with an afterparty or lifestyle event frame."
    }
  ],

  /**
   * Films (Widescreen 16:9) — supports local .mp4, YouTube, or Vimeo URLs.
   */
  films: {
    featured: {
      id: "FILM-01",
      meta: "Featured Film · 2026 Showreel",
      title: "Soul, Rhythm & Cinema",
      duration: "03:45",
      description:
        "A signature highlight film bringing together wedding vows, atmospheric sound design, live energy, and editorial pacing. Drop a showreel MP4 or YouTube/Vimeo link into site-config.js to stream directly here.",
      posterSrc: "",
      videoSrc: "",
      ratioText: "16:9 Widescreen"
    },
    secondary: [
      {
        id: "FILM-02",
        title: "Destination Wedding Trailer",
        duration: "02:30",
        caption: "Wedding film slot — supports MP4, YouTube, or Vimeo embed.",
        posterSrc: "",
        videoSrc: "",
        ratioText: "16:9 Widescreen"
      },
      {
        id: "FILM-03",
        title: "Event & Concert Aftermovie",
        duration: "01:45",
        caption: "Live event aftermovie slot — supports MP4, YouTube, or Vimeo embed.",
        posterSrc: "",
        videoSrc: "",
        ratioText: "16:9 Widescreen"
      }
    ]
  },

  /**
   * Vertical Instagram Reels Strip (9:16)
   */
  reels: [
    {
      id: "REEL-01",
      tag: "Wedding Reel",
      title: "Sangeet & Golden Entry",
      posterSrc: "",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9.in/"
    },
    {
      id: "REEL-02",
      tag: "Editorial Reel",
      title: "Behind the Portrait",
      posterSrc: "",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9/"
    },
    {
      id: "REEL-03",
      tag: "Live Event",
      title: "Concert Pulse",
      posterSrc: "",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9.in/"
    },
    {
      id: "REEL-04",
      tag: "Cinematic Cut",
      title: "Motion & Mood",
      posterSrc: "",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9/"
    }
  ],

  about: {
    eyebrow: "About EMP1R9",
    headingHtml: "Honest emotion.<br/>Guided by <em>cinema</em>.",
    portrait: {
      id: "ABOUT-01",
      src: "",
      aspect: "aspect-3-4",
      label: "Dhaval Mayavanshi · Behind the lens",
      ratioText: "3:4 Portrait",
      hint: "media/about/founder.jpg"
    },
    paragraphs: [
      "Founded by Dhaval Mayavanshi, EMP1R9 (EMPIRE) is built around one conviction — documenting honest, raw & timeless stories across weddings, portraits, scenes, and films.",
      "Working unobtrusively with natural light and cinematic composition, Dhaval captures celebrations across India and destination venues worldwide so every frame brings you back to how the moment felt."
    ],
    founderName: "Dhaval Mayavanshi",
    founderRole: "Founder & Lead Photographer · EMP1R9 (EMPIRE)",
    pillars: [
      {
        num: "01",
        title: "Honest & Raw",
        desc: "Real gestures, quiet pauses, and spontaneous emotion prioritized over stiff posing."
      },
      {
        num: "02",
        title: "Timeless Cinema",
        desc: "Composed lighting, earthy color grading, and story-first visual finishing."
      },
      {
        num: "03",
        title: "Destination Ready",
        desc: "Based in India with seamless travel logistics for weddings and shoots worldwide."
      }
    ]
  },

  /**
   * Editable testimonial slots — no fabricated reviews published as real people.
   */
  testimonials: [
    {
      quote:
        "Replace this sample slot with your client's genuine words about how effortless the shoot felt and how timeless the photos looked.",
      author: "[Couple / Client Name]",
      context: "Destination Wedding · [City]"
    },
    {
      quote:
        "Add a second verified quote highlighting EMP1R9's film editing, pacing, lighting direction, and quick communication.",
      author: "[Brand / Artist Name]",
      context: "Editorial Campaign · [City]"
    },
    {
      quote:
        "Add a third review from a live concert, festival, or private celebration organizer praising energy and turnaround.",
      author: "[Event Host / Organizer]",
      context: "Live Event Coverage · [City]"
    }
  ],

  process: [
    {
      num: "01",
      title: "Date & Vision Inquiry",
      desc: "Share your event dates, city, and photography or film requirements via the form or WhatsApp."
    },
    {
      num: "02",
      title: "Discovery Call",
      desc: "A quick conversation to align on mood, schedule, team size, and a tailored investment proposal."
    },
    {
      num: "03",
      title: "The Shoot",
      desc: "Calm, unobtrusive documentary coverage paired with effortless direction during portraits."
    },
    {
      num: "04",
      title: "Curated Delivery",
      desc: "Hand-graded high-resolution galleries, social reels, and cinematic films delivered in an online archive."
    }
  ],

  faqs: [
    {
      q: "Do you travel outside your home city and internationally?",
      a: "Yes. EMP1R9 is based in India and travels nationwide and worldwide for destination weddings, pre-weddings, editorial campaigns, and live events. Travel and stay logistics are kept transparent in every proposal."
    },
    {
      q: "Can we book photography and videography together?",
      a: "Absolutely. Our photography and film teams work together seamlessly under one creative direction so your stills, full-length film, and vertical Instagram reels share a unified aesthetic."
    },
    {
      q: "How far in advance should we reserve our dates?",
      a: "Peak Indian wedding dates typically book 4 to 9 months ahead. For editorial shoots, portraits, and concerts, reach out as early as possible and we'll confirm real-time availability."
    },
    {
      q: "How and when do we receive our photos and films?",
      a: "Curated sneak peeks are shared shortly after your shoot, followed by your complete color-graded online gallery and edited films according to the agreed project timeline."
    },
    {
      q: "How is pricing structured?",
      a: "Every commission is tailored to coverage days, location, team size, deliverables, and print albums. Send your dates and venue details to receive a custom proposal directly on WhatsApp or email."
    },
    {
      q: "Are the portfolios on @emp1r9.in and @emp1r9 both handled by the same team?",
      a: "Yes — this website brings together the best photography, carousels, films, and reels from both @emp1r9.in and @emp1r9 under one unified EMP1R9 studio."
    }
  ]
};
