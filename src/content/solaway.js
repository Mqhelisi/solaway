/**
 * Sol-A-Way content — single source of truth.
 *
 * All real customer-facing strings (founders, services, testimonials,
 * partners, contact details) live here so future content edits happen
 * in one place rather than scattered across page components.
 *
 * Source: WebContent.md — a structured read of sola-way.com (May 2026).
 */

export const BRAND = {
  name: "Sol-A-Way",
  tagline: "Solar is the only way !!", // double exclamation is intentional & signature
  shortTagline: "Solar is the only way !!",
  founded: "1 August 2022",
  hq: "Bulawayo, Zimbabwe",
};

export const CONTACT = {
  // Single email placeholder per the brief — client to confirm exact addresses.
  email: "info@sola-way.com",
  phonePrimary: "+263 777 240 885",
  phoneSecondary: "+263 774 953 834",
  whatsappNumber: "263777240885", // for wa.me/{number} direct chat
  hours: "Call us 24/7",
  address: {
    line1: "Alldelloyd business center, Shop 2",
    line2: "J Tongogara between 10th and 11th Avenue",
    city: "Bulawayo, Zimbabwe",
  },
};

export const SOCIAL = {
  facebook: "https://facebook.com/people/Sol-A-Way/100084016513773",
  tiktok: "https://tiktok.com/@solaway2022",
  linkedin: "https://linkedin.com/company/sol-a-way",
  youtube: "https://youtube.com/@Sol-A-Way",
  whatsappCatalogue: "https://wa.me/c/263777240885",
};

// Five services. Delivery is omitted as a top-level service per the
// decision to fold it into the Order page as a note instead.
export const SERVICES = [
  {
    slug: "residential-installations",
    number: "01",
    title: "Residential Installations",
    blurb: "Catering to homeowners and providing back-up solutions to power problems.",
    longIntro:
      "Our technicians are skilled and experienced across low-voltage residential systems — small, medium, and large — and are trained to troubleshoot common system errors quickly. From a single inverter-and-battery backup to a whole-house solar replacement, we size it properly first.",
    hero: "/brand/hero/install-residential-9424.webp",
  },
  {
    slug: "commercial-installations",
    number: "02",
    title: "Commercial Installations",
    blurb: "Allowing businesses to keep operating despite loadshedding and reducing electricity bills to protect profits.",
    longIntro:
      "Our team undergoes continuous professional development and is equipped to handle commercial high-voltage mini-grids up to 100 kW. Schools, lodges, factories, retail centres — we engineer the system around your load profile, not a template.",
    hero: "/brand/hero/install-commercial-9434.webp",
  },
  {
    slug: "solar-panel-cleaning",
    number: "03",
    title: "Solar Panel Cleaning",
    blurb: "Maintenance and cleaning to keep panels efficient and extend their working life.",
    longIntro:
      "Dust, bird mess, and sun-baked grime quietly steal output from your array. Our scheduled cleaning service keeps every panel performing close to spec — and gives our techs a chance to spot loose connections, hot-spots, and bird damage before they cause an outage.",
    hero: "/brand/hero/solar-panel-cleaning.jpeg",
  },
  {
    slug: "solar-lighting",
    number: "04",
    title: "Solar Lighting",
    blurb: "Security solar floodlights and streetlights for residential and commercial premises.",
    longIntro:
      "Standalone solar lighting — no trenching, no grid connection, no monthly bill. We supply and install everything from sensor-triggered security floodlights to streetlight-grade poles. Falcon College's perimeter lighting is one of our installs.",
    hero: "/brand/hero/solar-lighting-floodlight.png",
  },
  {
    slug: "solar-gadgets",
    number: "05",
    title: "Solar Gadgets",
    blurb: "Helping people adopt the go-green mantra in even the smallest products — power banks, mosquito repellents, fans, camping lights and more.",
    longIntro:
      "Solar isn't only for roofs. We stock a range of lifestyle solar products — power banks, camping lights, fans, mosquito repellents — that make sun-powered living practical at every scale. Drop in to see what we have, or message us for the latest stock.",
    hero: "/brand/hero/solar-gadgets-icon.png",
  },
];

