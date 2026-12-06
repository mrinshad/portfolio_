/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE CONTENT LIVES HERE.
 *  Edit this file to change copy, links, stats and images.
 * ─────────────────────────────────────────────────────────────
 *
 *  ASSETS live in /public/assets:
 *    hero/      transparent cut-out portrait (+ optional transparent video)
 *    ventures/  16:11 card images
 *    voices/    4:5 testimonial images
 *    projects/  full screenshot galleries per project (for future case studies)
 */
const ASSET_BASE = "/assets";

const asset = (path: string) => `${ASSET_BASE}/${path}`;

export const site = {
  name: "Mohammed Rinshad P.",
  /** Shown as the giant two-line hero name — one entry per line. */
  heroName: ["Mohammed", "Rinshad"],
  shortName: "Mohammed Rinshad",

  meta: {
    title: "Mohammed Rinshad P. (mrinshad) — Co-founder & Full-Stack Engineer",
    description:
      "Official portfolio of Mohammed Rinshad P. (mrinshad), a co-founder and full-stack engineer from Morayur, Kerala, building Byten, EduByte, byteSTRATA, and byteFlow.",
    /** Canonical origin (mrinshad.site redirects here). */
    url: "https://www.mrinshad.site",
    handle: "mrinshad",
    instagramHandle: "rrinshad._",
    location: "Morayur, Malappuram, Kerala, India",
    keywords: [
      "Mohammed Rinshad",
      "Mohammed Rinshad P",
      "Mohammed Rinshad P.",
      "Rinshad",
      "Rinshad Morayur",
      "mrinshad",
      "mrinshad.site",
      "rrinshad._",
      "Rinshad Kerala",
      "full-stack engineer",
      "software engineer Kerala",
      "co-founder",
      "technical lead",
      "Byten",
      "ERP developer",
      "Next.js developer",
      "React developer",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "EduByte",
      "byteSTRATA",
      "byteFlow",
    ],
  },

  nav: [
    { label: "Story", href: "#story" },
    { label: "Ventures", href: "#ventures" },
    { label: "Impact", href: "#impact" },
    { label: "Experience", href: "#experience" },
    { label: "Voices", href: "#voices" },
    { label: "Contact", href: "#contact" },
  ],

  hero: {
    roles: ["Co-founder", "Full-Stack Engineer", "Technical Lead"],
    title: "Building ideas into products that matter.",
    blurb:
      "Co-founder and full-stack engineer. I lead small teams and turn business ideas into software that ships — from architecture to production.",
    scrollCue: "Scroll to enter",
    // Transparent cut-out, 3:2 landscape (1536×1024), subject centred and cut off at the bottom.
    portrait: asset("hero/mohammed-rinshad-portrait.webp"),
    portraitAlt:
      "Portrait of Mohammed Rinshad P. (mrinshad), Co-founder & Full-Stack Engineer",
    /**
     * Optional looping hero video. It MUST have a transparent background,
     * or it shows as a box behind you (plain .mp4 / H.264 can't be transparent).
     *   webm: VP9 with alpha  → Chrome, Firefox, Edge
     *   mov:  HEVC with alpha → Safari (iOS/macOS)
     * Leave as null to use the transparent still portrait above.
     */
    video: null as { webm: string; mov?: string } | null,
    // video: { webm: "/assets/hero/hero.webm", mov: "/assets/hero/hero.mov" },
  },

  marquee: [
    "Build With Purpose",
    "Keep It Simple",
    "Take Ownership",
    "Stay Curious",
  ],

  verse: {
    text: "Indeed, with hardship comes ease.",
    source: "Surah Ash-Sharh · 94:6",
  },

  story: {
    eyebrow: "The Story",
    heading: "Building with purpose. Engineering with conviction.",
    paragraphs: [
      "I'm Mohammed Rinshad P. (mrinshad), a software engineer and co-founder from Morayur, Malappuram, Kerala, India, passionate about building products that solve real-world business problems. My work spans frontend engineering, backend architecture, database design, and cloud infrastructure. Through Byten, I've been building and leading a small engineering team, turning ideas into practical software across different business domains.",
      "I believe good engineering isn't about making things unnecessarily complex. It's about understanding the problem, making thoughtful decisions, and delivering solutions that work.",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Socket.IO",
      "ERP & SaaS Systems",
      "Cloudflare",
    ],
    // DRAFT descriptions — rewrite in your own words (or set body to "" to hide).
    principles: [
      {
        title: "Build with purpose.",
        body: "Every feature should earn its place. I start from the real business problem, not the technology, and build what actually moves it forward.",
      },
      {
        title: "Keep it simple.",
        body: "Complexity is easy; clarity is hard. I favour straightforward architecture that a small team can understand, maintain, and extend.",
      },
      {
        title: "Take ownership.",
        body: "From the first schema to the production deploy, I own the outcome — including the unglamorous parts that make software dependable.",
      },
      {
        title: "Stay curious.",
        body: "New domains, new tools, new problems. Curiosity is how a small team keeps shipping software that feels bigger than it is.",
      },
    ],
  },

  ventures: {
    eyebrow: "Selected Ventures",
    heading: "Products built, shipped, and running.", // DRAFT
    items: [
      {
        name: "Byten",
        category: "Software & Technology",
        year: "2025 — Now",
        outcome:
          "7 products developed, 2 live in production, 4 client deployments.",
        blurb:
          "Co-founded a software development venture and lead a team of three developers, building business applications and software products across different domains.",
        image: asset("ventures/byten.webp"),
        imageAlt: "Byten software development venture led by Mohammed Rinshad",
      },
      {
        name: "EduByte",
        category: "Education Technology / ERP",
        year: "2025",
        outcome:
          "Live at a school with 186 students and 33 staff, replacing Excel-based fee tracking.",
        blurb:
          "A school management and accounting platform covering student enrollment, fee collection, payroll, transport, and financial operations.",
        image: asset("ventures/edubyte.webp"),
        imageAlt: "EduByte school management and ERP platform interface",
      },
      {
        name: "byteSTRATA",
        category: "Industrial ERP",
        year: "2026",
        outcome: "16 modules, 25 backend services, and 14 reports.",
        blurb:
          "An ERP platform for quarry and crusher businesses, covering dispatch, inventory, party ledgers, financial management, and reporting.",
        image: asset("ventures/bytestrata.webp"),
        imageAlt: "byteSTRATA industrial ERP platform dashboard",
      },
      {
        name: "byteFlow",
        category: "Productivity / Project Management",
        year: "2026",
        outcome:
          "56 REST endpoints and 31 real-time Socket.IO events. Used daily by the Byten team.",
        blurb:
          "A Kanban-based project management application for organising tasks, tracking progress, and managing team workflows.",
        image: asset("ventures/byteflow.webp"),
        imageAlt: "byteFlow Kanban project management application",
      },
    ],
  },

  impact: {
    eyebrow: "By The Numbers",
    heading: "The work, measured.", // DRAFT
    stats: [
      { value: "3", label: "Developers led" },
      { value: "7", label: "Products developed" },
      { value: "2", label: "Products live in production" },
      { value: "4", label: "Client deployments" },
    ],
  },

  experience: {
    eyebrow: "Experience",
    heading: "Where I've built.",
    since: "2021 — Now",
    roles: [
      {
        company: "Byten",
        role: "Co-founder & Lead Developer",
        period: "2025 — Now",
        location: "Remote",
        current: true,
      },
      {
        company: "TCS",
        role: "Full-Stack Developer",
        period: "2025 — 2026",
        location: "Chennai",
        current: false,
      },
      {
        company: "Veynad",
        role: "Full-Stack Developer · Contract",
        period: "2025",
        location: "Melbourne · Remote",
        current: false,
      },
      {
        company: "Griantek",
        role: "Full-Stack Developer",
        period: "2024 — 2025",
        location: "Kochi",
        current: false,
      },
      {
        company: "Wizzo",
        role: "Full-Stack Developer",
        period: "2021 — 2022",
        location: "Chemmad",
        current: false,
      },
    ],
    educationEyebrow: "Education",
    education: [
      {
        degree: "B.Tech, Computer Science (Data Science)",
        school: "Mar Athanasius College of Engineering",
        period: "2021 — 2024",
      },
      {
        degree: "Diploma, Computer Engineering",
        school: "AKNM GPTC Thirurangadi",
        period: "2018 — 2021",
      },
    ],
  },

  voices: {
    eyebrow: "Voices",
    heading: "What they say.",
    items: [
      {
        quote:
          "EduByte has made managing our school's daily operations much easier. We can now handle student records, fee collection, and accounting in one place instead of relying on spreadsheets. The system has helped us save time, stay organised, and manage our work more efficiently.",
        name: "School Management Team",
        role: "EduByte",
        // Kids covE School website — the EduByte client.
        image: asset("voices/edubyte.webp") as string | null,
        imageAlt: "EduByte testimonial from School Management Team",
      },
    ],
  },

  contact: {
    eyebrow: "Let's Build",
    heading: "Have an idea worth building?", // DRAFT
    body: "Let's turn it into a product. I read every message I'm sent.", // DRAFT
    email: "rinshadmorayur09@gmail.com",
    signature: "Mohammed Rinshad",
    tagline: "Designed & built with conviction.",
    copyright: "© 2026 Mohammed Rinshad P. All rights reserved.",
    socials: [
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mrinshad/" },
      { label: "GitHub", href: "https://github.com/mrinshad" },
      { label: "Instagram", href: "https://www.instagram.com/rrinshad._/" },
    ],
  },
} as const;

/** Hero entrance baseline — matches the preloader (800ms count + ~350ms wipe). */
export const REVEAL_DELAY = 1150;
