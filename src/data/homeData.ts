export const HOME_HERO_PHRASES = [
  {
    eyebrow: "GigaOps Operations Platform",
    headline: ["One operating system", "for physical industry."],
    descriptor:
      "Maintenance, workforce readiness, inventory control, safety, and operations on a single core.",
  },
  {
    eyebrow: "Monitoring-as-a-Service (MaaS)",
    headline: ["Continuous telemetry.", "Verified dispatch."],
    descriptor:
      "Hardware-agnostic edge monitoring that separates connectivity noise from real equipment faults.",
  },
  {
    eyebrow: "Frontline Mobile & Safety",
    headline: ["Built for the crew", "on the floor."],
    descriptor:
      "Online and offline field execution backed by permit gates, chemistry safety, and digital sign-off.",
  },
];

export const HOME_VIDEO_CHAPTERS = [
  {
    videoSrc: "/media/videos/home-chapter-manufacturing.mp4",
    chapterCode: "MaaS Monitoring",
    domainLabel: "Remote Asset Telemetry",
    headline: ["See equipment clearly.", "Act only on real faults."],
    summary:
      "Capture read-only equipment signals across plants while keeping emergency stops inside local site hardware.",
    capabilities: [
      "Store-and-forward edge buffering preserves data through WAN outages",
      "Multi-signal rules route verified incidents straight to maintenance queues",
    ],
    href: "/products#maas",
    ctaLabel: "Explore MaaS",
  },
  {
    videoSrc: "/media/videos/home-chapter-digital.mp4",
    chapterCode: "Operations Core",
    domainLabel: "GigaOps Platform",
    headline: ["Unify plant execution.", "Keep corporate books synced."],
    summary:
      "Manage work orders, spares, rosters, and production in one workspace connected cleanly to existing ERPs.",
    capabilities: [
      "Single operational ledger shared by engineering, stores, and finance",
      "Configurable site hierarchies without duplicating software stacks",
    ],
    href: "/services/digital-core-modernization",
    ctaLabel: "Explore Operations Core",
  },
  {
    videoSrc: "/media/videos/home-chapter-robotics.mp4",
    chapterCode: "Frontline Mobile",
    domainLabel: "Point-of-Work Execution",
    headline: ["Zero paper gaps from", "fault to handback."],
    summary:
      "Inspect, issue parts, verify permits, and sign off jobs reliably inside dead zones and remote facilities.",
    capabilities: [
      "Deterministic local queue syncing cleanly once connectivity returns",
      "Photos, meter baselines, and dual electronic close-out signatures",
    ],
    href: "/products#mobile",
    ctaLabel: "Explore Mobile Execution",
  },
  {
    videoSrc: "/media/videos/home-chapter-agriculture.mp4",
    chapterCode: "Industry Packs",
    domainLabel: "Sector Configurations",
    headline: ["Adapted per sector.", "Consistent across sites."],
    summary:
      "Configure asset trees, compliance rules, and dispatch workflows for plants, fields, utilities, and labs.",
    capabilities: [
      "Manufacturing, pharma, agriculture, energy, retail, and fleet templates",
      "Consistent audit governance across every new facility",
    ],
    href: "/industries/smart-manufacturing",
    ctaLabel: "Explore Industries",
  },
  {
    videoSrc: "/media/videos/home-chapter-energy.mp4",
    chapterCode: "SPEED & Giga AI",
    domainLabel: "Process Safety & Assisted Triage",
    headline: ["Screen risk early.", "Assist crews safely."],
    summary:
      "Evaluate chemical reaction hazards in SPEED before scale-up, and surface approved SOPs under human sign-off.",
    capabilities: [
      "Desk-stage thermal and stoichiometric route screening in SPEED",
      "Grounded procedure retrieval and triage gated by supervisor review",
    ],
    href: "/products#speed",
    ctaLabel: "Explore Safety & AI",
  },
];