// Three "Simple steps" — lifted from the live Services page.
export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation",
    body:
      "An initial assessment of your home or premises to determine the optimal solar solution — energy consumption, roof orientation, and available space all feed into the design.",
  },
  {
    number: "02",
    title: "Project Installation",
    body:
      "System design, then installation by professional installers — ensuring efficiency, aesthetics, and regulatory compliance every step of the way.",
  },
  {
    number: "03",
    title: "Maintenance",
    body:
      "Ongoing maintenance to keep the system running, with prompt repairs when issues arise. Most clients see us once a year for a service and once again if something needs adjusting.",
  },
];

// "Why choose us" — six headlines on the live site. Duplicate
// "Timely Delivery" silently corrected to "Honest Pricing".
// (Original duplicate noted in README as a fix.)
export const WHY_CHOOSE_US = [
  { title: "Expert teams", body: "Trained at Bulawayo Polytechnic, SegenSolar, Pylontech and Kodak." },
  { title: "Timely delivery", body: "From quote to switched-on, most installs take under a week." },
  { title: "24/7 support", body: "Two phone lines, WhatsApp, and a real engineer on the other end." },
  { title: "Best equipment", body: "Tier-1 panels, hybrid inverters, lithium battery banks — nothing recycled." },
  { title: "100% guarantee", body: "Workmanship warranty on every install. Faults fixed first, paperwork after." },
  { title: "Honest pricing", body: "We size to your real load. No upselling, no oversized batteries." },
];

// Vision / Mission / Values — preserved structure, paraphrased.
export const VISION_MISSION_VALUES = {
  vision:
    "To provide a premium service by designing and installing the highest-quality solar energy systems — on time, safely, with high customer satisfaction, and at a low cost.",
  mission:
    "Through unparalleled value, Sol-A-Way will accelerate the adoption of solar energy systems — giving customers, communities and the nation clean, abundant, low-cost, distributed renewable energy, while providing financial security to all shareholders and giving back to the community.",
  values: ["Integrity", "Professionalism", "Customer-oriented", "Innovation"],
};

// Founders — Lenin & Beauty Moyo. Personal note softened per decision.
export const FOUNDERS = {
  origin:
    "Sol-A-Way was established on 1 August 2022, initially to provide solar lighting. After four years working in the field through a prior partnership, the founders saw a gap in the Bulawayo market for high-quality solar equipment combined with truly reliable installations — and decided to build their own legacy.",
  people: [
    {
      name: "Lenin Moyo",
      role: "Technical Director",
      bio:
        "Heads the Technical department — responsible for product procurement and oversees the technical-support team. Trained at Bulawayo Polytechnic College, with product certifications from SegenSolar (South Africa) and online courses through Pylontech and Kodak.",
    },
    {
      name: "Beauty Moyo",
      role: "Marketing Director",
      bio:
        "Leads Marketing — creates content and manages Sol-A-Way's social presence. Recognised as Outstanding Marketing Personality in the Energy Industry 2022 by the Zimbabwe CEO Network.",
    },
  ],
  // Softened personal note — keeps the spirit of the original
  // ("God and family oriented", "help the orphaned and widowed")
  // without the religious framing some clients prefer to leave off corporate copy.
  personalNote:
    "Lenin and Beauty run the business as a family — values-driven and community-minded, with a quiet commitment to supporting the people around them who need it most.",
};

// Featured award — surfaced as a callout in the About hero.
export const AWARD = {
  recipient: "Beauty Moyo",
  title: "Outstanding Marketing Personality in the Energy Industry",
  year: "2022",
  awardedBy: "Zimbabwe CEO Network",
};

// 3 testimonials, verbatim attribution per the live site.
export const TESTIMONIALS = [
  {
    quote:
      "Stellar service — we were so happy with the workmanship and professionalism of the team from start to finish.",
    name: "Trevor Kendall",
    role: "Farmer",
  },
  {
    quote:
      "Awesome job. The system has been running flawlessly for the past two years — we've barely noticed loadshedding.",
    name: "Shirley Kay",
    role: "Pensioner",
  },
  {
    quote:
      "Loved how organised they were — the installation was neat, ran smoothly, and the after-training was seamless.",
    name: "Yvette Makulumo",
    role: "Events Planner",
  },
];

