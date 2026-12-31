/**
 * ============================================================================
 * EMP1R9 — CENTRAL SITE & EDITORIAL STORY CONFIGURATION
 * ============================================================================
 * Ready for client Google Drive folders (Pre-Wedding / Wedding / Events -> Destination).
 * Each story supports full-page scrolling magazine blocks:
 *   { type: "full", src, caption }
 *   { type: "wide", src, caption }
 *   { type: "pair", items: [{ src, caption }, { src, caption }] }
 *   { type: "quote", text }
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
    bookingNote:
      "Share your event dates, city, and vision — we respond directly via WhatsApp or email.",
    instagram: [
      {
        handle: "@emp1r9.in",
        label: "EMP1R9 India",
        url: "https://www.instagram.com/emp1r9.in/"
      },
      {
        handle: "@emp1r9",
        label: "EMPIRE · Stories & Films",
        url: "https://www.instagram.com/emp1r9/"
      }
    ]
  },

  hero: {
    kicker: "Weddings · Stories · Films",
    titleHtml: "Honest, raw &amp;<br /><em>timeless</em> stories.",
    subtitle:
      "By Dhaval Mayavanshi — capturing candid weddings, portraits, celebrations, and films from India for destinations worldwide.",
    slides: [
      { src: "media/hero/hero-01.jpg", alt: "Couple silhouetted beneath palace arches at dusk" },
      { src: "media/hero/hero-02.jpg", alt: "Bride portrait in golden afternoon light" },
      { src: "media/portfolio/wed-01-mandap.jpg", alt: "Evening wedding ceremony reflected in courtyard pool" }
    ]
  },

  intro: {
    quoteHtml:
      "Documenting moments as they <em>naturally</em> unfold — quiet pauses, genuine laughter, and light that lasts beyond the day.",
    note:
      "Uniting @emp1r9.in and @emp1r9 into one calm portfolio of weddings, pre-weddings, editorial portraits, events, and films.",
    pillars: [
      {
        roman: "I.",
        title: "Observation",
        desc: "We step back and let the day breathe — honoring real emotion over stiff poses or scripted checklists."
      },
      {
        roman: "II.",
        title: "Composition",
        desc: "Natural light, thoughtful framing, and timeless tones designed to age gracefully decades from now."
      },
      {
        roman: "III.",
        title: "Continuity",
        desc: "Photography and filmmaking directed together so stills, highlight films, and reels share one cohesive voice."
      }
    ]
  },

  /**
   * Full-Page Editorial Stories — URL-shareable via #story/<slug>
   */
  stories: [
    {
      slug: "their-story",
      category: "Weddings & Pre-Weddings",
      location: "Destination · India",
      title: "Their Story",
      description:
        "Intimate couple narratives and multi-day celebrations — unscripted emotion, heritage architecture, and warm evening light.",
      coverSrc: "media/stories/story-01-their-story.jpg",
      blocks: [
        { type: "full", src: "media/hero/hero-01.jpg", caption: "A quiet pause beneath sandstone arches at dusk." },
        { type: "quote", text: "“The moments we treasure most are the ones we didn’t realize were being photographed.”" },
        {
          type: "pair",
          items: [
            { src: "media/portfolio/wed-02-detail.jpg", caption: "Traditional details in late afternoon light." },
            { src: "media/stories/story-02-her.jpg", caption: "Calm before the evening festivities begin." }
          ]
        },
        { type: "wide", src: "media/portfolio/wed-01-mandap.jpg", caption: "The ceremony canopy reflected over courtyard water." },
        { type: "full", src: "media/stories/story-01-their-story.jpg", caption: "Night exit surrounded by sparklers and laughter." }
      ]
    },
    {
      slug: "her",
      category: "Bridal & Editorial",
      location: "Heritage & Studio",
      title: "Her",
      description:
        "Poised bridal portraits and editorial studies shaped by natural window light, rich textiles, and understated grace.",
      coverSrc: "media/stories/story-02-her.jpg",
      blocks: [
        { type: "wide", src: "media/hero/hero-02.jpg", caption: "Movement and golden afternoon light along weathered stone." },
        {
          type: "pair",
          items: [
            { src: "media/stories/story-02-her.jpg", caption: "Portrait shaped by carved timber shutters." },
            { src: "media/portfolio/edt-01-mono.jpg", caption: "Directional shadow study against raw concrete." }
          ]
        },
        { type: "wide", src: "media/portfolio/wed-02-detail.jpg", caption: "Craftsmanship held quietly in soft sunlight." }
      ]
    },
    {
      slug: "scenes",
      category: "Atmosphere & Spaces",
      location: "India",
      title: "Scenes",
      description:
        "Quiet courtyards, dusk skies, reflections, and the stillness between the main celebrations.",
      coverSrc: "media/stories/story-03-scenes.jpg",
      blocks: [
        { type: "full", src: "media/stories/story-03-scenes.jpg", caption: "Evening lamps glowing across rain-darkened stone." },
        { type: "quote", text: "“Space and silence give a celebration its sense of place.”" },
        {
          type: "pair",
          items: [
            { src: "media/portfolio/scn-01-diyas.jpg", caption: "Along the colonnade after sunset." },
            { src: "media/portfolio/wed-03-arch.jpg", caption: "Warm lanterns beneath heritage arches." }
          ]
        },
        { type: "wide", src: "media/films/film-01-showreel.jpg", caption: "An open highway crossing into twilight." }
      ]
    },
    {
      slug: "faces",
      category: "Portraits & Events",
      location: "Live & Unposed",
      title: "Faces",
      description:
        "Expressive portraits, candid smiles, and live music moments photographed closely without stiff posing.",
      coverSrc: "media/stories/story-04-faces.jpg",
      blocks: [
        { type: "full", src: "media/portfolio/evt-01-stage.jpg", caption: "Warm stage beams cutting across an intimate crowd." },
        {
          type: "pair",
          items: [
            { src: "media/stories/story-04-faces.jpg", caption: "Unposed laughter backstage." },
            { src: "media/portfolio/edt-01-mono.jpg", caption: "Quiet character study in monochrome." }
          ]
        },
        { type: "wide", src: "media/portfolio/evt-02-backstage.jpg", caption: "A breath before returning to the spotlight." }
      ]
    }
  ],

  portfolio: [
    {
      id: "wed-01",
      category: "weddings",
      categoryLabel: "Weddings",
      title: "Evening Ceremony",
      src: "media/portfolio/wed-01-mandap.jpg",
      caption: "Open-air wedding ceremony reflected in courtyard water."
    },
    {
      id: "edt-01",
      category: "editorial",
      categoryLabel: "Editorial",
      title: "Afternoon Shadow",
      src: "media/portfolio/edt-01-mono.jpg",
      caption: "Monochrome editorial portrait in natural directional light."
    },
    {
      id: "evt-01",
      category: "events",
      categoryLabel: "Events",
      title: "Concert Stage",
      src: "media/portfolio/evt-01-stage.jpg",
      caption: "Live music performance bathed in warm stage lighting."
    },
    {
      id: "wed-02",
      category: "weddings",
      categoryLabel: "Weddings",
      title: "Bridal Details",
      src: "media/portfolio/wed-02-detail.jpg",
      caption: "Embroidered silk, velvet, and henna in soft sunlight."
    },
    {
      id: "edt-02",
      category: "editorial",
      categoryLabel: "Editorial",
      title: "Heritage Courtyard",
      src: "media/portfolio/scn-01-diyas.jpg",
      caption: "Atmospheric evening detail along carved stone steps."
    },
    {
      id: "evt-02",
      category: "events",
      categoryLabel: "Events",
      title: "Backstage Calm",
      src: "media/portfolio/evt-02-backstage.jpg",
      caption: "Candid artist portrait before returning to the crowd."
    },
    {
      id: "wed-03",
      category: "weddings",
      categoryLabel: "Weddings",
      title: "Palace Arches",
      src: "media/portfolio/wed-03-arch.jpg",
      caption: "Lantern-lit architecture framing a quiet moment together."
    },
    {
      id: "edt-03",
      category: "editorial",
      categoryLabel: "Editorial",
      title: "Window Study",
      src: "media/stories/story-02-her.jpg",
      caption: "Intimate natural-light portrait in a heritage room."
    },
    {
      id: "evt-03",
      category: "events",
      categoryLabel: "Events",
      title: "Sparkler Exit",
      src: "media/stories/story-01-their-story.jpg",
      caption: "Joyful night exit surrounded by family and friends."
    }
  ],

  films: {
    featured: {
      title: "Signature Showreel",
      duration: "03:45",
      description:
        "A curated highlight bringing together vows, candid celebrations, atmosphere, and thoughtful pacing.",
      posterSrc: "media/films/film-01-showreel.jpg",
      videoSrc: ""
    },
    secondary: [
      {
        title: "Destination Wedding Film",
        duration: "02:30",
        posterSrc: "media/films/film-02-mandap.jpg",
        videoSrc: "",
        caption: "Wedding highlight film preview."
      },
      {
        title: "Event Highlight Film",
        duration: "01:45",
        posterSrc: "media/films/film-03-concert.jpg",
        videoSrc: "",
        caption: "Live event highlight preview."
      }
    ]
  },

  reels: [
    {
      tag: "Wedding",
      title: "Sangeet Dance",
      posterSrc: "media/reels/reel-01-sangeet.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9.in/"
    },
    {
      tag: "Editorial",
      title: "Studio Light",
      posterSrc: "media/reels/reel-02-studio.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9/"
    },
    {
      tag: "Live Event",
      title: "Evening Stage",
      posterSrc: "media/reels/reel-03-stage.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9.in/"
    },
    {
      tag: "Portrait",
      title: "Golden Hour",
      posterSrc: "media/reels/reel-04-veil.jpg",
      videoSrc: "",
      instagramUrl: "https://www.instagram.com/emp1r9/"
    }
  ],

  about: {
    founderName: "Dhaval Mayavanshi",
    founderRole: "Founder & Photographer · EMP1R9",
    portraitSrc: "media/about/founder.jpg",
    paragraphs: [
      "Founded by Dhaval Mayavanshi, EMP1R9 focuses on honest, unhurried storytelling across weddings, pre-weddings, editorial portraits, live events, and films.",
      "Working calmly alongside couples, families, and creative teams, the aim is simple — preserve how each moment genuinely felt so the photographs remain meaningful years from now."
    ]
  },

  process: [
    {
      roman: "I.",
      title: "Inquiry",
      desc: "Share your event dates, city, and vision through the form below or directly on WhatsApp."
    },
    {
      roman: "II.",
      title: "Conversation",
      desc: "A quiet call to understand your schedule, style, and team needs before preparing a custom proposal."
    },
    {
      roman: "III.",
      title: "Celebration",
      desc: "Unobtrusive documentary coverage paired with gentle, natural direction during portraits."
    },
    {
      roman: "IV.",
      title: "Delivery",
      desc: "Curated high-resolution online gallery, highlight films, and social cuts delivered thoughtfully."
    }
  ],

  faqs: [
    {
      q: "Do you travel across India and internationally?",
      a: "Yes. EMP1R9 is based in India and travels nationwide and worldwide for destination weddings, pre-weddings, portraits, and events. Travel and stay details are shared transparently in every proposal."
    },
    {
      q: "Can we book photography and filmmaking together?",
      a: "Yes. Our photography and film teams work seamlessly under one visual direction so your stills, full-length film, and reels share a cohesive look."
    },
    {
      q: "How far in advance should we inquire?",
      a: "Peak wedding dates typically reserve 4 to 9 months ahead. For pre-weddings, portraits, and events, reach out anytime to check current availability."
    },
    {
      q: "Are @emp1r9.in and @emp1r9 run by the same studio?",
      a: "Yes. Both accounts belong to EMP1R9 by Dhaval Mayavanshi, and this website brings both collections together in one place."
    },
    {
      q: "How is pricing shared?",
      a: "Every commission is tailored to coverage days, location, team size, and deliverables. Send your dates and venue details to receive a custom proposal on WhatsApp or email."
    }
  ]
};
