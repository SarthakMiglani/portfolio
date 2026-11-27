const p = (name) => `/projects/${name}`;
const gh = (repo) => `https://github.com/SarthakMiglani/${repo}`;

// frame: "phone" shows tall screenshots side by side, "screen" shows a wide screenshot.
export const projects = [
  {
    id: "latch",
    title: "Latch",
    fullTitle: "Latch: Automated Network Authentication",
    details: [
      "Automated background authentication",
      "Clean, native UI with Jetpack Compose",
      "Secure on-device credential storage",
      "Efficient, battery-friendly processing",
      "Modern, testable app architecture",
    ],
    platform: "Android",
    tagline: "Gets you through captive-portal Wi-Fi without typing your login again.",
    summary:
      "A native Android app that logs you into captive-portal networks, like university and public hotspots, using credentials saved on the device.",
    points: [
      "Authentication runs in the background",
      "Credentials stored on the device",
      "Interface built entirely in Jetpack Compose",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3"],
    frame: "phone",
    shots: [p("latch_landing.jpg"), p("latch3.png"), p("latch4.png"), p("latch5.png")],
    links: [{ label: "Source", href: gh("auto-net-connector") }],
  },
  {
    id: "vakeel",
    title: "Vakeel.ai",
    fullTitle: "Vakeel.ai: Your AI Legal Assistant",
    details: [
      "AI-powered document analysis and risk detection",
      "Instant, customized contract generation",
      "Legal conversation analyzer with summaries",
      "Mobile document scanner (OCR)",
      "Interface built with Jetpack Compose",
    ],
    platform: "Android",
    tagline: "An AI legal assistant for individuals and small businesses.",
    summary:
      "A native Android app for reading and drafting legal documents: scan a page, get the risks pointed out, and generate contracts.",
    points: [
      "Document analysis and risk detection",
      "Contract generation and conversation summaries",
      "Document scanning with on-device text recognition",
    ],
    stack: ["Kotlin", "Jetpack Compose", "ML Kit", "CameraX", "Retrofit"],
    frame: "phone",
    shots: [p("vakeel1.jpeg"), p("vakeel2.jpeg"), p("vakeel3.jpeg"), p("vakeel5.jpeg"), p("vakeel4.jpeg")],
    links: [{ label: "Source", href: gh("vakeelapp") }],
  },
  {
    id: "viewguard",
    title: "ViewGuard",
    platform: "Android TV",
    status: "Prototype",
    tagline: "Screen-time monitoring and parental controls for Android TV.",
    summary:
      "A TV app that records how long each app is used and shows it on a remote-friendly dashboard, with a Spring Boot backend and a web dashboard for parents.",
    points: [
      "Reads per-app usage through UsageStatsManager and stores it in Room",
      "WorkManager jobs collect and upload usage in the background",
      "D-pad navigation with custom focus states, built with Compose for TV",
      "Screens for categories, daily limits, auto-lock and a PIN for uninstall protection",
      "Spring Boot API with JWT auth for pairing, usage, limits and remote commands",
    ],
    note: "Prototype: pairing is bypassed in the current build and remote commands aren't enforced on the TV yet. The TV screens are mockups drawn from the app's Compose code; the last two images are the web dashboard. All show sample data.",
    stack: ["Kotlin", "Compose for TV", "Room", "WorkManager", "Retrofit", "Spring Boot", "React"],
    frame: "screen",
    shots: ["tv-dashboard", "tv-usage", "tv-detail", "tv-autolock", "tv-pin", "tv-pairing", "dashboard", "controls"].map((n) =>
      p(`viewguard/${n}.jpg`)
    ),
    links: [{ label: "Android source", href: gh("viewguard") }],
  },
  {
    id: "trivia",
    title: "Trivia Lounge",
    platform: "Fire TV · Vega OS",
    status: "Amazon Appstore submission",
    tagline: "A living-room game show for up to six teams, played with one TV remote.",
    summary:
      "A party trivia game for Amazon's Vega OS, built with React Native and designed for a screen across the room: large type, clear focus and nothing that needs a keyboard.",
    points: [
      "Six round types, including Steal, Closest Wins, Order It and Wager Wars",
      "Lives mode, daily challenge with streaks, XP and level titles",
      "1,600+ questions generated from Wikidata, plus hand-written packs",
      "One-time premium unlock through Amazon in-app purchasing",
      "Sound effects synthesised in code",
      "Profiled for memory and tested for app switching on the Vega Virtual Device",
    ],
    stack: ["TypeScript", "React Native for Vega", "Amazon IAP", "Python (content tooling)"],
    frame: "screen",
    shots: ["cover", "home", "setup", "question", "closest", "order", "podium"].map((n) => p(`trivia/${n}.jpg`)),
    links: [{ label: "Privacy policy", href: "https://sarthakmiglani.github.io/trivia-lounge-privacy/" }],
  },
  {
    id: "ayurtrace",
    title: "AyurTrace",
    fullTitle: "AyurTrace: Blockchain-Based Botanical Traceability",
    platform: "Blockchain system",
    status: "Includes an Android app",
    tagline: "Traces Ayurvedic herbs from the farm to the label.",
    summary:
      "A botanical traceability system. The supply chain is recorded on Hyperledger Fabric and consumers scan a QR code to see it; a companion Android app lets farmers submit collections.",
    points: [
      "Permissioned blockchain for tamper-evident supply-chain records",
      "QR scanning so consumers can check a product's history",
      "Companion Android app for plant capture, geo-tagging and farmer submissions",
    ],
    stack: ["Hyperledger Fabric", "TypeScript", "Node.js", "Kotlin"],
    frame: "screen",
    shots: [4, 3, 2, 1].map((n) => p(`ayurtrace${n}.png`)).concat([5, 6, 7].map((n) => p(`ayurtrace${n}.jpeg`))),
    links: [
      { label: "Android source", href: gh("ayurtrace-app") },
      { label: "Web source", href: gh("ayurtrace-frontend") },
    ],
  },
];

export const otherProjects = [
  {
    title: "CredLoom",
    tagline: "Decentralized micro-lending marketplace. Team project.",
    points: [
      "Smart-contract escrow for loan creation, collateral locking and on-chain repayment",
      "AI risk scoring and matching that cut simulated default risk by 30%+",
      "Separate borrower, lender and insurer roles",
    ],
    stack: ["Blockchain", "Smart contracts", "Node.js", "AI risk scoring"],
    links: [
      { label: "Source", href: gh("Credloom") },
      { label: "Live demo", href: "https://credloom.vercel.app" },
    ],
  },
  {
    title: "Subscription Delivery Platform",
    tagline: "Backend for recurring subscriptions and deliveries, built for Herbal Times. Team project.",
    points: ["16 REST API domains, a 16-table PostgreSQL schema, idempotent scheduled jobs and an append-only wallet ledger"],
    details: [
      "16 REST API domains over a 16-table PostgreSQL schema, secured with JWT and Google OAuth role-based access",
      "Idempotent scheduled jobs for order freeze, order generation and delivery-sheet snapshots, with missed-job recovery",
      "Processes 100+ recurring orders a day",
      "Append-only wallet ledger with row-level locking and atomic transactions",
    ],
    stack: ["Java", "Spring Boot", "PostgreSQL", "JWT", "Flyway", "Google OAuth"],
    links: [
      { label: "Source", href: gh("subscription-delivery-platform") },
      { label: "Live demo", href: "https://juice-cust.vercel.app/dashboard" },
    ],
  },
];
