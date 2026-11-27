export type ProductCategory = "bundles" | "monitors" | "enclosures" | "gear"

export interface RsgProduct {
  id: string
  handle: string
  name: string
  subtitle: string
  category: ProductCategory
  price: number
  tag?: string
  image: string
  gallery?: string[]
  imageFit?: "cover" | "contain"
  summary: string
  highlights: string[]
  minSpace: string
  url: string
}

export const RSG_PROMO = {
  code: "BF20",
  discountPercent: 20,
  label: "20% off at checkout with code BF20",
  serviceDiscountLabel: "Military, first responders, medical & teachers save 15%",
}

export const RSG_COMPANY = {
  hq: "8336 Hilton Rd, Suite 300, Brighton, MI 48114",
  heritage: "Built on 100+ years of combined team experience & OptiShot heritage",
  customersServed: "18,000+ golfers served",
  installTimeline: "Installed and ready in 30 days or less",
  guarantee: "365-day money-back guarantee",
}

export const RSG_PRODUCTS: RsgProduct[] = [
  {
    id: "rsg-pro-studio-club",
    handle: "rsg-club-founder-card-studio-edition",
    name: "RSG Pro Studio | Club Edition",
    subtitle: "Complete Studio + Lifetime Club",
    category: "bundles",
    price: 16500,
    tag: "Flagship",
    image: "/images/pro-studio-club.png",
    gallery: [
      "/images/pro-studio-club.png",
      "/images/hero-studio.png",
      "/images/rsg-club-software.png",
    ],
    imageFit: "contain",
    summary:
      "American-made turn-key simulator pairing the RSG Pro dual-camera monitor, 4' × 10' stance mat, 9' × 12' × 5' full enclosure, and lifetime RSG Club access.",
    highlights: [
      "RSG Pro dual-camera simulator + 4' × 10' mat",
      "Lifetime RSG Club access (no recurring fees)",
      "Monthly swing analysis with coach Nick Bradley",
      "30-min studio consultation + 365-day guarantee",
    ],
    minSpace: "9' H × 12' W × 5' D+",
    url: "https://rsgolf.com/products/rsg-club-founder-card-studio-edition",
  },
  {
    id: "rsg-pro-studio-vanish",
    handle: "rsg-pro-studio-vanish-edition",
    name: "RSG Pro Studio | Vanish Edition",
    subtitle: "Retractable Multi-Use Studio",
    category: "bundles",
    price: 15000,
    tag: "Retractable",
    image: "/images/pro-studio-vanish-3.png",
    gallery: [
      "/images/pro-studio-vanish-3.png",
      "/images/pro-studio-vanish.png",
      "/images/pro-monitor.png",
    ],
    imageFit: "contain",
    summary:
      "Retracts into your ceiling on demand so garages and shared rooms convert back in minutes, powered by the RSG Pro launch monitor.",
    highlights: [
      "Ceiling-retractable enclosure system",
      "RSG Pro dual-camera tracking",
      "RSG Club Core platform included",
      "365-day money-back guarantee",
    ],
    minSpace: "9' H × 10' W × 12' D",
    url: "https://rsgolf.com/products/rsg-pro-studio-vanish-edition",
  },
  {
    id: "rsg-pro-studio",
    handle: "rsg-pro-studio-bundle",
    name: "RSG Pro | Studio Edition",
    subtitle: "Tour-Level Home Simulator",
    category: "bundles",
    price: 12650,
    tag: "Popular",
    image: "/images/pro-studio.jpg",
    gallery: [
      "/images/pro-studio.jpg",
      "/images/hero-studio.png",
      "/images/pro-monitor.png",
    ],
    imageFit: "cover",
    summary:
      "Combines tour-level dual-camera machine vision precision with a heavy-duty impact enclosure, turf hitting mat, and RSG Club Core.",
    highlights: [
      "RSG Pro Launch Monitor included",
      "Heavy-duty impact screen enclosure",
      "Installed & ready in 30 days or less",
      "365-day money-back guarantee",
    ],
    minSpace: "9' H × 10' W × 12' D",
    url: "https://rsgolf.com/products/rsg-pro-studio-bundle",
  },
  {
    id: "rsg-one-studio",
    handle: "rsg-one-studio-bundle",
    name: "RSG One | Studio Edition",
    subtitle: "Compact Turn-Key Bay",
    category: "bundles",
    price: 7250,
    image: "/images/one-studio-lifestyle.png",
    gallery: [
      "/images/one-studio-lifestyle.png",
      "/images/one-studio.png",
      "/images/one-monitor.png",
    ],
    imageFit: "cover",
    summary:
      "Build a dedicated golf bay with down-the-line optical tracking, full enclosure, and hitting mat sized for spare rooms and garages.",
    highlights: [
      "RSG One Launch Monitor included",
      "Compact hitting mat & enclosure",
      "RSG Club Core software included",
      "365-day money-back guarantee",
    ],
    minSpace: "8.5' H × 9' W × 10' D",
    url: "https://rsgolf.com/products/rsg-one-studio-bundle",
  },
  {
    id: "rsg-one-starter",
    handle: "rsg-one-starter-bundle",
    name: "RSG One | Starter Edition",
    subtitle: "Essential Home Practice Kit",
    category: "bundles",
    price: 3650,
    tag: "Starter",
    image: "/images/one-starter.png",
    gallery: [
      "/images/one-starter.png",
      "/images/one-starter-lifestyle.png",
      "/images/one-monitor.png",
    ],
    imageFit: "contain",
    summary:
      "Streamlined ready-to-play indoor setup combining the RSG One optical monitor with a 7' × 10' hitting net and 4' × 5' stance mat.",
    highlights: [
      "RSG One Launch Monitor included",
      "7' × 10' hitting net & 4' × 5' mat",
      "Works with real or foam golf balls",
      "365-day money-back guarantee",
    ],
    minSpace: "8' H × 8' W × 9' D",
    url: "https://rsgolf.com/products/rsg-one-starter-bundle",
  },
  {
    id: "multi-media-bundle",
    handle: "multi-media-bundle",
    name: "Multi-Media Bundle",
    subtitle: "Enclosure, Screen & Projector",
    category: "bundles",
    price: 3570,
    image: "/images/multimedia-bundle.png",
    gallery: ["/images/multimedia-bundle.png"],
    imageFit: "contain",
    summary:
      "Complete projection and impact enclosure package engineered to pair directly with RSG One or RSG Pro launch monitors.",
    highlights: [
      "High-density impact screen enclosure",
      "Short-throw simulator projection kit",
      "Complete framing & hardware included",
      "Built for indoor & garage spaces",
    ],
    minSpace: "9' H × 10' W × 12' D",
    url: "https://rsgolf.com/products/multi-media-bundle",
  },
  {
    id: "rsg-pro-monitor",
    handle: "rsg-pro-launch-monitor",
    name: "RSG Pro Launch Monitor",
    subtitle: "Overhead Dual-Camera Optical",
    category: "monitors",
    price: 7000,
    tag: "Pro",
    image: "/images/pro-monitor.png",
    gallery: ["/images/pro-monitor.png", "/images/hero-studio.png"],
    imageFit: "contain",
    summary:
      "Overhead dual-camera machine vision system built in Michigan for tour-grade ball and club telemetry with left- and right-handed play.",
    highlights: [
      "Dual-camera overhead machine vision",
      "Ball speed, spin, launch & club path",
      "RSG Club Core included free",
      "Designed & built in Michigan, USA",
    ],
    minSpace: "Overhead mount (9' H+)",
    url: "https://rsgolf.com/products/rsg-pro-launch-monitor",
  },
  {
    id: "rsg-one-monitor",
    handle: "rsg-one-launch-monitor",
    name: "RSG One Launch Monitor",
    subtitle: "Portable Down-the-Line Tracker",
    category: "monitors",
    price: 3000,
    image: "/images/one-monitor.png",
    gallery: ["/images/one-monitor.png", "/images/one-studio.png"],
    imageFit: "contain",
    summary:
      "Portable optical launch monitor featuring down-the-line machine vision tracking, spin-based ball physics, and quick indoor/outdoor setup.",
    highlights: [
      "Down-the-line optical tracking",
      "Accurate carry, total & spin data",
      "Works with real or foam balls",
      "365-day money-back guarantee",
    ],
    minSpace: "Floor mount (8' H+)",
    url: "https://rsgolf.com/products/rsg-one-launch-monitor",
  },
  {
    id: "rsg-square-pole-enclosure",
    handle: "rsg-premium-square-pole-enclosure",
    name: "SportScreen Square Pole",
    subtitle: "Blackout Impact Enclosure",
    category: "enclosures",
    price: 2400,
    image: "/images/square-pole-enclosure.jpg",
    gallery: ["/images/square-pole-enclosure.jpg"],
    imageFit: "cover",
    summary:
      "Modern simulator enclosure with matte black square framing, enhanced blackout protection, and high-density impact projection screen.",
    highlights: [
      "Matte black square pole framing",
      "High-density HD impact screen",
      "Enhanced ambient light blackout",
      "Easy bungee tension mounting",
    ],
    minSpace: "9' H × 10' W × 5' D",
    url: "https://rsgolf.com/products/rsg-premium-square-pole-enclosure",
  },
  {
    id: "rsg-pro-bay",
    handle: "pro-bay",
    name: "RSG Pro Bay Enclosure",
    subtitle: "Commercial-Grade Bay Kit",
    category: "enclosures",
    price: 2300,
    image: "/images/pro-bay.jpg",
    gallery: ["/images/pro-bay.jpg"],
    imageFit: "cover",
    summary:
      "Commercial and home golf simulator enclosure engineered in multiple sizes for crisp projection and heavy daily ball impact.",
    highlights: [
      "Multiple room widths available",
      "Heavy-duty padded safety valances",
      "Quiet impact screen weave",
      "Quick modular assembly",
    ],
    minSpace: "9' H × 10' W × 5' D",
    url: "https://rsgolf.com/products/pro-bay",
  },
  {
    id: "rsg-premium-enclosure",
    handle: "rsg-premium-enclosure",
    name: "RSG Premium Enclosure",
    subtitle: "Upgraded Light-Control Bay",
    category: "enclosures",
    price: 1470,
    image: "/images/premium-enclosure.jpg",
    gallery: ["/images/premium-enclosure.jpg"],
    imageFit: "cover",
    summary:
      "Upgraded padded simulator enclosure featuring enhanced projection contrast and side light-control panels.",
    highlights: [
      "Premium HD projection screen",
      "Extended side light-control wings",
      "Padded steel frame protection",
      "Fits RSG One & RSG Pro",
    ],
    minSpace: "8.5' H × 9' W × 5' D",
    url: "https://rsgolf.com/products/rsg-premium-enclosure",
  },
  {
    id: "rsg-standard-enclosure",
    handle: "rsg-standard-enclosure",
    name: "RSG Standard Enclosure",
    subtitle: "Full Padded Simulator Cage",
    category: "enclosures",
    price: 1200,
    image: "/images/standard-enclosure.jpg",
    gallery: ["/images/standard-enclosure.jpg"],
    imageFit: "cover",
    summary:
      "Complete padded enclosure designed to protect surrounding walls and ceilings while delivering clear simulator projection.",
    highlights: [
      "High-density impact screen",
      "Padded roof and side walls",
      "Steel frame quick-lock joints",
      "Built for garages & basements",
    ],
    minSpace: "8.5' H × 9' W × 5' D",
    url: "https://rsgolf.com/products/rsg-standard-enclosure",
  },
  {
    id: "rsg-portable-enclosure",
    handle: "rsg-portable-enclosure-1",
    name: "RSG Portable Enclosure",
    subtitle: "Folds Flat Against Wall",
    category: "enclosures",
    price: 1200,
    tag: "Compact",
    image: "/images/portable-enclosure.jpg",
    gallery: ["/images/portable-enclosure.jpg"],
    imageFit: "cover",
    summary:
      "Space-saving padded simulator enclosure that folds flat against the wall when your garage or room is needed for parking.",
    highlights: [
      "Folds flat in minutes",
      "High-density impact screen",
      "Padded roof & side protection",
      "Ideal for multi-use garages",
    ],
    minSpace: "8.5' H × 9' W × 5' D",
    url: "https://rsgolf.com/products/rsg-portable-enclosure-1",
  },
  {
    id: "golf-practice-enclosure",
    handle: "golf-care-practice-enclosure",
    name: "Golf Practice Enclosure",
    subtitle: "Full-Swing Training Cage",
    category: "enclosures",
    price: 499,
    image: "/images/practice-enclosure.jpg",
    gallery: ["/images/practice-enclosure.jpg"],
    imageFit: "cover",
    summary:
      "Dedicated indoor or outdoor training cage built for safe, full-swing practice with any club in your bag.",
    highlights: [
      "Complete protective net cage",
      "Full driver & wedge safety",
      "Fast tool-free setup",
      "Pairs with RSG One monitor",
    ],
    minSpace: "8' H × 8' W × 9' D",
    url: "https://rsgolf.com/products/golf-care-practice-enclosure",
  },
  {
    id: "rsg-club-lifetime",
    handle: "rsg-club-unlimited-lifetime-membership",
    name: "RSG Club Lifetime",
    subtitle: "Unlimited Courses & Play",
    category: "gear",
    price: 750,
    tag: "Lifetime",
    image: "/images/club-lifetime.png",
    gallery: ["/images/club-lifetime.png", "/images/rsg-club-engine.png"],
    imageFit: "contain",
    summary:
      "Unlock RSG Club for life with one purchase—no subscriptions, no renewals, free course upgrades, and unlimited online tournaments.",
    highlights: [
      "Full catalog of virtual courses",
      "Unlimited online tournaments & stakes",
      "Dedicated practice & gapping ranges",
      "One-time unlock, zero renewals",
    ],
    minSpace: "Digital software unlock",
    url: "https://rsgolf.com/products/rsg-club-unlimited-lifetime-membership",
  },
  {
    id: "rsg-center-strike-mat",
    handle: "center-strike-mat-no-cutout",
    name: "RSG Center Strike Mat",
    subtitle: "4' × 10' Pro Turf Hitting Mat",
    category: "gear",
    price: 799,
    image: "/images/center-strike-mat.jpg",
    gallery: ["/images/center-strike-mat.jpg"],
    imageFit: "cover",
    summary:
      "Commercial-grade 4' × 10' × 1.25\" high-density foam and turf mat engineered for natural iron compression without wrist fatigue.",
    highlights: [
      "10' W × 4' L × 1.25\" thick profile",
      "Left & right-handed center stance",
      "High-density shock-absorbing foam",
      "Real-tee compatible turf weave",
    ],
    minSpace: "4' × 10' floor footprint",
    url: "https://rsgolf.com/products/center-strike-mat-no-cutout",
  },
  {
    id: "terrashield",
    handle: "terrashield",
    name: "TerraShield Enclosure",
    subtitle: "Floor Projector Armor",
    category: "gear",
    price: 349.99,
    image: "/images/terrashield.jpg",
    gallery: ["/images/terrashield.jpg"],
    imageFit: "cover",
    summary:
      "Heavy-duty floor mount protective enclosure designed to shield short-throw golf simulator projectors from stray shots.",
    highlights: [
      "Protects floor-mounted projectors",
      "Adjustable angled projection window",
      "Built-in airflow ventilation",
      "Durable powder-coated steel",
    ],
    minSpace: "Floor mount unit",
    url: "https://rsgolf.com/products/terrashield",
  },
  {
    id: "usb-cable",
    handle: "usb-cable",
    name: "High-Speed USB Cable",
    subtitle: "10' USB 2.0 Data Link",
    category: "gear",
    price: 30,
    image: "/images/usb-cable.jpg",
    gallery: ["/images/usb-cable.jpg"],
    imageFit: "contain",
    summary:
      "10-foot high-speed shielded USB 2.0 cable (A-to-A) engineered for reliable low-latency launch monitor PC connections.",
    highlights: [
      "10' length for studio routing",
      "High-speed shielded data transfer",
      "Direct PC simulator link",
      "RSG OEM certified accessory",
    ],
    minSpace: "Accessory",
    url: "https://rsgolf.com/products/usb-cable",
  },
]

