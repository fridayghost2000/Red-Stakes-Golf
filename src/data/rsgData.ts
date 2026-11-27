export type ProductCategory = "monitors" | "bundles" | "membership"

export interface RsgProduct {
  id: string
  handle: string
  name: string
  subtitle: string
  category: ProductCategory
  price: number
  tag?: string
  summary: string
  highlights: string[]
  minSpace: string
  url: string
}

export const RSG_PRODUCTS: RsgProduct[] = [
  {
    id: "rsg-pro-studio-club",
    handle: "rsg-club-founder-card-studio-edition",
    name: "RSG Pro Studio | Club Edition",
    subtitle: "Complete Turn-Key Simulator + Club Access",
    category: "bundles",
    price: 2499,
    tag: "Flagship",
    summary:
      "All-in-one American-made indoor golf simulator with dual optical tracking, hitting mat, enclosure, and RSG Club online play.",
    highlights: [
      "Full club & ball swing telemetry",
      "RSG Club online competitive play",
      "365-Day Money Back Guarantee",
      "Built & supported in the USA",
    ],
    minSpace: "9' H × 10' W × 12' D",
    url: "https://rsgolf.com/products/rsg-club-founder-card-studio-edition",
  },
  {
    id: "rsg-pro-studio",
    handle: "rsg-pro-studio-bundle",
    name: "RSG Pro | Studio Edition",
    subtitle: "Turn-Key Home & Garage Simulator",
    category: "bundles",
    price: 2199,
    tag: "Popular",
    summary:
      "Everything needed to build your indoor golf space—featuring the RSG Pro Launch Monitor, impact screen enclosure, and turf mat.",
    highlights: [
      "RSG Pro Launch Monitor included",
      "Heavy-duty impact enclosure",
      "Works with all clubs in your bag",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "9' H × 10' W × 12' D",
    url: "https://rsgolf.com/products/rsg-pro-studio-bundle",
  },
  {
    id: "rsg-one-studio",
    handle: "rsg-one-studio-bundle",
    name: "RSG One | Studio Edition",
    subtitle: "Compact Turn-Key Simulator",
    category: "bundles",
    price: 1599,
    summary:
      "Designed for tighter spaces without sacrificing full-club accuracy. Ideal for spare rooms, basements, and compact garages.",
    highlights: [
      "RSG One Launch Monitor included",
      "Compact hitting mat & net/screen",
      "Fast 15-minute setup",
      "365-Day Money Back Guarantee",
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
    price: 899,
    tag: "Best Value",
    summary:
      "An accessible entry into indoor golf simulation. Practice with real clubs or foam balls anytime.",
    highlights: [
      "RSG One Launch Monitor + hitting mat",
      "Instant swing path & face feedback",
      "Compact footprint for any room",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "8' H × 8' W × 9' D",
    url: "https://rsgolf.com/products/rsg-one-starter-bundle",
  },
  {
    id: "rsg-pro-monitor",
    handle: "rsg-pro-launch-monitor",
    name: "RSG Pro Launch Monitor",
    subtitle: "Dual-Sensor Optical Launch Monitor",
    category: "monitors",
    price: 999,
    summary:
      "Standalone precision launch monitor engineered in the USA for serious practice, club gapping, and online tournaments.",
    highlights: [
      "Ball speed, launch angle & spin",
      "Clubhead speed & face angle",
      "Zero subscription required for range",
      "USB-C & wireless connectivity",
    ],
    minSpace: "Monitor only (8' H+)",
    url: "https://rsgolf.com/products/rsg-pro-launch-monitor",
  },
  {
    id: "rsg-one-monitor",
    handle: "rsg-one-launch-monitor",
    name: "RSG One Launch Monitor",
    subtitle: "Everyday Optical Swing Tracker",
    category: "monitors",
    price: 599,
    summary:
      "Lightweight, portable launch monitor built for all clubs, indoor practice, and casual course rounds.",
    highlights: [
      "Accurate carry & total distance",
      "Works with real or foam balls",
      "Portable indoor/outdoor design",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "Monitor only (8' H+)",
    url: "https://rsgolf.com/products/rsg-one-launch-monitor",
  },
]

export interface ClubTelemetryPreset {
  club: string
  ballSpeed: string
  launchAngle: string
  backSpin: string
  carry: string
  total: string
  clubPath: string
}

export const CLUB_TELEMETRY_PRESETS: ClubTelemetryPreset[] = [
  {
    club: "Driver",
    ballSpeed: "158.4 mph",
    launchAngle: "12.6°",
    backSpin: "2,420 rpm",
    carry: "264 yds",
    total: "286 yds",
    clubPath: "+1.2° In-Out",
  },
  {
    club: "7-Iron",
    ballSpeed: "118.2 mph",
    launchAngle: "16.8°",
    backSpin: "6,850 rpm",
    carry: "168 yds",
    total: "174 yds",
    clubPath: "+0.4° Square",
  },
  {
    club: "PW",
    ballSpeed: "96.5 mph",
    launchAngle: "24.2°",
    backSpin: "8,920 rpm",
    carry: "126 yds",
    total: "129 yds",
    clubPath: "-0.3° Square",
  },
]

export interface RsgFaq {
  id: string
  question: string
  answer: string
}

export const RSG_FAQS: RsgFaq[] = [
  {
    id: "usa-made",
    question: "Is Red Stakes Golf made in the USA?",
    answer:
      "Yes. Red Stakes Golf hardware and simulator systems are engineered, assembled, and supported in the United States.",
  },
  {
    id: "optishot",
    question: "What is your relation to OptiShot Golf?",
    answer:
      "Red Stakes Golf was created by the experienced team behind indoor golf simulation pioneers, bringing next-generation optical accuracy and modern software together under RSG.",
  },
  {
    id: "rsg-club",
    question: "What is the RSG Club?",
    answer:
      "RSG Club is our connected simulator platform where you can play iconic courses, track round-by-round stats, and compete in online tournaments with players worldwide.",
  },
  {
    id: "space",
    question: "Do I need a lot of space to set up a simulator?",
    answer:
      "No. Most setups fit comfortably in a standard garage, basement, or spare room. Use the Room Space Checker above to verify your exact dimensions.",
  },
  {
    id: "skill",
    question: "Is Red Stakes Golf for serious or casual players?",
    answer:
      "Both. Serious golfers get reliable ball and club data for gapping and swing work, while casual players and families enjoy effortless course play.",
  },
]
