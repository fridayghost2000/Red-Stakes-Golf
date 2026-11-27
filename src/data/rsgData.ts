export type ProductCategory = "monitors" | "bundles"

export interface RsgProduct {
  id: string
  handle: string
  name: string
  subtitle: string
  category: ProductCategory
  price: number
  image: string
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
    subtitle: "Complete Turn-Key Simulator + RSG Club Engine",
    category: "bundles",
    price: 16500,
    image: "/products/rsg-pro-studio-club.png",
    tag: "Flagship",
    summary:
      "Premium American-made indoor golf simulator with dual-camera overhead precision, 9' × 12' × 5' full enclosure, HD projector, 4' × 10' stance mat, and RSG Club game engine.",
    highlights: [
      "RSG Pro Dual-Camera Overhead Simulator",
      "9' × 12' × 5' full enclosure & HD projector",
      "4' × 10' stance mat + RSG Club game engine",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "9' H × 12' W × 14' D",
    url: "https://rsgolf.com/products/rsg-club-founder-card-studio-edition",
  },
  {
    id: "rsg-pro-studio",
    handle: "rsg-pro-studio-bundle",
    name: "RSG Pro | Studio Edition",
    subtitle: "Dual-Camera Overhead Studio Setup",
    category: "bundles",
    price: 12650,
    image: "/products/rsg-pro-studio.jpg",
    tag: "Popular",
    summary:
      "The pinnacle of home golf simulation. RSG Pro combines tour-level dual-camera precision with a complete professional studio enclosure, projector, and hitting surface.",
    highlights: [
      "RSG Pro Overhead Dual-Camera System",
      "Full studio enclosure & HD projector",
      "Works with all clubs in your bag",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "9' H × 12' W × 14' D",
    url: "https://rsgolf.com/products/rsg-pro-studio-bundle",
  },
  {
    id: "rsg-one-studio",
    handle: "rsg-one-studio-bundle",
    name: "RSG One | Studio Edition",
    subtitle: "Complete Dedicated Golf Bay",
    category: "bundles",
    price: 7250,
    image: "/products/rsg-one-studio.png",
    summary:
      "Build your dedicated golf bay with professional precision. Combines RSG One down-the-line tracking with a full enclosure, projector, and premium hitting surface.",
    highlights: [
      "RSG One Launch Monitor included",
      "Full enclosure, projector & hitting mat",
      "Spin-based shot shape & full telemetry",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "8.5' H × 10' W × 12' D",
    url: "https://rsgolf.com/products/rsg-one-studio-bundle",
  },
  {
    id: "rsg-one-starter",
    handle: "rsg-one-starter-bundle",
    name: "RSG One | Starter Edition",
    subtitle: "Streamlined Ready-to-Play Setup",
    category: "bundles",
    price: 3650,
    image: "/products/rsg-one-starter.png",
    tag: "Best Value",
    summary:
      "Experience professional-grade data tracking in a streamlined, ready-to-play setup. Combines the RSG One camera and sensor system with everything needed to start hitting.",
    highlights: [
      "RSG One Launch Monitor + hitting mat",
      "Instant swing path & face feedback",
      "Compact footprint for home or garage",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "8.5' H × 9' W × 10' D",
    url: "https://rsgolf.com/products/rsg-one-starter-bundle",
  },
  {
    id: "rsg-pro-monitor",
    handle: "rsg-pro-launch-monitor",
    name: "RSG Pro Launch Monitor",
    subtitle: "Dual-Camera Overhead Precision",
    category: "monitors",
    price: 7000,
    image: "/products/rsg-pro-monitor.png",
    summary:
      "RSG Pro delivers premium club and ball data through a dual-camera system built in the USA for consistency, gapping, and competitive online play.",
    highlights: [
      "Ball speed, launch angle & spin",
      "Clubhead speed, path & face angle",
      "Left- and right-handed friendly",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "Overhead mount (9' H+)",
    url: "https://rsgolf.com/products/rsg-pro-launch-monitor",
  },
  {
    id: "rsg-one-monitor",
    handle: "rsg-one-launch-monitor",
    name: "RSG One Launch Monitor",
    subtitle: "Down-the-Line Optical Tracking",
    category: "monitors",
    price: 3000,
    image: "/products/rsg-one-monitor.png",
    summary:
      "Designed for convenience and built for performance, the RSG One features down-the-line tracking and delivers advanced shot data and spin-based shot shape from home.",
    highlights: [
      "Accurate carry & total distance",
      "Spin-based shot shape tracking",
      "Portable indoor/outdoor setup",
      "365-Day Money Back Guarantee",
    ],
    minSpace: "Down-the-line (8.5' H+)",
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
      "No. Most setups fit comfortably in a standard garage, basement, or spare room.",
  },
  {
    id: "skill",
    question: "Is Red Stakes Golf for serious or casual players?",
    answer:
      "Both. Serious golfers get reliable ball and club data for gapping and swing work, while casual players and families enjoy effortless course play.",
  },
]
