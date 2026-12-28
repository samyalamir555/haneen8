export type ProjectCopy = {
  category: string
  description: string
  deliverables: string[]
}

export type Dictionary = {
  meta: { title: string; description: string }
  nav: { home: string; about: string; work: string; toolkit: string; contact: string }
  a11y: {
    logo: string
    primaryNav: string
    mobileNav: string
    openMenu: string
    closeMenu: string
  }
  header: { hire: string; toLight: string; toDark: string }
  hero: {
    sideLabel: string
    srTitle: string
    lockup: [string, string]
    available: string
    scroll: string
  }
  ticker: string[]
  about: {
    eyebrow: string
    heading: string
    p1: string
    p2: string
    ctaContact: string
    ctaExperience: string
    ctaSoftware: string
    contactLabel: string
    facebookLabel: string
    instagramLabel: string
    whatsappLabel: string
    portfolioLabel: string
    portfolioValue: string
    portraitAlt: string
    portraitBadge: string
    nameLatin: string
    nameArabic: string
  }
  work: {
    eyebrow: string
    headingTop: string
    headingBottom: string
    intro: string
    keepScrolling: string
    openProject: string
    projectMeta: string
    deliverables: string
    tools: string
    startProject: string
    nextProject: string
    close: string
    prevImage: string
    nextImage: string
    showImage: string
  }
  projects: ProjectCopy[]
  toolkit: {
    eyebrow: string
    headingTop: string
    headingBottom: string
    intro: string
    aiTools: string
    uses: [string, string, string]
  }
  contact: {
    eyebrow: string
    headingTop: string
    headingBottom: string
    body: string
    downloadCv: string
    email: string
    whatsapp: string
    backToTop: string
    footerName: string
  }
  hirePill: {
    short: string
    long: string
    role: string
    cta: string
    dismiss: string
  }
}