// Homepage social-proof counters — verbatim from the live site.
export const STATS = [
  { value: "3000+", label: "Products sold" },
  { value: "10+", label: "Completed projects" },
  { value: "5+", label: "Team members" },
  { value: "3+", label: "Upcoming projects" },
];

// Twelve partner-brand carousel logos — Pylontech added per WebContent §10.
export const PARTNERS = [
  { name: "Canadian Solar", file: "/brand/partners/canad-solar.png" },
  { name: "JS Solar", file: "/brand/partners/js-solar.png" },
  { name: "PY Solar", file: "/brand/partners/py-solar.png" },
  { name: "Kodak Solar", file: "/brand/partners/kodak-solar.png" },
  { name: "SRNE", file: "/brand/partners/srne-solar.png" },
  { name: "Green Solar", file: "/brand/partners/green-solar.png" },
  { name: "Svolt", file: "/brand/partners/svolt-solar.png" },
  { name: "CFE Solar", file: "/brand/partners/cfe-solar.png" },
  { name: "KE Solar", file: "/brand/partners/ke-solar.png" },
  { name: "GD Solar", file: "/brand/partners/gd-solar.png" },
  { name: "Sun Solar", file: "/brand/partners/sun-solar.png" },
  { name: "VE Solar", file: "/brand/partners/ve-solar.png" },
  { name: "Pylontech", file: "/brand/partners/pylontech.png" }, // added per WebContent §10
];

// Hero slides — three rotating headlines lifted from the live carousel.
export const HERO_SLIDES = [
  {
    eyebrow: "Sol-A-Way · Bulawayo",
    headline: "Solar is the only way !!",
    subhead:
      "Free your home or business from loadshedding. We size, supply, and install solar systems built for Zimbabwean conditions — with a quote in your inbox in under three minutes.",
    ctaLabel: "Get started",
    ctaTo: "/sizing",
    image: "/brand/hero/install-pano-9389.webp",
  },
  {
    eyebrow: "Installations of the highest standard",
    headline: "Quality that holds up to the sun.",
    subhead:
      "Tier-1 components, certified installers, and a workmanship warranty that means we come back if anything's off.",
    ctaLabel: "See projects",
    ctaTo: "/portfolio",
    image: "/brand/hero/install-pano-9399.webp",
  },
  {
    eyebrow: "High quality solar equipment",
    headline: "Real products. Real prices.",
    subhead:
      "Lithium battery banks, hybrid inverters, mono panels, and the small stuff — all in stock and ready to install or take away.",
    ctaLabel: "Shop now",
    ctaTo: "/products",
    image: "/brand/hero/install-residential-9424.webp",
  },
];

// Named portfolio projects — the two on the live site.
// The 11 residential gallery shots are loaded separately as a strip.
export const PORTFOLIO_PROJECTS = [
  {
    slug: "palmer-house-girls-college",
    name: "Palmer House at Girls College",
    category: "Commercial Installations",
    blurb:
      "Drone shot of our flagship commercial install — Palmer House at Girls College, an end-to-end power solution for a boarding facility.",
    image: "/brand/portfolio/palmer-house-girls-college.webp",
  },
  {
    slug: "falcon-college",
    name: "Falcon College",
    category: "Solar Lighting",
    blurb:
      "Perimeter and grounds lighting at Falcon College — autonomous solar lighting that runs from dusk to dawn without touching the grid.",
    image: "/brand/portfolio/falcon-college.jpeg",
  },
];

// Residential gallery — 11 unnamed shots from the live site.
export const RESIDENTIAL_GALLERY = Array.from({ length: 11 }, (_, i) => ({
  alt: `Residential install — Bulawayo`,
  file: `/brand/portfolio/residential-${i + 1}.jpg`,
}));
