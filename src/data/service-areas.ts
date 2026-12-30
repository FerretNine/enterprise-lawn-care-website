export type FaqItem = { q: string; a: string }

export type NamedService = {
  title: string
  /** Plain text; use `links` for path insertions rendered in the template */
  description: string
  links?: { label: string; href: string }[]
}

export type ServiceTableRow = {
  category: string
  categoryHref?: string
  available: string
  availableLinks?: { label: string; href: string }[]
}

export type ServiceAreaCity = {
  slug: string
  name: string
  shortName: string
  countyNote: string
  title: string
  description: string
  primaryKeyword: string
  /** Paths required by the handoff (no trailing slash; matches site convention) */
  requiredLinks: string[]
  /** Neighboring city slugs for “nearby” / required neighbor links */
  neighborSlugs: string[]
  /** Whether to include /holiday-lighting in on-page service links */
  includeHolidayLighting: boolean
  h1: string
  intro: string[]
  /** Schema.org Service.name */
  serviceName: string
  serviceTypes: string[]
  faqsHeading: string
  faqs: FaqItem[]
  ctaHeading: string
  ctaCopy: string
  /** Presentation variant for services block */
  servicesVariant: 'named' | 'bullets' | 'table' | 'matrix'
  servicesHeading: string
  localSections: {
    heading: string
    paragraphs: string[]
  }[]
  namedServices?: NamedService[]
  serviceTable?: ServiceTableRow[]
  matrix?: {
    leftTitle: string
    leftItems: string[]
    rightTitle: string
    rightItems: NamedService[]
  }
  neighborhoodsHeading?: string
  neighborhoodsCopy?: string[]
  neighborhoods?: string[]
  hubFocus: string
  /** Varied keyword-rich anchors for different placements */
  linkLabels: {
    /** Hub card title, e.g. "Lawn Care in Odessa, MO" */
    hubTitle: string
    /** Hub card CTA */
    hubCta: string
    /** Homepage town subtitle under the large city name */
    homeSubtitle: string
    /** Neighbor / cross-link on other city pages */
    neighbor: string
  }
}

export const SERVICE_AREAS_PATH = '/service-areas'

/** Descriptive anchors for shared service destinations (vary by context). */
export const SERVICE_LINK_LABELS = {
  hub: 'Missouri lawn care service areas',
  hubFromHome: 'Browse lawn care service areas',
  hubFromCity: 'All Missouri lawn care service areas',
  landscaping: 'Landscaping & hardscaping services',
  landscapingInline: 'Landscaping & Hardscaping',
  holidayLighting: 'Holiday lighting design & installation',
  ourWork: 'Lawn care & landscaping project gallery',
  ourWorkShort: 'See our lawn care projects',
  estimate: 'Request a free lawn care estimate',
  estimateBanner: 'Need a free lawn care estimate? Start here',
} as const

