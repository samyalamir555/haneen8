export type ProjectImage = {
  src: string
  alt: string
}

export type Project = {
  title: string
  category: string
  year: string
  image: string
  alt: string
  description: string
  deliverables: string[]
  tools: string[]
  gallery: ProjectImage[]
}

export const projects: Project[] = [
  {
    title: 'Dalar Yomak',
    category: 'Food & Beverage — Campaign',
    year: '2026',
    image: '/images/work-dalar.png',
    alt: 'A tray of golden kunafa dessert on purple satin, art directed for the Dalar Yomak dessert campaign',
    description:
      'A dessert-forward social campaign built around one appetite-driving hero: golden kunafa against deep purple satin. The launch rolled out as a carousel and story series, pairing macro texture shots with warm, gilded lighting to stop the scroll and turn cravings into orders.',
    deliverables: ['Social campaign', 'Art direction', 'Content shoot direction', 'Posters'],
    tools: ['Photoshop', 'Illustrator', 'Midjourney'],
    gallery: [
      {
        src: '/images/work-dalar.png',
        alt: 'A tray of golden kunafa dessert on purple satin, art directed for the Dalar Yomak dessert campaign',
      },
      {
        src: '/images/work-dalar-2.png',
        alt: 'A spoonful of kunafa lifted from the tray in a long cheese pull, crushed pistachios and rose petals on top',
      },
      {
        src: '/images/work-dalar-3.png',
        alt: 'Overhead flat lay of a silver kunafa tray on purple satin beside Arabic coffee and dates',
      },
      {
        src: '/images/work-dalar-4.png',
        alt: 'A single slice of kunafa plated on dark ceramic with honey drizzle against purple silk',
      },
    ],
  },
  {
    title: 'Iftar Nights',
    category: 'Ramadan — Restaurant',
    year: '2025',
    image: '/images/work-iftar.png',
    alt: 'Glowing lanterns over an iftar table in deep indigo light for the Iftar Nights Ramadan campaign',
    description:
      'A Ramadan dining campaign that turns the iftar table into a scene. Lantern glow, deep indigo shadows and a warm amber accent carried the promo posts, menu stories and countdown designs across the holy month.',
    deliverables: ['Ramadan campaign', 'Key visual', 'Menu design', 'Story series'],
    tools: ['Photoshop', 'Illustrator', 'After Effects'],
    gallery: [
      {
        src: '/images/work-iftar.png',
        alt: 'Glowing lanterns over an iftar table in deep indigo light for the Iftar Nights Ramadan campaign',
      },
      {
        src: '/images/work-iftar-2.png',
        alt: 'Close-up of an ornate brass Ramadan lantern glowing amber against a deep indigo night',
      },
      {
        src: '/images/work-iftar-3.png',
        alt: 'Overhead spread of an iftar table with dates, soup, samosas and glowing lanterns on indigo fabric',
      },
      {
        src: '/images/work-iftar-4.png',
        alt: 'An Islamic archway silhouette with hanging lanterns and a crescent moon in a violet night sky',
      },
    ],
  },
  {
    title: 'Fresh Grip',
    category: 'Automotive — Social Ad',
    year: '2025',
    image: '/images/work-tires.png',
    alt: 'A car tire on a display stand with glowing hazard accents for the Fresh Grip automotive ads',
    description:
      'Performance tire ads with a warning-stripe energy. Neon yellow chevrons, drifting smoke and hard studio light put the tread front and center, giving the brand a bold, instantly recognizable feed presence.',
    deliverables: ['Social ads', 'Product retouching', 'Ad banners'],
    tools: ['Photoshop', 'Midjourney'],
    gallery: [
      {
        src: '/images/work-tires.png',
        alt: 'A car tire on a display stand with glowing hazard accents for the Fresh Grip automotive ads',
      },
      {
        src: '/images/work-tires-2.png',
        alt: 'Macro of a performance tire tread in smoke with glowing yellow-orange rim light',
      },
      {
        src: '/images/work-tires-3.png',
        alt: 'Stack of black performance tires in a dark garage with yellow neon hazard strips reflecting on the rubber',
      },
      {
        src: '/images/work-tires-4.png',
        alt: 'A single tire leaning against a dark wall in front of glowing yellow neon triangles',
      },
    ],
  },
  {
    title: 'Night Ride',
    category: 'Automotive — Product',
    year: '2025',
    image: '/images/work-wheel.png',
    alt: 'A chrome alloy wheel reflecting red and violet studio light for the Night Ride product series',
    description:
      'A chrome-forward product series for an alloy wheel line. Red and violet studio reflections give the metal its late-night shine, rolled out across carousel posts and spec sheets that feel as fast as the product.',
    deliverables: ['Product visuals', 'Carousel posts', 'Retouching'],
    tools: ['Photoshop', 'Illustrator'],
    gallery: [
      {
        src: '/images/work-wheel.png',
        alt: 'A chrome alloy wheel reflecting red and violet studio light for the Night Ride product series',
      },
      {
        src: '/images/work-wheel-2.png',
        alt: 'Macro detail of chrome alloy wheel spokes reflecting red and violet studio light',
      },
      {
        src: '/images/work-wheel-3.png',
        alt: 'A sports car in a dark studio lit by violet and red neon rim light on a reflective floor',
      },
      {
        src: '/images/work-wheel-4.png',
        alt: 'Extreme close-up of a car headlight glowing violet and red in a dark garage',
      },
    ],
  },
  {
    title: 'Slow Brew',
    category: 'Coffee — Product Launch',
    year: '2024',
    image: '/images/work-coffee.png',
    alt: 'An iced latte under neon violet and cyan light for the Slow Brew coffee launch',
    description:
      'The launch identity for an iced coffee line. Violet and cyan neon set a late-night café mood, while pour shots and condensation close-ups made the first post impossible to scroll past.',
    deliverables: ['Launch campaign', 'Social posts', 'Menu visuals'],
    tools: ['Photoshop', 'Illustrator', 'Firefly'],
    gallery: [
      {
        src: '/images/work-coffee.png',
        alt: 'An iced latte under neon violet and cyan light for the Slow Brew coffee launch',
      },
      {
        src: '/images/work-coffee-2.png',
        alt: 'Espresso poured over ice with swirling milk in a tall glass under violet and cyan neon light',
      },
      {
        src: '/images/work-coffee-3.png',
        alt: 'Two iced coffee cups on a dark counter glowing with neon violet and cyan reflections',
      },
      {
        src: '/images/work-coffee-4.png',
        alt: 'Macro of ice cubes and milk ribbons swirling in an iced latte under neon light',
      },
    ],
  },
  {
    title: 'Quiet Space',
    category: 'Real Estate — Editorial',
    year: '2024',
    image: '/images/work-interior.png',
    alt: 'A modern living room at dusk with violet and cyan ambient lighting for the Quiet Space editorial',
    description:
      'An editorial property series where lighting sells the space. Dusk exteriors and ambient violet-cyan interiors frame each room as a calm escape from the city, designed for listing galleries and social highlights.',
    deliverables: ['Property editorial', 'Listing galleries', 'Social highlights'],
    tools: ['Photoshop', 'Illustrator', 'Runway'],
    gallery: [
      {
        src: '/images/work-interior.png',
        alt: 'A modern living room at dusk with violet and cyan ambient lighting for the Quiet Space editorial',
      },
      {
        src: '/images/work-interior-2.png',
        alt: 'A minimalist bedroom at dusk with cyan and violet ambient light and a city skyline view',
      },
      {
        src: '/images/work-interior-3.png',
        alt: 'A minimalist kitchen and dining corner at evening under a violet pendant lamp',
      },
      {
        src: '/images/work-interior-4.png',
        alt: 'A lounge armchair and glowing cyan floor lamp beside a floor-to-ceiling window at dusk',
      },
    ],
  },
]
