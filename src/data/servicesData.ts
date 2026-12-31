export interface ServicePractice {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  heroHeadline: string[];
  heroSubtitle: string;
  overview: string;
  cardImage: string;
  detailVideo: string;
  detailImage: string;
  engagementPhases: {
    phase: string;
    summary: string;
  }[];
  capabilities: {
    name: string;
    detail: string;
  }[];
  governanceStandards: string[];
}

export const SERVICE_PRACTICES: ServicePractice[] = [
  {
    slug: "ai-cognitive-engineering",
    code: "Giga AI",
    title: "Applied AI & Assisted Intelligence",
    shortTitle: "Applied AI",
    heroHeadline: ["Assisted intelligence", "under human control."],
    heroSubtitle:
      "Voice assistants and knowledge retrieval grounded in approved SOPs with explicit approval gates.",
    overview:
      "Giga AI assists operators and service desks by retrieving verified engineering procedures, classifying incoming fault reports, and preparing draft actions—requiring human authorization before committing critical operational changes.",
    cardImage: "/media/images/services-card-1.jpg",
    detailVideo: "/media/videos/service-detail-ai.mp4",
    detailImage: "/media/images/service-detail-1.jpg",
    engagementPhases: [
      {
        phase: "01 · Knowledge Scoping",
        summary: "Select approved manuals, equipment catalogs, and strict read vs. approval-gated action permissions.",
      },
      {
        phase: "02 · Assistant Wiring",
        summary: "Connect telephony routing, fault classification, and supervisor transcript monitoring.",
      },
      {
        phase: "03 · Governed Operation",
        summary: "Maintain cited source logs, live supervisor escalation, and tenant data isolation.",
      },
    ],
    capabilities: [
      {
        name: "Streaming Voice Assistants",
        detail: "Conversational intake checking parts availability, scheduling windows, and opening fault tickets.",
      },
      {
        name: "Approved SOP Retrieval",
        detail: "Responses anchored strictly in technical manuals, checklists, and asset repair histories.",
      },
      {
        name: "Live Supervisor Escalation",
        detail: "Real-time call monitoring and clean transfer to human engineering specialists.",
      },
      {
        name: "Approval-Gated Actions",
        detail: "AI drafts work requests and summaries while authorized leads approve execution.",
      },
    ],
    governanceStandards: [
      "No unsupervised autonomous writes to asset or financial records",
      "Strict tenant data isolation across environments",
      "Source citations and interaction history preserved per session",
    ],
  },
  {
    slug: "digital-core-modernization",
    code: "Unified Core",
    title: "Operations Core & ERP Integration",
    shortTitle: "Operations Core",
    heroHeadline: ["Configure operations.", "Integrate trusted ledgers."],
    heroSubtitle:
      "Unify maintenance, workforce, inventory, and site approvals while synchronizing cleanly with existing finance systems.",
    overview:
      "Gigasys replaces fragmented plant trackers with a configurable core linked cleanly to corporate accounting and payroll systems through governed API, file, webhook, and on-site integration workflows.",
    cardImage: "/media/images/services-card-2.jpg",
    detailVideo: "/media/videos/service-detail-digital.mp4",
    detailImage: "/media/images/service-detail-2.jpg",
    engagementPhases: [
      {
        phase: "01 · Operational Discovery",
        summary: "Map active workflows, stores, rosters, and accounting boundaries across existing facilities.",
      },
      {
        phase: "02 · Site & Connector Setup",
        summary: "Configure hierarchies, approval paths, and mapped integration links with preview validation.",
      },
      {
        phase: "03 · Verified Cutover",
        summary: "Transition live records with append-only audit trails and full message replay support.",
      },
    ],
    capabilities: [
      {
        name: "Self-Service Connector Hub",
        detail: "API, batch file, webhook, and outbound local agent links with failed-message replay.",
      },
      {
        name: "Site-Level Configuration",
        detail: "Adapt site rules, fields, and approval chains cleanly without cloning software instances.",
      },
      {
        name: "Operational Costing & Ledgers",
        detail: "Align direct labor, spares consumption, vendor invoices, and period controls.",
      },
      {
        name: "Approval & Exception Queues",
        detail: "Hold quarantined stock or capital purchases cleanly until authorized release.",
      },
    ],
    governanceStandards: [
      "Scoped integration credentials and outbound allowlists",
      "Append-only financial and inventory adjustment history",
      "Unified master records spanning plants and corporate finance",
    ],
  },
  {
    slug: "industrial-robotics-automation",
    code: "Maintenance & Mobile",
    title: "Asset Maintenance, EAM & Mobile",
    shortTitle: "Maintenance & Mobile",
    heroHeadline: ["Structured execution from", "fault to sign-off."],
    heroSubtitle:
      "Preventive maintenance, safety permits, spare parts control, and offline mobile workflows on one platform.",
    overview:
      "Every maintenance task links equipment history, worker certifications, LOTO safety checks, spare part reservations, meter baselines, and dual close-out signatures—functioning online or offline on mobile.",
    cardImage: "/media/images/services-card-3.jpg",
    detailVideo: "/media/videos/service-detail-robotics.mp4",
    detailImage: "/media/images/service-detail-3.jpg",
    engagementPhases: [
      {
        phase: "01 · Asset & Spares Taxonomy",
        summary: "Structure equipment trees, meter triggers, preventive plans, and storeroom parts lists.",
      },
      {
        phase: "02 · Safety & Mobile Rollout",
        summary: "Activate permit checks, skill enforcement, QR fault intake, and offline mobile queues.",
      },
      {
        phase: "03 · Reliability Discipline",
        summary: "Review breakdown causes, waiting-on-parts delays, and true job lifecycle cost.",
      },
    ],
    capabilities: [
      {
        name: "Preventive & Corrective Orders",
        detail: "Time- and meter-based schedules alongside prioritized repair workflows.",
      },
      {
        name: "Safety Permits & LOTO",
        detail: "Digital isolation checklists, contractor gate checks, and shift handover records.",
      },
      {
        name: "Offline Frontline Mobile",
        detail: "Barcode/QR asset lookup, guided rounds, photo capture, and local queue sync.",
      },
      {
        name: "Spares & Crew Readiness",
        detail: "Verify worker certifications and reserve warehouse spares before dispatch.",
      },
    ],
    governanceStandards: [
      "QR defect reporting tied cleanly to duplicate check triage",
      "Expired or missing safety credentials block hazardous start",
      "Four-eyes close-out signature recorded prior to restart",
    ],
  },
  {
    slug: "cloud-sovereign-infrastructure",
    code: "MaaS Telemetry",
    title: "Monitoring-as-a-Service (MaaS)",
    shortTitle: "MaaS Telemetry",
    heroHeadline: ["Hardware-agnostic telemetry.", "Zero control interference."],
    heroSubtitle:
      "Remote equipment visibility separating signal outages from true degradation across distributed facilities.",
    overview:
      "Deploy MaaS standalone or connected directly into maintenance dispatch. Read-only collectors buffer remote outages cleanly, evaluate sustained signal rules, and keep local safety controllers untouched.",
    cardImage: "/media/images/services-card-4.jpg",
    detailVideo: "/media/videos/service-detail-cloud.mp4",
    detailImage: "/media/images/service-detail-4.jpg",
    engagementPhases: [
      {
        phase: "01 · Signal Mapping",
        summary: "Catalog site equipment and establish read-only telemetry adapters without PLC writes.",
      },
      {
        phase: "02 · Rule Calibration",
        summary: "Configure deadbands, sustained condition logic, and correlated fault triggers.",
      },
      {
        phase: "03 · Operational Visibility",
        summary: "Monitor multi-site status and automate maintenance work orders on confirmed alerts.",
      },
    ],
    capabilities: [
      {
        name: "Read-Only Edge Buffering",
        detail: "Encrypted local store-and-forward ingestion preserving trace evidence during WAN drops.",
      },
      {
        name: "Correlated Signal Rules",
        detail: "Distinguish silent links from machine faults while grouping related alerts.",
      },
      {
        name: "Multi-Site Operations Views",
        detail: "Inspect asset health across locations under isolated tenant boundaries.",
      },
      {
        name: "Standalone or Linked Dispatch",
        detail: "Use strictly as a monitoring portal or trigger repair tasks and parts reservations.",
      },
    ],
    governanceStandards: [
      "Local control hardware retains autonomous emergency stop authority",
      "Explicit stale-link state prevented from reading as healthy",
      "Role-scoped visibility across sites and external teams",
    ],
  },
  {
    slug: "supply-chain-digital-twins",
    code: "Supply & MRP",
    title: "Inventory, MRP & Fulfillment",
    shortTitle: "Supply & MRP",
    heroHeadline: ["Reserve real stock.", "Align fulfillment with capacity."],
    heroSubtitle:
      "Unified warehouse tracking, Available-to-Promise reservations, MRP planning, and procurement control.",
    overview:
      "GigaOps links customer ordering directly to warehouse bin counts, cut-shop schedules, machine maintenance availability, three-way purchasing verification, and reverse returns.",
    cardImage: "/media/images/services-card-5.jpg",
    detailVideo: "/media/videos/service-detail-twins.mp4",
    detailImage: "/media/images/service-detail-5.jpg",
    engagementPhases: [
      {
        phase: "01 · Item & Bin Foundation",
        summary: "Configure units of measure, storage locations, and replenishment thresholds.",
      },
      {
        phase: "02 · MRP & Purchasing Sync",
        summary: "Connect bills of material with reservation checks and three-way receipt matching.",
      },
      {
        phase: "03 · Unified Fulfillment",
        summary: "Track whole-unit orders, cut jobs, cycle counts, and reverse returns together.",
      },
    ],
    capabilities: [
      {
        name: "Real-Time ATP & Reservations",
        detail: "Separate physical bin counts cleanly from job-allocated stock.",
      },
      {
        name: "Production & Cut Scheduling",
        detail: "Verify material components and machine maintenance status before release.",
      },
      {
        name: "Purchasing & 3-Way Match",
        detail: "Tie requisitions, POs, goods receipts, and vendor billing into one control trail.",
      },
      {
        name: "Custom Cut & RMA Returns",
        detail: "Handle cut-to-size fabrication and inspected warehouse returns seamlessly.",
      },
    ],
    governanceStandards: [
      "Quarantined receipts held until QA release confirmation",
      "Append-only stock ledger protecting balance integrity",
      "Unified landed cost and WIP valuation",
    ],
  },
  {
    slug: "cyber-assurance-governance",
    code: "Safety & Governance",
    title: "Process Safety & Audit Assurance",
    shortTitle: "Safety & Governance",
    heroHeadline: ["Compliance built into", "daily site workflows."],
    heroSubtitle:
      "SPEED chemical route screening, geospatial zone checks, and tamper-evident digital signatures.",
    overview:
      "Operational governance works when captured inside normal work rather than reconstructed weeks later. Gigasys integrates hazard screening, geofenced checks, and four-eyes signatures directly into execution.",
    cardImage: "/media/images/services-card-6.jpg",
    detailVideo: "/media/videos/service-detail-cyber.mp4",
    detailImage: "/media/images/service-detail-6.jpg",
    engagementPhases: [
      {
        phase: "01 · Scope & Role Rules",
        summary: "Define facility hierarchies, spatial zones, and qualification prerequisites.",
      },
      {
        phase: "02 · Workflow & SPEED Gates",
        summary: "Activate synthesis hazard screening and four-eyes close-out controls.",
      },
      {
        phase: "03 · Continuous Readiness",
        summary: "Maintain signed dossiers, calibration calendars, and exportable audit logs.",
      },
    ],
    capabilities: [
      {
        name: "SPEED Route Screening",
        detail: "Evaluate chemical thermal and energetic risks prior to kilo-lab or pilot transfer.",
      },
      {
        name: "Geofenced Access & Attendance",
        detail: "Validate crew punch-ins and inspection checkpoints against physical zones.",
      },
      {
        name: "Evidence & e-Signatures",
        detail: "Bind checklists, photos, permits, and dual sign-offs directly to each work record.",
      },
      {
        name: "Organization Audit Logs",
        detail: "Tenant-isolated permissions and immutable history across every state transition.",
      },
    ],
    governanceStandards: [
      "Scoped authorization by tenant, facility, and physical zone",
      "Tamper-evident record linking operator, asset, and parts",
      "Structured dossier and data exportability",
    ],
  },
];