const en: Dictionary = {
  meta: {
    title: 'Haneen El-Sherbeny — Senior Graphic Designer | Portfolio 2026',
    description:
      'Portfolio of Haneen El-Sherbeny, a senior graphic designer specialized in social media and digital content creation — campaigns, brand identity and motion that pair creativity with marketing strategy.',
  },
  nav: { home: 'Home', about: 'About', work: 'Work', toolkit: 'Toolkit', contact: 'Contact' },
  a11y: {
    logo: 'Haneen El-Sherbeny — back to top',
    primaryNav: 'Primary',
    mobileNav: 'Mobile',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  header: {
    hire: 'Hire me',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
  },
  hero: {
    sideLabel: 'CREATIVE PORTFOLIO — 2026',
    srTitle: 'Haneen El-Sherbeny — Portfolio 2026, graphic designer',
    lockup: ['GRAPHIC', 'DESIGNER'],
    available: 'Available for freelance',
    scroll: 'Scroll to explore',
  },
  ticker: [
    'Social media design',
    'Brand identity',
    'Campaign visuals',
    'AI-assisted workflow',
    'Arabic & English typography',
  ],
  about: {
    eyebrow: '01 — About',
    heading: 'HELLO!',
    p1: 'I’m a Graphic Designer passionate about creating impactful visual experiences.',
    p2: 'I specialize in social media design, advertising, branding, and visual identities, combining creativity and storytelling to bring ideas to life. I’m always eager to learn, explore new styles, and create meaningful designs that make a lasting impression.',
    ctaContact: 'Contact',
    ctaExperience: 'Experience',
    ctaSoftware: 'Software',
    contactLabel: 'Contact',
    facebookLabel: 'Haneen El-Sherbeny on Facebook',
    instagramLabel: 'Haneen El-Sherbeny on Instagram',
    whatsappLabel: 'Haneen El-Sherbeny on WhatsApp',
    portfolioLabel: 'Portfolio',
    portfolioValue: '2022 – Present | Graphic Designer',
    portraitAlt:
      'Portrait of Haneen El-Sherbeny, senior graphic designer, in a taupe headscarf and pink corduroy shirt against a soft blue backdrop',
    portraitBadge: 'Portrait — 26',
    nameLatin: 'Haneen El-Sherbeny',
    nameArabic: 'حَـنِـيـنْ الشّـربِـيـنِـي',
  },
  work: {
    eyebrow: '02 — Selected work',
    headingTop: 'SOCIAL MEDIA',
    headingBottom: 'DESIGNS',
    intro: 'Scroll-stopping content built for brands that live on the feed.',
    keepScrolling: 'Keep scrolling',
    openProject: 'Open {title} project details',
    projectMeta: '{year} — Project {n} / {total}',
    deliverables: 'Deliverables',
    tools: 'Tools',
    startProject: 'Start a project',
    nextProject: 'Next project',
    close: 'Close project details',
    prevImage: 'Previous image',
    nextImage: 'Next image',
    showImage: 'Show image {n} of {total}',
  },
  projects: [
    {
      category: 'Food & Beverage — Campaign',
      description:
        'A dessert-forward social campaign built around one appetite-driving hero: golden kunafa against deep purple satin. The launch rolled out as a carousel and story series, pairing macro texture shots with warm, gilded lighting to stop the scroll and turn cravings into orders.',
      deliverables: ['Social campaign', 'Art direction', 'Content shoot direction', 'Posters'],
    },
    {
      category: 'Ramadan — Restaurant',
      description:
        'A Ramadan dining campaign that turns the iftar table into a scene. Lantern glow, deep indigo shadows and a warm amber accent carried the promo posts, menu stories and countdown designs across the holy month.',
      deliverables: ['Ramadan campaign', 'Key visual', 'Menu design', 'Story series'],
    },
    {
      category: 'Automotive — Social Ad',
      description:
        'Performance tire ads with a warning-stripe energy. Neon yellow chevrons, drifting smoke and hard studio light put the tread front and center, giving the brand a bold, instantly recognizable feed presence.',
      deliverables: ['Social ads', 'Product retouching', 'Ad banners'],
    },
    {
      category: 'Automotive — Product',
      description:
        'A chrome-forward product series for an alloy wheel line. Red and violet studio reflections give the metal its late-night shine, rolled out across carousel posts and spec sheets that feel as fast as the product.',
      deliverables: ['Product visuals', 'Carousel posts', 'Retouching'],
    },
    {
      category: 'Coffee — Product Launch',
      description:
        'The launch identity for an iced coffee line. Violet and cyan neon set a late-night café mood, while pour shots and condensation close-ups made the first post impossible to scroll past.',
      deliverables: ['Launch campaign', 'Social posts', 'Menu visuals'],
    },
    {
      category: 'Real Estate — Editorial',
      description:
        'An editorial property series where lighting sells the space. Dusk exteriors and ambient violet-cyan interiors frame each room as a calm escape from the city, designed for listing galleries and social highlights.',
      deliverables: ['Property editorial', 'Listing galleries', 'Social highlights'],
    },
  ],
  toolkit: {
    eyebrow: '03 — Toolkit',
    headingTop: 'MY CREATIVE',
    headingBottom: 'TOOLKIT',
    intro:
      'From the first sketch to the final export — a daily stack tuned for speed, polish and AI-assisted iteration.',
    aiTools: 'AI Tools',
    uses: [
      'Photo Manipulation, Digital Compositing & Social Media Design',
      'Brand Identity, Vector Design & Creative Typography',
      'AI-Assisted Ideation, Visual Exploration & Creative Production',
    ],
  },
  contact: {
    eyebrow: '04 — Let’s work together',
    headingTop: 'THANKS FOR',
    headingBottom: 'EXPLORING!',
    body: 'Have a project in mind? I’m always open to exciting creative opportunities and collaborations. Let’s turn great ideas into impactful visual experiences.',
    downloadCv: 'Download my CV',
    email: 'Email Me',
    whatsapp: 'Let’s talk on WhatsApp',
    backToTop: 'Back to top ↑',
    footerName: 'Samy El Amir El Sherbiny',
  },
  hirePill: {
    short: 'Available for hire',
    long: 'Haneen is available for hire',
    role: 'Graphic designer',
    cta: 'Hire',
    dismiss: 'Dismiss hire banner',
  },
}

export function getDictionary(): Dictionary {
  return en
}
