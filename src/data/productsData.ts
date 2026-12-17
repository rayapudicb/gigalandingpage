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
    tag: "Flagship Capability",
    name: "Monitoring-as-a-Service (MaaS)",
    headline: "Continuous equipment visibility, smart triage, and SLA accountability.",
    summary:
      "Deploy MaaS standalone across distributed equipment estates or integrated natively with GigaOps maintenance and crew dispatch—separating connectivity dropouts from genuine equipment faults.",
    image: "/media/images/products-card-maas.jpg",
    highlights: [
      "Standalone telemetry or workflow-linked dispatch",
      "Local store-and-forward edge buffering",
      "Multi-signal rules preventing alarm floods",
      "24/7 portfolio visibility & SLA response clocks",
    ],
    href: "#maas",
    ctaLabel: "Inspect MaaS Capabilities",
  },
  {
    id: "gigaops",
    tag: "Operations Platform",
    name: "GigaOps",
    headline: "One shared operating record connecting assets, teams, inventory, and finance.",
    summary:
      "Unify maintenance execution, workforce rosters, spare parts control, manufacturing schedules, process safety, and financial accounting—tailored cleanly per facility on one reliable foundation.",
    image: "/media/images/products-card-gigaops.jpg",
    highlights: [
      "Asset maintenance, permits & calibration",
      "Skill-verified crew scheduling & timekeeping",
      "Real-time spares ATP & warehouse traceability",
      "Structured connectors to corporate finance systems",
    ],
    href: "/services/digital-core-modernization",
    ctaLabel: "Explore Architecture & Integration",
  },
  {
    id: "mobile",
    tag: "Frontline Mobile",
    name: "GigaOps Frontline App",
    headline: "Online and offline workflows engineered for technicians on the floor.",
    summary:
      "Empower maintenance teams, operators, and stores clerks directly at the point of work. Online tasks confirm immediately; offline actions queue reliably on-device until acknowledged.",
    image: "/media/images/products-card-mobile.jpg",
    highlights: [
      "Guided inspection rounds & work order execution",
      "Certification checks & LOTO safety gates",
      "QR/Barcode equipment & bin verification",
      "Durable offline sync with transparent receipts",
    ],
    href: "#mobile",
    ctaLabel: "See Mobile Workflows",
  },
  {
    id: "speed",
    tag: "Process Safety",
    name: "SPEED",
    headline: "Evaluate chemical thermal and energetic risk before batch scale-up.",
    summary:
      "Equip pharmaceutical and specialty chemical R&D teams with structured hazard screening, reaction criticality checks, and green chemistry metrics connected directly to batch compliance records.",
    image: "/media/images/products-card-speed.jpg",
    highlights: [
      "Early desk-stage route safety screening",
      "Thermal & energetic hazard calculations",
      "Full traceability to laboratory & plant batches",
      "Audit-ready safety documentation",
    ],
    href: "/industries/life-sciences-clinical",
    ctaLabel: "Explore Life Sciences",
  },
  {
    id: "gigaai",
    tag: "Assisted Intelligence",
    name: "Giga AI & Voice Agents",
    headline: "Grounded sub-500ms voice and procedure support under human oversight.",
    summary:
      "Natural streaming voice assistants grounded strictly in approved SOPs, technical manuals, and inventory records—complete with live supervisor whisper coaching and instant human handoff.",
    image: "/media/images/products-card-gigaai.jpg",
    highlights: [
      "Sub-500ms real-time voice assistance",
      "Enterprise telephony & routing compatibility",
      "Live call monitoring & complete audit transcripts",
      "Human-approved execution boundaries",
    ],
    href: "/services/ai-cognitive-engineering",
    ctaLabel: "Explore AI Engineering",
  },
  {
    id: "commerce",
    tag: "Enterprise Suite",
    name: "GigaCommerce, CRM & TextFly",
    headline: "Unified B2B ordering, revenue pipelines, and governed client communications.",
    summary:
      "Connect commercial teams directly with operational reality across whole-unit and custom-cut fulfillment (GigaCommerce), structured customer management (GigaCRM), and auditable messaging (TextFly).",
    image: "/media/images/products-card-commerce.jpg",
    highlights: [
      "Real-time inventory & custom-cut fulfillment",
      "Structured B2B pipeline & account tracking",
      "Auditable multi-channel messaging workflows",
      "Direct tie-in to invoicing and proof of delivery",
    ],
    href: "/contact",
    ctaLabel: "Discuss Companion Suite",
  },
];