export const SERVICE_AREA_CITIES: ServiceAreaCity[] = [
  {
    slug: 'odessa-mo',
    name: 'Odessa, MO',
    shortName: 'Odessa',
    countyNote: 'Lafayette County · 64076',
    title: 'Lawn Care & Mowing in Odessa, MO | Enterprise Lawn Care',
    description:
      'Odessa-based lawn care (614 W. Main St.): mowing packages, pet-safe fertilization, weed control, aeration, leaf cleanup, and retaining walls. Free quote.',
    primaryKeyword: 'lawn care Odessa MO',
    requiredLinks: [
      SERVICE_AREAS_PATH,
      '/service-areas/oak-grove-mo',
      '/service-areas/grain-valley-mo',
      '/landscaping',
      '/our-work',
      '/estimate',
    ],
    neighborSlugs: ['oak-grove-mo', 'grain-valley-mo'],
    includeHolidayLighting: false,
    h1: 'Lawn Care & Landscaping in Odessa, MO',
    intro: [
      'Odessa, MO homeowners can count on Enterprise Lawn Care — headquartered right here at 614 W. Main St., Odessa, MO 64076 — for dependable residential mowing, pet- and family-safe fertilization, weed control, leaf cleanup, landscaping, and year-round property maintenance. Keeping a healthy lawn in Lafayette County shouldn’t consume every weekend, and working with a team based in town makes scheduling straightforward from spring through winter.',
    ],
    serviceName: 'Residential Lawn Care & Landscaping in Odessa, MO',
    serviceTypes: [
      'Lawn Mowing',
      'Fertilization & Weed Control',
      'Aeration, Overseeding & Verticutting',
      'Leaf Cleanup',
      'Landscaping & Retaining Walls',
    ],
    faqsHeading: 'Odessa Lawn Care FAQs',
    faqs: [
      {
        q: 'Who provides residential lawn care based in Odessa, MO?',
        a: 'Enterprise Lawn Care (Enterprise Lawn Care KC LLC) is headquartered at 614 W. Main St., Odessa, MO 64076, offering mowing packages, pet- and family-safe fertilization, weed control, leaf cleanup, landscaping, retaining walls, and seasonal maintenance throughout Odessa and neighboring I-70 towns.',
      },
      {
        q: 'What is included in your mowing packages, and can I book a one-time mow?',
        a: 'We offer three ongoing residential tiers — Mowing, Mow + Maintain, and All-Inclusive — along with preferred mowing days so you know when to expect our crew. Homeowners who only need occasional help can also schedule one-time lawn mowing.',
      },
      {
        q: 'Are your fertilization and weed control treatments safe for pets and families?',
        a: 'Yes — Enterprise Lawn Care uses pet- and family-safe fertilization and weed prevention treatments designed to support thick, healthy residential turf while keeping your household’s yard usable.',
      },
      {
        q: 'How is lawn care priced for an Odessa home?',
        a: 'Every free estimate is calculated from four concrete factors: your lawn’s square footage and layout, mowing frequency, the package tier you choose (Mowing, Mow + Maintain, or All-Inclusive), and any à la carte add-ons such as aeration, overseeding, verticutting, leaf cleanup, or landscaping. Request a quote at /estimate or call 816-263-7965.',
      },
    ],
    ctaHeading: 'Work With Your Hometown Odessa Lawn Crew',
    ctaCopy:
      'Call 816-263-7965 or request a free estimate online to set up a mowing package, turf treatment, leaf cleanup, or landscaping project in Odessa.',
    servicesVariant: 'named',
    servicesHeading: 'Residential Lawn Packages & Services in Odessa',
    localSections: [
      {
        heading: 'Local Roots at 614 W. Main St. in Odessa',
        paragraphs: [
          'Operating out of Odessa (64076) means we care for the same neighborhoods we drive through every day. From established yards in Centennial Hills and Cobbs Addition to residential homes in The Hill and across town, we tailor our mowing schedules and lawn treatments to each property’s grass type, shade, and seasonal needs.',
        ],
      },
      {
        heading: 'Caring for Odessa Lawns Through Every Missouri Season',
        paragraphs: [
          'Western Missouri weather puts residential grass through spring weed pressure, hot summer stretches, heavy autumn leaf drop, and winter freeze-thaw cycles. Pairing consistent mowing height with properly timed weed prevention keeps turf resilient in summer, while early fall aeration, overseeding, and thorough leaf cleanup give cool-season grass the light and airflow it needs before winter.',
        ],
      },
    ],
    namedServices: [
      {
        title: 'Weekly & Recurring Mowing Packages',
        description:
          'Mowing, Mow + Maintain, and All-Inclusive packages give Odessa homeowners clear recurring options, with preferred mowing days and one-time mows available whenever you need extra help.',
      },
      {
        title: 'Turf Health & Seasonal Recovery',
        description:
          'Pet- and family-safe fertilization, targeted weed prevention and weed control, plus à la carte aeration, overseeding, and verticutting to relieve compacted soil and thicken thinning turf.',
      },
      {
        title: 'Property Care, Leaf Cleanup & Landscaping',
        description:
          'Fall and seasonal leaf cleanup, tree and shrub care, seasonal yard clean-up, gutter cleaning, snow removal, and full residential landscaping — including design and site prep, softscaping, retaining walls, patios, walkways, decks, fences, fire pits, plant care, irrigation, and outdoor lighting. Browse completed outdoor projects on Our Work.',
        links: [
          { label: 'landscaping', href: '/landscaping' },
          { label: 'Our Work', href: '/our-work' },
        ],
      },
    ],
    neighborhoods: ['Centennial Hills', 'The Hill', 'Cobbs Addition'],
    hubFocus:
      'Our home base at 614 W. Main St. Full residential mowing packages, pet-safe lawn treatments, leaf cleanup, retaining walls, and seasonal maintenance across Centennial Hills, The Hill, Cobbs Addition, and surrounding Odessa neighborhoods.',
    linkLabels: {
      hubTitle: 'Lawn Care in Odessa, MO',
      hubCta: 'Explore Odessa lawn care',
      homeSubtitle: 'Lawn care in Odessa, MO · Home base',
      neighbor: 'Lawn care in Odessa, MO',
    },
  },
  {
    slug: 'grain-valley-mo',
    name: 'Grain Valley, MO',
    shortName: 'Grain Valley',
    countyNote: 'Jackson County · 64029',
    title: 'Lawn Care in Grain Valley, MO | Enterprise Lawn Care',
    description:
      'Odessa-based Enterprise Lawn Care serves Grain Valley, MO with mowing, pet-safe fertilization, aeration, leaf cleanup, landscaping, and holiday lighting.',
    primaryKeyword: 'lawn care Grain Valley MO',
    requiredLinks: [
      SERVICE_AREAS_PATH,
      '/service-areas/oak-grove-mo',
      '/service-areas/blue-springs-mo',
      '/landscaping',
      '/holiday-lighting',
      '/our-work',
      '/estimate',
    ],
    neighborSlugs: ['oak-grove-mo', 'blue-springs-mo'],
    includeHolidayLighting: true,
    h1: 'Residential Lawn Care Services in Grain Valley, MO',
    intro: [
      'Grain Valley, MO homeowners rely on Enterprise Lawn Care for consistent residential mowing, pet- and family-safe fertilization, weed control, fall aeration and overseeding, leaf cleanup, landscaping, and holiday lighting. Based just east along I-70 at 614 W. Main St., Odessa, MO 64076, our team serves Grain Valley and neighboring eastern Jackson County communities with dependable, single-crew outdoor care.',
    ],
    serviceName: 'Residential Lawn Care & Landscaping in Grain Valley, MO',
    serviceTypes: [
      'Lawn Mowing',
      'Fertilization & Weed Control',
      'Aeration, Overseeding & Verticutting',
      'Leaf Cleanup',
      'Landscaping & Retaining Walls',
      'Holiday Lighting',
    ],
    faqsHeading: 'Grain Valley Lawn Care FAQs',
    faqs: [
      {
        q: 'When is the best time to aerate, overseed, and verticut a lawn in Grain Valley, MO?',
        a: 'For cool-season lawns in Grain Valley and western Missouri, early fall generally offers the most favorable window for core aeration, verticutting, and overseeding. Exact timing depends on grass type, moisture, and lawn condition, and our team can recommend the right à la carte combination during your estimate.',
      },
      {
        q: 'Do you serve Rosewood Hills, Woodbury, and Valley Hills Estates?',
        a: 'Yes — Grain Valley is a core part of our eastern Jackson County service area along I-70, and we welcome estimate requests from homeowners in Rosewood Hills, Woodbury, Valley Hills Estates, and other 64029 neighborhoods.',
      },
      {
        q: 'Can I combine recurring mowing with pet-safe fertilization and weed prevention?',
        a: 'Yes. Homeowners can bundle services under our Mowing, Mow + Maintain, or All-Inclusive packages or add pet- and family-safe fertilization, weed control, leaf cleanup, and turf renovation à la carte.',
      },
      {
        q: 'Do you offer holiday lighting installation in Grain Valley?',
        a: 'Yes. Enterprise Lawn Care provides full-service residential and commercial holiday lighting in Grain Valley, including custom design, installation, in-season maintenance, and post-season takedown (/holiday-lighting).',
      },
      {
        q: 'What determines the cost of a Grain Valley lawn care estimate?',
        a: 'Quotes are based on lawn size and terrain, service frequency, your selected package tier (Mowing, Mow + Maintain, or All-Inclusive), and any à la carte services such as aeration, overseeding, verticutting, leaf cleanup, or hardscaping. Request a free estimate at /estimate.',
      },
    ],
    ctaHeading: 'Simplify Your Grain Valley Lawn Maintenance',
    ctaCopy:
      'Reclaim your weekends with a dependable crew just minutes down I-70. Call 816-263-7965 or request a free Grain Valley estimate.',
    servicesVariant: 'bullets',
    servicesHeading: 'Complete Grain Valley Lawn & Property Services',
    localSections: [
      {
        heading: 'Fall Aeration, Overseeding & Verticutting for Grain Valley Turf',
        paragraphs: [
          'Many Grain Valley subdivisions include newer lots with compacted subsoil alongside mature yards that develop thatch and thinning turf over time. For cool-season grasses common in western Missouri, early fall is the prime window for core aeration, verticutting, and overseeding — when soil temperatures remain warm enough for germination while summer heat stress and weed competition ease.',
          'Pairing fall renovation with scheduled leaf cleanup ensures newly sprouted grass isn’t smothered under wet autumn leaves, giving roots a stronger start before winter.',
        ],
      },
    ],
    namedServices: [
      {
        title: 'Mowing Packages & One-Time Mows',
        description:
          'Choose Mowing, Mow + Maintain, or All-Inclusive plans with preferred mowing days, or request a one-time cut.',
      },
      {
        title: 'Pet- & Family-Safe Fertilization and Weed Control',
        description:
          'Balanced nutrient applications paired with targeted weed prevention and weed control.',
      },
      {
        title: 'Aeration, Overseeding & Verticutting',
        description:
          'À la carte turf renovation services to relieve compacted clay soil and fill in thin or bare patches.',
      },
      {
        title: 'Leaf Cleanup & Seasonal Property Care',
        description:
          'Fall leaf removal, seasonal yard clean-up, tree and shrub care, gutter cleaning, and winter snow removal.',
      },
      {
        title: 'Landscaping & Retaining Walls',
        description:
          'Design and site prep, softscaping, retaining walls, patios, walkways, decks, fences, fire pits, plant care, irrigation, and lighting. See project examples on Our Work.',
        links: [
          { label: 'Landscaping & Retaining Walls', href: '/landscaping' },
          { label: 'Our Work', href: '/our-work' },
        ],
      },
      {
        title: 'Holiday Lighting',
        description:
          'Residential and commercial holiday lighting design, installation, maintenance, and takedown.',
        links: [{ label: 'Holiday Lighting', href: '/holiday-lighting' }],
      },
    ],
    neighborhoodsHeading: 'Neighborhoods We Serve in Grain Valley (64029)',
    neighborhoodsCopy: [
      'Our routes cover residential subdivisions across Grain Valley (64029), including Rosewood Hills, Woodbury, Valley Hills Estates, and surrounding eastern Jackson County neighborhoods. Keeping mowing, lawn treatments, and seasonal cleanup with one Odessa-based crew eliminates the hassle of coordinating separate contractors.',
    ],
    neighborhoods: ['Rosewood Hills', 'Woodbury', 'Valley Hills Estates'],
    hubFocus:
      'Neighboring I-70 community just west of Odessa. Recurring mowing, cool-season fall aeration, overseeding, verticutting, leaf cleanup, landscaping, and holiday lighting in Rosewood Hills, Woodbury, Valley Hills Estates, and across 64029.',
    linkLabels: {
      hubTitle: 'Grain Valley Lawn Care Services',
      hubCta: 'See Grain Valley lawn care',
      homeSubtitle: 'Grain Valley lawn care services',
      neighbor: 'Grain Valley lawn care services',
    },
  },
  {
    slug: 'oak-grove-mo',
    name: 'Oak Grove, MO',
    shortName: 'Oak Grove',
    countyNote: 'Jackson / Lafayette · 64075',
    title: 'Lawn Care in Oak Grove, MO | Enterprise Lawn Care',
    description:
      'Odessa-based lawn care in Oak Grove, MO: mowing packages, pet-safe weed control, aeration, leaf cleanup, retaining walls, and holiday lighting. Free quote.',
    primaryKeyword: 'lawn care Oak Grove MO',
    requiredLinks: [
      SERVICE_AREAS_PATH,
      '/service-areas/odessa-mo',
      '/service-areas/grain-valley-mo',
      '/landscaping',
      '/holiday-lighting',
      '/our-work',
      '/estimate',
    ],
    neighborSlugs: ['odessa-mo', 'grain-valley-mo'],
    includeHolidayLighting: true,
    h1: 'Year-Round Lawn Care & Landscaping in Oak Grove, MO',
    intro: [
      'Oak Grove, MO homeowners looking for one dependable company for mowing, weed control, leaf cleanup, landscaping, and winter services can count on Enterprise Lawn Care. Headquartered right down I-70 at 614 W. Main St., Odessa, MO 64076, we serve Oak Grove (64075) and neighboring Jackson and Lafayette County communities with practical, four-season property care.',
    ],
    serviceName: 'Residential Lawn Care & Landscaping in Oak Grove, MO',
    serviceTypes: [
      'Lawn Mowing',
      'Fertilization & Weed Control',
      'Aeration, Overseeding & Verticutting',
      'Leaf Cleanup',
      'Landscaping & Retaining Walls',
      'Holiday Lighting',
    ],
    faqsHeading: 'Oak Grove Lawn Care FAQs',
    faqs: [
      {
        q: 'Who handles both lawn mowing and retaining walls or landscaping in Oak Grove, MO?',
        a: 'Enterprise Lawn Care provides both routine residential mowing packages and full landscaping and hardscaping — including retaining walls, patios, walkways, decks, fences, and fire pits (/landscaping) — from our nearby Odessa headquarters.',
      },
      {
        q: 'How can you help an Oak Grove lawn with bare spots or compacted soil?',
        a: 'We offer à la carte aeration, overseeding, and verticutting to open compacted soil and establish new cool-season grass, paired with pet- and family-safe fertilization and weed control to support thick recovery.',
      },
      {
        q: 'Do you provide fall leaf cleanup and gutter cleaning in Oak Grove?',
        a: 'Yes. Oak Grove homeowners can schedule fall leaf removal, seasonal yard clean-up, gutter cleaning, and snow removal either alongside an ongoing package or as individual seasonal services.',
      },
      {
        q: 'How do I request a free estimate for Oaks of Edgewood, White Oaks Crossing, or Royal Oak Estates?',
        a: 'Call 816-263-7965 or submit your address and requested services at /estimate. Estimates factor in lawn size, mowing frequency, package tier (Mowing, Mow + Maintain, or All-Inclusive), and any à la carte additions.',
      },
    ],
    ctaHeading: 'Take the Hassle Out of Oak Grove Yard Care',
    ctaCopy:
      'From weekly mowing to retaining walls and fall leaf cleanup, one call covers your property year-round. Call 816-263-7965 or request a free estimate.',
    servicesVariant: 'table',
    servicesHeading: 'Oak Grove Services at a Glance',
    localSections: [
      {
        heading: 'One Crew for Every Season in Oak Grove',
        paragraphs: [
          'Homeowners across Oaks of Edgewood, White Oaks Crossing, Royal Oak Estates, and surrounding Oak Grove neighborhoods often deal with two different challenges: newly established yards that need consistent feeding and mowing to build dense roots, and older lawns recovering from years of compacted soil, weeds, and seasonal wear.',
          'Instead of hiring one provider for weekly mowing, another for fall leaf removal or gutters, and a third for a retaining wall or patio, Enterprise Lawn Care brings your routine maintenance and outdoor upgrades under one local roof.',
        ],
      },
    ],
    serviceTable: [
      {
        category: 'Mowing Packages',
        available:
          'Mowing, Mow + Maintain, and All-Inclusive recurring plans, preferred mowing days, plus one-time mowing.',
      },
      {
        category: 'Fertilization & Weed Control',
        available:
          'Pet- and family-safe fertilization paired with proactive weed prevention and weed control.',
      },
      {
        category: 'Turf Recovery (À La Carte)',
        available:
          'Core aeration, overseeding, and verticutting to relieve compaction and thicken bare or thinning spots.',
      },
      {
        category: 'Landscaping & Hardscaping',
        categoryHref: '/landscaping',
        available:
          'Design and site prep, softscaping, retaining walls, patios, walkways, decks, fences, fire pits, plant care, irrigation, and lighting. View examples on Our Work.',
        availableLinks: [{ label: 'Our Work', href: '/our-work' }],
      },
      {
        category: 'Seasonal & Exterior Care',
        available:
          'Fall leaf cleanup, seasonal yard clean-up, tree and shrub care, gutter cleaning, and snow removal.',
      },
      {
        category: 'Holiday Lighting',
        categoryHref: '/holiday-lighting',
        available:
          'Residential and commercial design, installation, in-season maintenance, and post-holiday takedown.',
      },
    ],
    neighborhoods: ['Oaks of Edgewood', 'White Oaks Crossing', 'Royal Oak Estates'],
    hubFocus:
      'One-stop year-round lawn and property care right along I-70. Mowing packages, weed control, turf recovery, hardscaping, and seasonal care for Oaks of Edgewood, White Oaks Crossing, Royal Oak Estates, and nearby homes.',
    linkLabels: {
      hubTitle: 'Lawn Care in Oak Grove, MO',
      hubCta: 'Browse Oak Grove lawn care',
      homeSubtitle: 'Lawn care in Oak Grove, MO',
      neighbor: 'Oak Grove lawn care & landscaping',
    },
  },
  {
    slug: 'blue-springs-mo',
    name: 'Blue Springs, MO',
    shortName: 'Blue Springs',
    countyNote: 'Jackson County · 64014 / 64015',
    title: 'Lawn Care in Blue Springs, MO | Enterprise Lawn Care',
    description:
      'Odessa-based lawn care in Blue Springs, MO: mowing packages, pet-safe fertilization, leaf cleanup, retaining walls, and holiday lighting. Free estimate.',
    primaryKeyword: 'lawn care Blue Springs MO',
    requiredLinks: [
      SERVICE_AREAS_PATH,
      '/service-areas/grain-valley-mo',
      '/service-areas/lees-summit-mo',
      '/landscaping',
      '/holiday-lighting',
      '/our-work',
      '/estimate',
    ],
    neighborSlugs: ['grain-valley-mo', 'lees-summit-mo'],
    includeHolidayLighting: true,
    h1: 'Lawn Care & Seasonal Property Maintenance in Blue Springs, MO',
    intro: [
      'Blue Springs, MO homeowners count on Enterprise Lawn Care for neat, consistent mowing, pet- and family-safe fertilization, weed control, leaf cleanup, landscaping, and seasonal exterior care. Headquartered along I-70 at 614 W. Main St., Odessa, MO 64076, our team serves Blue Springs (64014 and 64015) and surrounding eastern Jackson County neighborhoods with dependable residential service.',
    ],
    serviceName: 'Residential Lawn Care & Landscaping in Blue Springs, MO',
    serviceTypes: [
      'Lawn Mowing',
      'Fertilization & Weed Control',
      'Aeration, Overseeding & Verticutting',
      'Leaf Cleanup',
      'Landscaping & Retaining Walls',
      'Holiday Lighting',
    ],
    faqsHeading: 'Blue Springs Lawn Care FAQs',
    faqs: [
      {
        q: 'How does Enterprise Lawn Care handle leaf cleanup and clippings in Blue Springs?',
        a: 'We provide dedicated fall and seasonal leaf cleanup alongside clean mowing and gutter cleaning practices that help keep grass clippings and yard debris out of streets and neighborhood storm drains, aligning with City of Blue Springs guidance.',
      },
      {
        q: 'Can I pick a preferred mowing day for my Blue Springs property?',
        a: 'Yes. Our residential mowing packages (Mowing, Mow + Maintain, and All-Inclusive) support preferred mowing days so you can plan outdoor activities, pets, and gate access around a predictable schedule.',
      },
      {
        q: 'Do you install retaining walls, patios, and other hardscaping in Blue Springs?',
        a: 'Yes. Through our landscaping and hardscaping division (/landscaping), we handle design and site prep, softscaping, retaining walls, patios, walkways, decks, fences, fire pits, plant care, irrigation, and outdoor lighting.',
      },
      {
        q: 'What affects the price of recurring lawn care in Blue Springs, MO?',
        a: 'Free estimates are calculated from your yard’s size and obstacles, mowing frequency, chosen package tier (Mowing, Mow + Maintain, or All-Inclusive), and any à la carte services like fertilization, aeration, leaf cleanup, or holiday lighting. Request your estimate at /estimate or call 816-263-7965.',
      },
    ],
    ctaHeading: 'Keep Your Blue Springs Property Clean & Curb-Appeal Ready',
    ctaCopy:
      'Let our crew handle weekly mowing, leaf cleanup, lawn treatments, and seasonal maintenance. Call 816-263-7965 or request a free Blue Springs estimate.',
    servicesVariant: 'named',
    servicesHeading: 'Services Available for Blue Springs Homeowners',
    localSections: [
      {
        heading: 'Keeping Blue Springs Streets, Storm Drains & Yards Clear',
        paragraphs: [
          'A well-kept yard protects more than curb appeal. Dense turf helps reduce soil erosion on residential lots, and managing clippings and autumn leaves responsibly keeps neighborhood streets and drainage systems clear. The City of Blue Springs specifically encourages residents to keep grass clippings, leaves, and yard debris out of streets and storm drains.',
          'Our Blue Springs mowing routines, scheduled fall leaf cleanup, and gutter cleaning services are built around clean finish work — keeping sidewalks, driveways, curbs, and downspouts free of excess organic debris throughout the growing season and autumn leaf drop.',
        ],
      },
    ],
    namedServices: [
      {
        title: 'Mowing Packages & Preferred Days',
        description:
          'Select Mowing, Mow + Maintain, or All-Inclusive recurring packages with preferred mowing days to match your weekly schedule, or book one-time mowing whenever needed.',
      },
      {
        title: 'Pet-Safe Lawn Treatments & Turf Renovation',
        description:
          'Support thick, green grass with pet- and family-safe fertilization, proactive weed prevention and weed control, and à la carte aeration, overseeding, and verticutting.',
      },
      {
        title: 'Landscaping, Leaf Cleanup & Holiday Lighting',
        description:
          'Keep your entire property looking sharp with fall leaf cleanup, tree and shrub care, seasonal yard clean-up, gutter cleaning, snow removal, custom landscaping and retaining walls (including patios, walkways, decks, fences, fire pits, irrigation, and lighting), and full-service residential or commercial holiday lighting. View recent projects on Our Work.',
        links: [
          { label: 'landscaping', href: '/landscaping' },
          { label: 'holiday lighting', href: '/holiday-lighting' },
          { label: 'Our Work', href: '/our-work' },
        ],
      },
    ],
    neighborhoodsHeading: 'Serving Blue Springs Neighborhoods (64014 & 64015)',
    neighborhoodsCopy: [
      'From mature tree-lined streets in Parkway Estates and Kingsridge to East Lakeview Annex and subdivisions across 64014 and 64015, Blue Springs properties vary widely in lot size, shade, and tree coverage. We tailor your mowing package and seasonal add-ons to fit your yard rather than forcing a one-size-fits-all plan.',
    ],
    neighborhoods: ['Parkway Estates', 'Kingsridge', 'East Lakeview Annex'],
    hubFocus:
      'Curb-appeal mowing, pet-safe fertilization, fall leaf cleanup, gutter cleaning, landscaping, and holiday lighting aligned with clean yard-debris habits in Parkway Estates, Kingsridge, and East Lakeview Annex.',
    linkLabels: {
      hubTitle: 'Lawn Mowing & Care in Blue Springs, MO',
      hubCta: 'Explore Blue Springs lawn care',
      homeSubtitle: 'Lawn mowing & landscaping in Blue Springs',
      neighbor: 'Lawn care in Blue Springs, MO',
    },
  },
  {
    slug: 'lees-summit-mo',
    name: "Lee's Summit, MO",
    shortName: "Lee's Summit",
    countyNote: 'Jackson / Cass · 64063–64086',
    title: "Lawn Care in Lee's Summit, MO | Enterprise Lawn Care",
    description:
      "Odessa-based lawn care in Lee's Summit, MO: mowing packages, pet-safe fertilization, leaf cleanup, retaining walls, and holiday lighting. Request a quote.",
    primaryKeyword: "lawn care Lee's Summit MO",
    requiredLinks: [
      SERVICE_AREAS_PATH,
      '/service-areas/blue-springs-mo',
      '/landscaping',
      '/holiday-lighting',
      '/our-work',
      '/estimate',
    ],
    neighborSlugs: ['blue-springs-mo'],
    includeHolidayLighting: true,
    h1: "Lawn Care, Landscaping & Hardscaping in Lee's Summit, MO",
    intro: [
      "Lee's Summit, MO homeowners turn to Enterprise Lawn Care for full-service residential lawn mowing, pet- and family-safe fertilization, weed control, leaf cleanup, retaining walls, landscaping, and holiday lighting. Operating from our headquarters at 614 W. Main St., Odessa, MO 64076, we serve Lee's Summit (64063–64086) and surrounding Jackson County communities with reliable year-round outdoor care.",
    ],
    serviceName: "Residential Lawn Care & Landscaping in Lee's Summit, MO",
    serviceTypes: [
      'Lawn Mowing',
      'Fertilization & Weed Control',
      'Aeration, Overseeding & Verticutting',
      'Leaf Cleanup',
      'Landscaping & Retaining Walls',
      'Holiday Lighting',
    ],
    faqsHeading: "Lee's Summit Lawn Care FAQs",
    faqs: [
      {
        q: "Do you serve Lakewood, Raintree Lake, and Eagle Creek in Lee's Summit?",
        a: "Yes. Enterprise Lawn Care serves Lee's Summit homeowners across Lakewood, Raintree Lake, Eagle Creek, and surrounding 64063–64086 neighborhoods from our Odessa, MO headquarters.",
      },
      {
        q: "Can Enterprise Lawn Care build retaining walls or hardscaping for sloped Lee's Summit yards?",
        a: 'Yes. Our landscaping and hardscaping team (/landscaping) builds retaining walls, patios, walkways, decks, fences, and fire pits, along with full design, site prep, softscaping, irrigation, and outdoor lighting.',
      },
      {
        q: 'Are your lawn fertilization and weed prevention applications pet- and family-safe?',
        a: 'Yes. We use pet- and family-safe fertilization and weed control treatments designed to maintain healthy turf while supporting responsible care around families, pets, and lake-area properties.',
      },
      {
        q: 'Can I book mowing or leaf cleanup without signing up for a full fertilization plan?',
        a: 'Yes. You can choose our standalone Mowing package, schedule one-time mowing, or request à la carte services such as fall leaf cleanup, aeration, overseeding, verticutting, or holiday lighting without bundling treatments you don’t need.',
      },
      {
        q: "How do you calculate a lawn care estimate in Lee's Summit, MO?",
        a: 'Estimates reflect your property’s lawn size and slope, mowing frequency, package tier (Mowing, Mow + Maintain, or All-Inclusive), and any à la carte add-ons such as leaf cleanup, turf renovation, or hardscaping. Request a free quote at /estimate or call 816-263-7965.',
      },
    ],
    ctaHeading: "Give Your Lee's Summit Yard Dependable Four-Season Care",
    ctaCopy:
      'From weekly mowing and pet-safe fertilization to retaining walls, leaf cleanup, and holiday lighting, call 816-263-7965 or request a free estimate.',
    servicesVariant: 'matrix',
    servicesHeading: 'Full-Service Lawn, Landscape & Seasonal Options',
    localSections: [
      {
        heading: "Built for Shaded Lots, Slopes & Lake-Area Properties in Lee's Summit",
        paragraphs: [
          'Neighborhoods such as Lakewood, Raintree Lake, and Eagle Creek bring distinct outdoor maintenance demands: mature tree canopies that drop heavy autumn leaves, sloped lots that benefit from structural retaining walls and drainage-minded hardscaping, and proximity to neighborhood lakes and waterways where responsible lawn product application matters.',
          "Enterprise Lawn Care pairs pet- and family-safe fertilization and weed prevention with thorough fall leaf cleanup and custom hardscaping, giving Lee's Summit homeowners a practical, single-source team for both everyday turf care and long-term yard improvements.",
        ],
      },
    ],
    matrix: {
      leftTitle: 'Core Lawn & Turf Care',
      leftItems: [
        'Recurring Packages: Mowing, Mow + Maintain, and All-Inclusive with preferred mowing days',
        'One-Time Lawn Mowing for flexible scheduling',
        'Pet- & Family-Safe Fertilization, weed prevention, and weed control',
        'À La Carte Turf Renovation: core aeration, overseeding, and verticutting',
      ],
      rightTitle: 'Landscaping, Hardscaping & Seasonal',
      rightItems: [
        {
          title: 'Retaining Walls & Hardscaping',
          description:
            'retaining walls, patios, walkways, decks, fences, fire pits, design & site prep, softscaping, plant care, irrigation & lighting',
          links: [{ label: 'Retaining Walls & Hardscaping', href: '/landscaping' }],
        },
        {
          title: 'Leaf Cleanup & Seasonal Care',
          description:
            'Leaf cleanup, seasonal yard clean-up, tree & shrub care, gutter cleaning, and snow removal',
        },
        {
          title: 'Holiday Lighting',
          description:
            'residential & commercial design, installation, maintenance, and takedown',
          links: [{ label: 'Holiday Lighting', href: '/holiday-lighting' }],
        },
        {
          title: 'Project Gallery',
          description: 'view completed work on Our Work',
          links: [{ label: 'Our Work', href: '/our-work' }],
        },
      ],
    },
    neighborhoods: ['Lakewood', 'Raintree Lake', 'Eagle Creek'],
    hubFocus:
      'Full-service lawn care, retaining walls and hardscaping for sloped yards, leaf removal under mature trees, pet-safe treatments near waterways, and holiday lighting in Lakewood, Raintree Lake, and Eagle Creek.',
    linkLabels: {
      hubTitle: "Lawn Care in Lee's Summit, MO",
      hubCta: "See Lee's Summit lawn care",
      homeSubtitle: "Lawn care in Lee's Summit, MO",
      neighbor: "Lee's Summit lawn care & hardscaping",
    },
  },
]

export function getServiceAreaBySlug(slug: string): ServiceAreaCity | undefined {
  return SERVICE_AREA_CITIES.find((city) => city.slug === slug)
}

export function serviceAreaPath(slug: string): string {
  return `${SERVICE_AREAS_PATH}/${slug}`
}