export interface ClubTelemetryPreset {
  club: string
  ballSpeed: number
  launchAngle: number
  backSpin: number
  carry: number
  total: number
  clubPath: string
  apexFt: number
}

export const CLUB_TELEMETRY_PRESETS: ClubTelemetryPreset[] = [
  {
    club: "Driver",
    ballSpeed: 158.4,
    launchAngle: 12.6,
    backSpin: 2420,
    carry: 264,
    total: 286,
    clubPath: "+1.2° In-Out",
    apexFt: 94,
  },
  {
    club: "7-Iron",
    ballSpeed: 118.2,
    launchAngle: 16.8,
    backSpin: 6850,
    carry: 168,
    total: 174,
    clubPath: "+0.4° Square",
    apexFt: 88,
  },
  {
    club: "PW",
    ballSpeed: 96.5,
    launchAngle: 24.2,
    backSpin: 8920,
    carry: 126,
    total: 129,
    clubPath: "-0.3° Square",
    apexFt: 76,
  },
]

export interface ClubTournament {
  id: string
  title: string
  format: string
  course: string
  players: number
  endsIn: string
  leaderScore: string
  reward: string
}

export const CLUB_TOURNAMENTS: ClubTournament[] = [
  {
    id: "ctp-oregon",
    title: "Closest to the Pin — Hole 7",
    format: "1 Hole · Live Stakes",
    course: "Oregon Dunes",
    players: 342,
    endsIn: "2d 14h",
    leaderScore: "1 ft 7 in",
    reward: "1,000 Coins",
  },
  {
    id: "stroke-palmer",
    title: "RSG Club Stroke Play",
    format: "18 Holes · HCP",
    course: "Palmer's Place",
    players: 618,
    endsIn: "4d 06h",
    leaderScore: "-6 (66)",
    reward: "Leaderboard",
  },
  {
    id: "ctp-coastal",
    title: "Coastal Challenge CTP",
    format: "Par 3 · 157 yds",
    course: "Coastal Challenge",
    players: 219,
    endsIn: "1d 19h",
    leaderScore: "2 ft 4 in",
    reward: "1,000 Coins",
  },
  {
    id: "oakhill-par3",
    title: "Oak Hill Par 3 Tourney",
    format: "4 Holes · Stroke Play",
    course: "Oak Hill Par 3",
    players: 184,
    endsIn: "3d 08h",
    leaderScore: "-3",
    reward: "1,000 Coins",
  },
]

