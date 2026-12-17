export const HOME_HERO_PHRASES = [
  {
    eyebrow: "Monitoring-as-a-Service (MaaS)",
    headline: ["Continuous telemetry.", "Verified operational action."],
    descriptor:
      "Deploy hardware-agnostic asset monitoring standalone or wired directly into maintenance dispatch, spare parts readiness, and SLA escalation across distributed facilities.",
  },
  {
    eyebrow: "GigaOps Operations Platform",
    headline: ["One operating record", "for plants and fleets."],
    descriptor:
      "Gigasys Technologies unites maintenance, workforce scheduling, inventory control, manufacturing, process safety, and finance on one platform configured for each facility.",
  },
  {
    eyebrow: "Frontline Mobile & Applied AI",
    headline: ["Built for the crew", "on the plant floor."],
    descriptor:
      "Online and offline mobile execution, grounded operational assistance, and four-eyes digital sign-offs ensuring every field job closes with verified accountability.",
  },
];

export const HOME_VIDEO_CHAPTERS = [
  {
    videoSrc: "/media/videos/home-chapter-manufacturing.mp4",
    chapterCode: "MaaS Monitoring",
    domainLabel: "Monitoring-as-a-Service (MaaS)",
    headline: ["Continuous telemetry.", "Decisive root cause."],
    summary:
      "Monitor plant equipment health, utilities, and cold-chain corridors without replacing existing local safety controls. Correlated anomalies route straight into technician queues and SLA tracking.",
    metrics: [
      { value: "Store & Forward", label: "Resilient buffering preserving telemetry through outages" },
      { value: "24/7 ROC", label: "Portfolio oversight separating condition from connectivity health" },
    ],
    href: "/products#maas",
    ctaLabel: "Explore MaaS Capabilities",
  },
  {
    videoSrc: "/media/videos/home-chapter-digital.mp4",
    chapterCode: "Operations Core",
    domainLabel: "GigaOps Platform & Enterprise Integration",
    headline: ["Unify execution.", "Keep trusted ledgers synced."],
    summary:
      "Give distributed plants and service depots one operational workspace for maintenance, stores, and crew scheduling—connected cleanly into existing corporate financial systems.",
    metrics: [
      { value: "Single Record", label: "Assets, crews, parts, and finance aligned per job" },
      { value: "99.99% SLA", label: "High-availability enterprise cloud with strict tenant isolation" },
    ],
    href: "/services/digital-core-modernization",
    ctaLabel: "Explore Enterprise Core",
  },
  {
    videoSrc: "/media/videos/home-chapter-robotics.mp4",
    chapterCode: "Field Execution",
    domainLabel: "Maintenance, EAM & Frontline Mobile",
    headline: ["Zero paper gaps between", "alarm and sign-off."],
    summary:
      "Equip technicians with mobile inspection rounds, permit gates, QR spare picking, and four-eyes digital sign-offs that operate reliably inside zero-connectivity plant zones.",
    metrics: [
      { value: "Offline Ready", label: "Durable on-device execution with verified core sync" },
      { value: "Four-Eyes Proof", label: "Digital close-out photos, meters, and supervisor handback" },
    ],
    href: "/products#mobile",
    ctaLabel: "Explore Frontline Mobile",
  },
  {
    videoSrc: "/media/videos/home-chapter-agriculture.mp4",
    chapterCode: "Industry Solutions",
    domainLabel: "Tailored Sector Configurations",
    headline: ["Configured per sector.", "Standardized across sites."],
    summary:
      "Adapt asset hierarchies, quality hold gates, and scheduling rules for manufacturing plants, agricultural fleets, pharmaceutical labs, and logistics hubs without multi-site fragmentation.",
    metrics: [
      { value: "Rapid Rollout", label: "Onboard new plants through metadata configuration" },
      { value: "Multi-Site Control", label: "Consistent KPIs and audit trails across regions" },
    ],
    href: "/industries/smart-manufacturing",
    ctaLabel: "Explore Industry Solutions",
  },
  {
    videoSrc: "/media/videos/home-chapter-energy.mp4",
    chapterCode: "Safety & AI",
    domainLabel: "SPEED Process Safety & Giga AI",
    headline: ["Early hazard screening", "and grounded AI assistance."],
    summary:
      "SPEED evaluates synthesis thermal hazards before plant scale-up, while real-time AI voice and workflow tools retrieve verified procedures under supervisor oversight.",
    metrics: [
      { value: "SPEED Safety", label: "Desk-stage energetic and thermal synthesis risk screening" },
      { value: "< 500 ms", label: "Real-time voice streaming grounded in enterprise SOPs" },
    ],
    href: "/products#speed",
    ctaLabel: "Explore Safety & AI",
  },
];

