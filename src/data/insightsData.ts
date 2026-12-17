export interface ResearchPaper {
  id: string;
  category: "MaaS & Telemetry" | "Mobile & Field" | "Unified Operations" | "Safety & AI";
  issueCode: string;
  publishedDate: string;
  readTime: string;
  title: string;
  thesisQuote: string;
  abstract: string;
  keyFindings: string[];
  image: string;
  authors: string;
}

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "maas-condition-vs-freshness",
    category: "MaaS & Telemetry",
    issueCode: "MaaS Brief",
    publishedDate: "2026",
    readTime: "8 min read",
    title: "Why Remote Operations Centers Must Separate Asset Condition from Data Freshness",
    thesisQuote:
      "Treating a silent sensor as healthy masks impending failure; treating an offline gateway as an equipment explosion wastes field dispatches.",
    abstract:
      "An operational guide detailing how GigaOps MaaS decouples read-only edge buffering, telemetry lag detection, and multi-signal state-duration rules—while leaving safety interlocks safely inside local site hardware.",
    keyFindings: [
      "Explicit stale-signal states prevent false-green equipment dashboards during edge WAN dropouts.",
      "Local store-and-forward edge collection preserves waveform and burst evidence across outages.",
      "Correlating related alarms into one parent incident cuts nuisance paging while escalating root faults to work orders.",
    ],
    image: "/media/images/insights-paper-1.jpg",
    authors: "Gigasys Systems & Telemetry Architecture Group",
  },
  {
    id: "configurable-industry-packs",
    category: "Unified Operations",
    issueCode: "Platform Guide",
    publishedDate: "2026",
    readTime: "9 min read",
    title: "One Configurable Core Across Multi-Site Plants, Depots, and Laboratories",
    thesisQuote:
      "Manufacturing plants, freight depots, utilities, and labs share the same core mechanics—work, crew, stock, and evidence—while terminology and approvals adapt cleanly per site.",
    abstract:
      "How separating a tenant-isolated operational core from configurable metadata, rules, and packaged sector templates eliminates multi-site software fragmentation.",
    keyFindings: [
      "Site-configurable terminology adapts seamlessly across plants, farms, clinics, and warehouses.",
      "Metadata extension rules evolve site data capture without schema downtime or duplicate instances.",
      "Self-service Connector Hub keeps existing corporate ERP and financial ledgers as trusted books of record.",
    ],
    image: "/media/images/insights-paper-2.jpg",
    authors: "Gigasys Platform Engineering Practice",
  },
  {
    id: "frontline-offline-integrity",
    category: "Mobile & Field",
    issueCode: "Mobile Engineering",
    publishedDate: "2026",
    readTime: "7 min read",
    title: "Deterministic Offline Queues on the Plant Floor: Honest State Without Silent Drops",
    thesisQuote:
      "An offline mobile app must never pretend the plant already received a parts issue or inspection signature when the radio signal dropped three floors down.",
    abstract:
      "Architectural principles behind Gigasys Frontline mobile workflows: skill-gated work starts, QR/barcode verification, geofenced time punch, and explicit core receipt synchronization.",
    keyFindings: [
      "On-device draft queues show exact pending receipt status until verified by the core tenant.",
      "Barcode and QR scanning eliminates ambiguous free-text equipment and spare selection on glass.",
      "Mandatory credential validation checks operator qualifications before unlocking hazardous permit steps.",
    ],
    image: "/media/images/insights-paper-3.jpg",
    authors: "Gigasys Frontline Mobile Group",
  },
  {
    id: "speed-process-safety-desk",
    category: "Safety & AI",
    issueCode: "Life Sciences Brief",
    publishedDate: "2026",
    readTime: "10 min read",
    title: "Shifting Process Safety Left: Desk Screening Before Synthesis Reaches the Reactor",
    thesisQuote:
      "Discovering thermal instability in a pilot plant after sourcing raw intermediates costs months; desk screening catches energetic hazards while routes are still fluid.",
    abstract:
      "How pharmaceutical and chemical development teams use SPEED alongside GMP calibration rounds and four-eyes electronic close-out on one unified platform.",
    keyFindings: [
      "Standardized stoessel criticality, thermal, and oxygen-balance checks run consistently across R&D routes.",
      "High-risk route steps flag early for calorimetry review and safety committee documentation.",
      "Quarantined materials workflows hold batch lots cleanly until formal QA approval release.",
    ],
    image: "/media/images/insights-paper-4.jpg",
    authors: "Gigasys Life Sciences & Safety Group",
  },
  {
    id: "unified-order-to-cash-mrp",
    category: "Unified Operations",
    issueCode: "Supply & MRP",
    publishedDate: "2026",
    readTime: "8 min read",
    title: "Stopping Phantom Reservations Across Sales Intake, MRP Cut Jobs & MRO Spares",
    thesisQuote:
      "A warehouse bin promised simultaneously to an emergency breakdown and a rush customer order guarantees one of them stops cold.",
    abstract:
      "Examining unified inventory ledger discipline combining hard job reservations, real-time ATP promises, cut-shop machine readiness checks, and reverse RMA grading.",
    keyFindings: [
      "Append-only material ledgers separate physical shelf balance from job-reserved quantities.",
      "MRP component netting checks machine maintenance calendars prior to releasing shop orders.",
      "Three-way purchase receiving verification prevents mismatched vendor bills from posting unreviewed.",
    ],
    image: "/media/images/insights-paper-5.jpg",
    authors: "Gigasys Supply Chain Engineering Group",
  },
  {
    id: "bounded-voice-ai-ops",
    category: "Safety & AI",
    issueCode: "Applied AI Note",
    publishedDate: "2026",
    readTime: "7 min read",
    title: "Sub-500ms Operational Voice AI With Deterministic Tool Boundaries and Escalation",
    thesisQuote:
      "Useful operational AI accelerates SOP lookup, fault intake, and call coordination in under half a second while keeping humans squarely in charge of critical writes.",
    abstract:
      "Design patterns for Giga AI voice and enterprise assistants integrating live plant catalogs, telephony call supervision, and human approval checkpoints.",
    keyFindings: [
      "Streaming speech architecture holds turn-around responsiveness below 500 milliseconds for natural triage.",
      "Every suggested repair step or part lookup links strictly to approved company documentation.",
      "Live whisper supervision lets team leads monitor active calls and assume control seamlessly.",
    ],
    image: "/media/images/insights-paper-6.jpg",
    authors: "Gigasys AI & Applied Intelligence Group",
  },
];