export const RSG_COURSES = [
  "Oregon Dunes",
  "Palmer's Place",
  "Melbourne Golf Club",
  "Cog's Corner",
  "Desert Dunes",
  "Oak Hill Par 3",
  "Pines Paradise",
  "Coastal Challenge",
]

export interface RsgFaq {
  id: string
  question: string
  answer: string
}

export const RSG_FAQS: RsgFaq[] = [
  {
    id: "optishot",
    question: "What is your relation to OptiShot Golf?",
    answer:
      "Red Stakes Golf is the evolution of OptiShot Golf. Our team brings over 100 years of combined simulator experience, serving 18,000+ customers while designing and building RSG One and RSG Pro in Brighton, Michigan.",
  },
  {
    id: "usa-made",
    question: "Is Red Stakes Golf made in the USA?",
    answer:
      "Yes. Red Stakes Golf hardware, machine-vision tracking, and software are engineered, assembled, and supported from Brighton, Michigan.",
  },
  {
    id: "rsg-club",
    question: "What is RSG Club Core vs Lifetime?",
    answer:
      "Every simulator includes free access to RSG Club Core for courses, ranges, and select events. RSG Club Lifetime ($750) unlocks the full course catalog and unlimited online tournaments with zero recurring fees.",
  },
  {
    id: "install",
    question: "How fast can my studio be installed?",
    answer:
      "After purchase, the RSG team schedules a 30-minute consultation to review your room and setup options. Systems can be installed and ready to play in 30 days or less.",
  },
  {
    id: "guarantee",
    question: "How does the 365-day money-back guarantee work?",
    answer:
      "Try your Red Stakes Golf system in your own space for a full year. Return it within 365 days—no questions asked—with US-based support.",
  },
  {
    id: "discounts",
    question: "Do military, first responders, medical & teachers save?",
    answer:
      "Yes. Active/veteran military, first responders, medical workers, and teachers save 15% on Red Stakes Golf hardware and bundles.",
  },
]