export const MAAS_CAPABILITIES: MaasCapability[] = [
  {
    pillar: "Edge & Ingestion",
    title: "Hardware-Agnostic Telemetry & Store-and-Forward",
    description:
      "Non-intrusive, read-only edge adapters capture live equipment signals across plant networks and remote stations while buffering outages locally so no critical incident trace is lost.",
    specs: [
      "Read-only industrial protocol collection",
      "Out-of-order replay & encrypted buffering",
      "Connectivity freshness separated from machine health",
      "Continuous gateway & sensor diagnostics",
    ],
  },
  {
    pillar: "Anomaly & Triage",
    title: "Multi-Signal Rules & Incident Correlation",
    description:
      "Evaluate state duration, deadbands, and multi-sensor trends continuously while keeping local plant safety controls autonomous. Related signals consolidate into single prioritized incidents.",
    specs: [
      "Duration, threshold & rate-of-change rules",
      "Multi-signal condition correlation",
      "Cooldown windows suppressing repetitive alerts",
      "Audited rule versioning & trigger snapshots",
    ],
  },
  {
    pillar: "Remote Operations Center",
    title: "Portfolio Oversight & SLA Governance",
    description:
      "Monitor multiple facilities and regions with isolated tenant boundaries, acknowledgment clocks, handover logs, and optional automatic dispatch directly into technician work queues.",
    specs: [
      "Portfolio dashboards ranked by asset criticality",
      "Scoped multi-site role authorization",
      "Contracted SLA acknowledgment & escalation clocks",
      "Automated condition-to-work-order dispatch",
    ],
  },
];

export const MOBILE_JOURNEYS: MobileJourney[] = [
  {
    step: "Inspections",
    title: "Operator Rounds",
    detail: "Complete visual checks and meter capture directly against the asset record.",
    outcome: "Abnormal readings automatically generate an assigned follow-up task.",
  },
  {
    step: "Execution",
    title: "Work Orders",
    detail: "Execute assigned repairs with step-by-step tasks, permits, and parts checklists.",
    outcome: "Work instructions, parts used, and sign-off remain linked to the asset.",
  },
  {
    step: "Dispatch",
    title: "Technician Queues",
    detail: "View prioritized daily assignments clearly on mobile or tablet across shifts.",
    outcome: "Eliminates manual shift handoff gaps and duplicate dispatches.",
  },
  {
    step: "Timekeeping",
    title: "Geofenced Site Punch",
    detail: "Log verified labor hours tied directly to a crew member, work order, and facility.",
    outcome: "Accurate job costing and payroll verification built into daily work.",
  },
  {
    step: "Compliance",
    title: "Qualification Gates",
    detail: "Validate active certifications and safety credentials automatically before restricted work.",
    outcome: "Prevents unqualified execution on high-voltage or confined-space tasks.",
  },
  {
    step: "Materials",
    title: "Stores Issues & Returns",
    detail: "Reserve, issue, and return spare parts against live jobs right at the storeroom.",
    outcome: "Keeps inventory balances accurate and eliminates missing parts delays.",
  },
  {
    step: "Identity",
    title: "Barcode & QR Verification",
    detail: "Scan machine tags and bin labels, or allow instant QR defect reporting on the floor.",
    outcome: "Confirms the right asset and replacement part every single time.",
  },
  {
    step: "Condition",
    title: "Meter Capture",
    detail: "Record runtime hours, temperature, and throughput counters during routine rounds.",
    outcome: "Drives usage-based preventive maintenance before equipment wears out.",
  },
  {
    step: "Evidence",
    title: "Close-Out Documentation",
    detail: "Capture pre- and post-repair photos alongside quantitative clearance readings.",
    outcome: "Audit-ready quality evidence travels permanently with the completed record.",
  },
  {
    step: "Governance",
    title: "Digital e-Signature Handback",
    detail: "Record formal supervisor and operator signatures directly on the device.",
    outcome: "Verifies safe equipment restoration prior to restarting production.",
  },
  {
    step: "Triage",
    title: "Instant Defect Reporting",
    detail: "Convert observed equipment faults into tracked corrective work in seconds.",
    outcome: "Brings shop-floor issues into formal maintenance queues immediately.",
  },
  {
    step: "Resilience",
    title: "Deterministic Offline Sync",
    detail: "Continue logging rounds, photos, and stores moves cleanly without Wi-Fi or LTE.",
    outcome: "Queues transactions transparently and confirms delivery once connected.",
  },
];
