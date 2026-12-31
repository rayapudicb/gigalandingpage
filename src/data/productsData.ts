export interface ProductShowcase {
  id: string;
  tag: string;
  name: string;
  headline: string;
  summary: string;
  image: string;
  highlights: string[];
  href: string;
  ctaLabel: string;
}

export interface MobileJourney {
  step: string;
  title: string;
  detail: string;
  outcome: string;
}

export interface MaasCapability {
  title: string;
  pillar: string;
  description: string;
  specs: string[];
}

export const CORE_PRODUCTS: ProductShowcase[] = [
  {
    id: "maas",
    tag: "Telemetry",
    name: "Monitoring-as-a-Service (MaaS)",
    headline: "Continuous equipment visibility and correlated fault triage.",
    summary:
      "Deploy standalone across equipment estates or connect directly into GigaOps maintenance and spares dispatch.",
    image: "/media/images/products-card-maas.jpg",
    highlights: [
      "Standalone telemetry or dispatch-linked workflows",
      "Store-and-forward local edge buffering",
      "Multi-signal rules filtering connectivity noise",
    ],
    href: "#maas",
    ctaLabel: "Inspect MaaS",
  },
  {
    id: "gigaops",
    tag: "Core Platform",
    name: "GigaOps",
    headline: "Shared operational control for assets, teams, stock, and finance.",
    summary:
      "Unify maintenance, crew scheduling, spares control, production planning, and compliance on one configurable workspace.",
    image: "/media/images/products-card-gigaops.jpg",
    highlights: [
      "Asset maintenance, LOTO permits & calibration",
      "Qualification-checked workforce scheduling",
      "Live spares ATP & corporate ERP connectors",
    ],
    href: "/services/digital-core-modernization",
    ctaLabel: "Inspect Operations Core",
  },
  {
    id: "mobile",
    tag: "Field App",
    name: "GigaOps Frontline App",
    headline: "Online and offline workflows at the point of work.",
    summary:
      "Complete inspection rounds, repairs, spare issues, and e-signatures reliably across connected and dead-zone environments.",
    image: "/media/images/products-card-mobile.jpg",
    highlights: [
      "Guided inspection rounds & work orders",
      "QR/Barcode equipment & bin verification",
      "Deterministic local queue with sync receipts",
    ],
    href: "#mobile",
    ctaLabel: "See Mobile Workflows",
  },
  {
    id: "speed",
    tag: "Life Sciences",
    name: "SPEED Process Safety",
    headline: "Screen chemical synthesis hazards before scale-up.",
    summary:
      "Provide R&D and safety teams with structured thermal, energetic, and route screening tied to laboratory records.",
    image: "/media/images/products-card-speed.jpg",
    highlights: [
      "Early desk-stage route hazard scoring",
      "Thermal runaway & compatibility checks",
      "Traceable dossiers for lab & pilot teams",
    ],
    href: "/industries/life-sciences-clinical",
    ctaLabel: "Explore Life Sciences",
  },
  {
    id: "gigaai",
    tag: "Assisted AI",
    name: "Giga AI & Voice Agents",
    headline: "Procedure retrieval and voice triage under human approval.",
    summary:
      "Assist operators and service desks using approved technical manuals with live call supervision and human escalation.",
    image: "/media/images/products-card-gigaai.jpg",
    highlights: [
      "Retrieval grounded strictly in internal SOPs",
      "Live supervision & direct human handoff",
      "Human sign-off required before critical updates",
    ],
    href: "/services/ai-cognitive-engineering",
    ctaLabel: "Explore AI Practice",
  },
  {
    id: "commerce",
    tag: "Digital Suite",
    name: "GigaCommerce, CRM & TextFly",
    headline: "Integrated B2B ordering, accounts, and governed messaging.",
    summary:
      "Connect whole-unit and cut-to-size ordering, pipeline tracking, and client communications directly to inventory availability.",
    image: "/media/images/products-card-commerce.jpg",
    highlights: [
      "Whole-unit & custom dimension fulfillment",
      "Unified account & pipeline management",
      "Auditable omnichannel messaging logs",
    ],
    href: "/contact",
    ctaLabel: "Discuss Suite",
  },
];

export const MAAS_CAPABILITIES: MaasCapability[] = [
  {
    pillar: "Edge Collection",
    title: "Read-Only Telemetry & Store-and-Forward",
    description:
      "Non-intrusive edge collectors ingest live asset signals and buffer data locally through intermittent network drops.",
    specs: [
      "Read-only industrial protocol adapters",
      "Encrypted local buffering & replay",
      "Link health separated from machine state",
    ],
  },
  {
    pillar: "Signal Triage",
    title: "Multi-Signal Rules & Incident Correlation",
    description:
      "Evaluate sustained duration and sensor correlation while keeping local safety interlocks inside site controllers.",
    specs: [
      "Threshold, duration & rate-of-change logic",
      "Incident grouping eliminating alert storms",
      "Versioned rules & trigger snapshots",
    ],
  },
  {
    pillar: "Portfolio Control",
    title: "Multi-Site Operations Oversight",
    description:
      "Track asset health across facilities with strict tenant isolation, handover logs, and optional maintenance dispatch.",
    specs: [
      "Cross-site asset status views",
      "Scoped role & tenant permissions",
      "Automated condition-to-work-order triggers",
    ],
  },
];

export const MOBILE_JOURNEYS: MobileJourney[] = [
  {
    step: "01",
    title: "Inspections & Rounds",
    detail: "Complete routine checkpoints and runtime meter capture directly against the asset record.",
    outcome: "Abnormal readings trigger follow-up maintenance automatically.",
  },
  {
    step: "02",
    title: "Work Execution & Safety Gates",
    detail: "Validate active worker certifications and LOTO permits before unlocking assigned repair steps.",
    outcome: "Enforces safe procedures across hazardous equipment tasks.",
  },
  {
    step: "03",
    title: "Stores & Barcode Traceability",
    detail: "Scan machine tags and bin barcodes to reserve, issue, or return spare parts cleanly.",
    outcome: "Keeps inventory balances and job costs synchronized.",
  },
  {
    step: "04",
    title: "Offline Sync & Digital Handback",
    detail: "Buffer photos, notes, and four-eyes signatures offline until official server receipt confirms.",
    outcome: "Transparent draft tracking without silent dropped updates.",
  },
];