export const HOME_STICKY_PRACTICES = [
  {
    code: "MaaS",
    pillar: "Monitoring-as-a-Service",
    headline: "Distinguish genuine machine degradation from transient network noise.",
    description:
      "Connect meters, sensors, and gateways cleanly with read-only edge adapters that trigger maintenance only when physical rules confirm.",
    deliverables: [
      "Read-only edge collection with local buffering",
      "Duration and multi-signal condition rules",
      "Incident correlation reducing alert storms",
      "Standalone monitoring or direct ticket dispatch",
    ],
    focusNote: "Hardware-agnostic edge telemetry preserving local safety controller autonomy.",
    href: "/products#maas",
  },
  {
    code: "Operations Core",
    pillar: "GigaOps Unified Core",
    headline: "Connect assets, crews, inventory, and financial controls per site.",
    description:
      "Replace disconnected spreadsheets with a shared workspace where every task, spare reservation, and vendor bill ties back to one record.",
    deliverables: [
      "Preventive schedules, LOTO permits & calibration",
      "Qualification-gated crew dispatch & attendance",
      "Real-time spares ATP reservations & bin counts",
      "Governed ERP and accounting system sync",
    ],
    focusNote: "One platform foundation configured cleanly for each site and division.",
    href: "/products#gigaops",
  },
  {
    code: "Frontline Mobile",
    pillar: "Online & Offline App",
    headline: "Keep technicians moving across basement rooms and remote yards.",
    description:
      "Execute guided rounds, scan machine barcodes, issue spares, and record digital sign-offs online or offline on one device.",
    deliverables: [
      "QR defect intake & barcode tag confirmation",
      "Active certification checks prior to start",
      "Pre/post repair photos & meter readings",
      "Pending-sync status visible until confirmed",
    ],
    focusNote: "Built for real field connectivity conditions with transparent local state.",
    href: "/products#mobile",
  },
  {
    code: "SPEED & AI",
    pillar: "Process Safety & Giga AI",
    headline: "Surface chemistry hazards before pilot trials and retrieve verified SOPs.",
    description:
      "Run reaction safety checks in SPEED alongside operational triage assistants anchored strictly to internal documentation.",
    deliverables: [
      "Thermal and energetic route hazard scoring",
      "Grounded voice & procedure lookup assistants",
      "Live call monitoring & human approval gates",
      "B2B ordering, CRM & auditable messaging extensions",
    ],
    focusNote: "Human operators always approve production and regulatory state changes.",
    href: "/services/ai-cognitive-engineering",
  },
];

export const HOME_FIELD_DISPATCHES = [
  {
    code: "Telemetry",
    title: "Separating Equipment Faults From Network Dropouts",
    summary:
      "Multi-signal rules confirm true machine drift and reserve required parts before dispatch.",
    image: "/media/images/home-dispatch-1.jpg",
    href: "/products#maas",
    flow: "Signal → Rule → Action",
  },
  {
    code: "Mobility",
    title: "Guided Rounds, Spares Issue & Dual Handback",
    summary:
      "Replace paper job cards with barcode scanning, safety gate checks, and signed digital close-out.",
    image: "/media/images/home-dispatch-2.jpg",
    href: "/products#mobile",
    flow: "Online & Offline Sync",
  },
  {
    code: "Manufacturing",
    title: "Aligning Customer Orders With Line Readiness",
    summary:
      "Validate raw stock reservations and live cutter maintenance windows before confirming delivery.",
    image: "/media/images/home-dispatch-3.jpg",
    href: "/services/supply-chain-digital-twins",
    flow: "Order → Schedule → Delivery",
  },
  {
    code: "Field Estates",
    title: "Operating Pump Stations & Agricultural Fleets",
    summary:
      "Coordinate geofenced field crews, seasonal overhauls, and rural depot inventory cleanly.",
    image: "/media/images/home-dispatch-4.jpg",
    href: "/industries/precision-agriculture",
    flow: "Distributed Fleet Ops",
  },
];