export const HOME_STICKY_PRACTICES = [
  {
    code: "MaaS Monitoring",
    pillar: "Monitoring-as-a-Service",
    headline: "Turn continuous equipment signals into faster resolution and lower downtime.",
    description:
      "Connect industrial sensors, meters, and gateways across facilities. Our MaaS layer filters noisy alerts, distinguishes connectivity drops from machine faults, and escalates verified incidents against contractual SLA clocks.",
    deliverables: [
      "Read-only edge acquisition with store-and-forward replay",
      "Duration, rate-of-change & multi-signal fault rules",
      "Incident correlation eliminating alarm floods",
      "Multi-site SLA monitoring & automated dispatch",
    ],
    impactMetric: "MaaS 24/7",
    impactLabel: "Standalone monitoring or native integration into GigaOps maintenance",
    href: "/products#maas",
  },
  {
    code: "Operations Core",
    pillar: "GigaOps Unified Core",
    headline: "One operational workspace linking maintenance, workforce, inventory, and finance.",
    description:
      "Replace disconnected spreadsheets and site trackers with one governed workspace. Every inspection, spare part reservation, labor punch, and vendor invoice stays traceable to a single source of truth.",
    deliverables: [
      "Preventive maintenance, LOTO permits & calibration",
      "Skill-verified crew scheduling & geofenced timekeeping",
      "Real-time spares ATP, reservations & cycle counts",
      "Bi-directional sync with corporate ERP & payroll",
    ],
    impactMetric: "Single Core",
    impactLabel: "Configured for each site without fragmenting corporate governance",
    href: "/products#gigaops",
  },
  {
    code: "Frontline Mobile",
    pillar: "Offline Crew Execution",
    headline: "Practical mobile workflows built for technicians and operators in the field.",
    description:
      "Technicians scan asset tags, complete guided checklists, issue spare parts, and capture e-signatures directly on mobile or tablet—staying productive across subterranean rooms and remote yards.",
    deliverables: [
      "QR fault reporting & barcode asset verification",
      "Skill & safety certification checks prior to start",
      "Pre/post photos, meter logs & digital handback",
      "Deterministic local queue with server receipt confirmation",
    ],
    impactMetric: "Offline Ready",
    impactLabel: "Uninterrupted execution inside dead zones and remote depots",
    href: "/products#mobile",
  },
  {
    code: "Safety & AI",
    pillar: "SPEED & Giga AI",
    headline: "Prevent synthesis hazards early and guide live operations with grounded AI.",
    description:
      "Laboratory teams assess thermal risks prior to batch commitments, while Giga AI assistants provide sub-500ms voice retrieval of verified procedures with instant human escalation.",
    deliverables: [
      "SPEED chemical thermal & energetic risk scoring",
      "Sub-500ms streaming voice & telephony agents",
      "Live supervisor whisper & full interaction transcripts",
      "GigaCommerce, GigaCRM & TextFly enterprise extensions",
    ],
    impactMetric: "Verified Value",
    impactLabel: "Faster triage, safer chemistry, and strict human accountability",
    href: "/services/ai-cognitive-engineering",
  },
];

export const HOME_FIELD_DISPATCHES = [
  {
    code: "MaaS Monitoring",
    title: "Separating Equipment Health From Network Dropouts Across Plants",
    summary:
      "How correlated state rules reserve spare parts and dispatch qualified technicians before minor anomalies become unplanned stoppages.",
    image: "/media/images/home-dispatch-1.jpg",
    href: "/products#maas",
    metric: "Telemetry → Triage → Action",
  },
  {
    code: "Frontline Mobile",
    title: "Digital Rounds, Spare Issues, and Verified Handbacks on One App",
    summary:
      "Eliminate paper travelers and informal chat updates with barcode scans, skill verification, photo proof, and formal digital sign-offs.",
    image: "/media/images/home-dispatch-2.jpg",
    href: "/products#mobile",
    metric: "Online & Offline Execution",
  },
  {
    code: "Manufacturing & Supply",
    title: "Connecting Customer Commitments Directly to Plant Floor Capacity",
    summary:
      "Unite real-time material availability, cut-shop scheduling, quality holds, and proof of delivery inside a single transparent workflow.",
    image: "/media/images/home-dispatch-3.jpg",
    href: "/services/supply-chain-digital-twins",
    metric: "Order → Production → Delivery",
  },
  {
    code: "Distributed Operations",
    title: "Keeping Seasonal Field Fleets and Pump Stations Running on Schedule",
    summary:
      "Coordinate maintenance hours, equipment calibration, and regional spares depots across non-contiguous agricultural and utility sites.",
    image: "/media/images/home-dispatch-4.jpg",
    href: "/industries/precision-agriculture",
    metric: "Multi-Site Field Reliability",
  },
];
