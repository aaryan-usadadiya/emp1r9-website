/**
 * ============================================================================
 * EMP1R9 — CENTRAL SITE & MEDIA CONFIGURATION
 * ============================================================================
 * All text, contact details, photos, films, and reels are managed here.
 * When real client folders arrive (Pre-Wedding / Wedding / Events -> Destination),
 * drop the photos inside `media/` and update the paths below.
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
    title: "Honest, raw & timeless stories.",
    subtitle:
      "By Dhaval Mayavanshi — capturing candid weddings, portraits, celebrations, and films from India for destinations worldwide.",
    slides: [
      { src: "media/hero/hero-01.jpg", alt: "Couple silhouetted beneath palace arches at dusk" },
      { src: "media/hero/hero-02.jpg", alt: "Bride portrait in golden afternoon light" },
      { src: "media/portfolio/wed-01-mandap.jpg", alt: "Evening wedding ceremony reflected in courtyard pool" }
    ]
  },

  intro: {
    quote:
      "Documenting moments as they naturally unfold — quiet pauses, genuine laughter, and light that lasts beyond the day.",
    note:
      "Uniting @emp1r9.in and @emp1r9 into one calm portfolio of weddings, pre-weddings, editorial portraits, events, and films."
  },

  stories: [
    {
      id: "STORY-01",
      category: "Weddings & Pre-Weddings",
      location: "Destination · India",
      title: "Their Story",
      description:
        "Intimate couple narratives and multi-day celebrations — unscripted emotion, architecture, and warm evening light.",
      coverSrc: "media/stories/story-01-their-story.jpg",
      slides: [
        { src: "media/stories/story-01-their-story.jpg", title: "Reception Exit", caption: "Candid celebration moment under evening sparklers." },
        { src: "media/hero/hero-01.jpg", title: "Courtyard Dusk", caption: "Quiet portrait beneath sandstone arches." },
        { src: "media/portfolio/wed-01-mandap.jpg", title: "The Ceremony", caption: "Open-air marigold canopy reflected in twilight water." },
        { src: "media/portfolio/wed-02-detail.jpg", title: "Quiet Details", caption: "Henna, silk, and embroidery in afternoon light." }
      ]
    },
    {
      id: "STORY-02",
      category: "Bridal & Editorial",
      location: "Heritage & Studio",
      title: "Her",
      description:
        "Poised bridal portraits and editorial studies shaped by natural window light, rich textiles, and understated grace.",
      coverSrc: "media/stories/story-02-her.jpg",
      slides: [
        { src: "media/stories/story-02-her.jpg", title: "Window Light Study", caption: "Calm portrait beside carved wooden shutters." },
        { src: "media/hero/hero-02.jpg", title: "Golden Hour Walk", caption: "Movement and soft sunlight against textured stone." },
        { src: "media/portfolio/wed-02-detail.jpg", title: "Heirloom Craft", caption: "Intimate close-up of traditional bridal details." }
      ]
    },
    {
      id: "STORY-03",
      category: "Atmosphere & Spaces",
      location: "India",
      title: "Scenes",
      description:
        "Quiet courtyards, dusk skies, reflections, and the stillness between the main celebrations.",
      coverSrc: "media/stories/story-03-scenes.jpg",
      slides: [
        { src: "media/stories/story-03-scenes.jpg", title: "Courtyard Stillness", caption: "Brass lamps glowing across wet stone at dusk." },
        { src: "media/films/film-01-showreel.jpg", title: "Evening Drive", caption: "Vintage car crossing an open highway at sunset." },
        { src: "media/portfolio/scn-01-diyas.jpg", title: "Colonnade Light", caption: "Solitary walk beneath heritage arches." }
      ]
    },
    {
      id: "STORY-04",
      category: "Portraits & Events",
      location: "Live & Unposed",
      title: "Faces",
      description:
        "Expressive portraits, candid smiles, and live music moments photographed closely without stiff posing.",
      coverSrc: "media/stories/story-04-faces.jpg",
      slides: [
        { src: "media/stories/story-04-faces.jpg", title: "Backstage Portrait", caption: "Unposed monochrome moment behind the stage." },
        { src: "media/portfolio/edt-01-mono.jpg", title: "Shadow & Silk", caption: "Editorial portrait shaped by afternoon shadows." },
        { src: "media/portfolio/evt-01-stage.jpg", title: "Live Performance", caption: "Concert stage lit by warm beams and crowd energy." }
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
        caption: "Wedding film preview — supports MP4, YouTube, or Vimeo."
      },
      {
        title: "Event Highlight Film",
        duration: "01:45",
        posterSrc: "media/films/film-03-concert.jpg",
        videoSrc: "",
        caption: "Event highlight preview — supports MP4, YouTube, or Vimeo."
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
