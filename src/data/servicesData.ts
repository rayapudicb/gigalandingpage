export interface ServicePractice {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  heroHeadline: string[];
  heroSubtitle: string;
  overview: string;
  architecturalApproach: string;
  cardImage: string;
  detailVideo: string;
  detailImage: string;
  slaHighlight: string;
  slaLabel: string;
  engagementPhases: {
    phase: string;
    duration: string;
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
    heroHeadline: ["Bounded intelligence", "grounded on approved records."],
    heroSubtitle:
      "We deploy streaming voice agents, SOP retrieval assistants, and guided triage directly atop your operational data—with human accountability at every decision step.",
    overview:
      "Generic enterprise bots invent answers or modify critical state unchecked. Gigasys Technologies embeds bounded AI capabilities that assist technicians, schedulers, and service desks by retrieving verified technical procedures, classifying intake faults, and drafting workflow handoffs under explicit human approval.",
    architecturalApproach:
      "Giga AI connects enterprise telephony, operational knowledge bases, and permitted tool actions into sub-500ms voice and chat workflows—featuring real-time supervisor monitoring, live whisper coaching, and instant human escalation without ever allowing unsupervised autonomous system writes.",
    cardImage: "/media/images/services-card-1.jpg",
    detailVideo: "/media/videos/service-detail-ai.mp4",
    detailImage: "/media/images/service-detail-1.jpg",
    slaHighlight: "< 500 ms",
    slaLabel: "Natural streaming speech synthesis & retrieval latency for live operational desks",
    engagementPhases: [
      {
        phase: "Phase 1: Knowledge & Permission Scoping",
        duration: "Discovery",
        summary:
          "Catalog approved SOP manuals, equipment catalogs, and read-only vs. approval-gated action scopes before deployment.",
      },
      {
        phase: "Phase 2: Voice & Assisted Tool Wiring",
        duration: "Configuration",
        summary:
          "Configure telephony handoffs, intake fault classification, and supervisor transcript monitoring on isolated tenant data.",
      },
      {
        phase: "Phase 3: Bounded Production Governance",
        duration: "Operations",
        summary:
          "Continuous hallucination auditing, human escalation SLAs, and immutable logs of every prompt and retrieved source.",
      },
    ],
    capabilities: [
      {
        name: "Sub-500ms Streaming Voice Agents",
        detail:
          "Natural conversational telephony checking stock, rescheduling field appointments, and creating fault records.",
      },
      {
        name: "Enterprise Knowledge Grounding",
        detail:
          "Retrieval anchored strictly in your engineering manuals, asset histories, and standard operating procedures.",
      },
      {
        name: "Supervisor Whisper & Escalation",
        detail:
          "Real-time audio transcripts, live supervisor guidance, and zero-friction transfer to human specialists.",
      },
      {
        name: "Human-Approved Execution Gates",
        detail:
          "AI drafts work requests and classifications while authorized personnel approve changes to plant or financial state.",
      },
    ],
    governanceStandards: [
      "Zero unsupervised AI writes to production asset or ledger records",
      "Strict tenant data isolation with no training leakage across accounts",
      "Full source citation and audit history retained on every interaction",
    ],
  },
  {
    slug: "digital-core-modernization",
    code: "Unified Core",
    title: "Unified ERP Core & Connector Integration",
    shortTitle: "Unified Core",
    heroHeadline: ["Configure the operation.", "Integrate what you keep."],
    heroSubtitle:
      "Unify maintenance, workforce, supply chain, projects, and financial governance while connecting cleanly to corporate ERPs.",
    overview:
      "Expanding to new plants should never multiply fragmented tools. Gigasys Technologies delivers one cohesive operating model configured per site—keeping local asset execution aligned with corporate financial systems.",
    architecturalApproach:
      "Through our governed Connector Hub, organizations configure outbound and inbound integrations (web APIs, scheduled file exchanges, webhook streams, and secure local plant agents) with full message journals and replay recovery—eliminating duplicate manual entry.",
    cardImage: "/media/images/services-card-2.jpg",
    detailVideo: "/media/videos/service-detail-digital.mp4",
    detailImage: "/media/images/service-detail-2.jpg",
    slaHighlight: "99.99% SLA",
    slaLabel: "Unified multi-site operational platform with strict tenant isolation",
    engagementPhases: [
      {
        phase: "Phase 1: Operational Discovery & System Map",
        duration: "Discovery",
        summary:
          "Map active work orders, roster systems, stores, and financial ledgers—identifying which legacy tools retire versus stay connected.",
      },
      {
        phase: "Phase 2: Industry Pack & Connector Setup",
        duration: "Configuration",
        summary:
          "Configure site hierarchy, roles, approval chains, and mapped integration flows with live preview validation.",
      },
      {
        phase: "Phase 3: Verified Cutover & Operations",
        duration: "Go-Live",
        summary:
          "Commit real operational records with append-only financial/inventory controls and managed 99.99% uptime continuity.",
      },
    ],
    capabilities: [
      {
        name: "Self-Service Governed Connectors",
        detail:
          "Managed API, batch file, webhook, and on-premises agent connectivity with encrypted credentials and message replay.",
      },
      {
        name: "Configurable Site Rules",
        detail:
          "Tailor fields, rules, terminology, and approval routes per site or division on one governed platform.",
      },
      {
        name: "Double-Entry Operational Finance",
        detail:
          "Direct job-costing, multi-currency journals, accounts receivable aging, spend control, and period close discipline.",
      },
      {
        name: "Approval & Exception Routing",
        detail:
          "Human-in-the-loop review queues holding quarantined inventory or high-value purchases until sign-off.",
      },
    ],
    governanceStandards: [
      "Write-once credential security and outbound network allowlists",
      "Immutable financial, stock, and audit ledgers with reversing entries",
      "99.99% platform uptime target across multi-site deployments",
    ],
  },
  {
    slug: "industrial-robotics-automation",
    code: "Maintenance & Mobile",
    title: "Asset Maintenance, EAM & Frontline Mobile",
    shortTitle: "Maintenance & Mobile",
    heroHeadline: ["From floor defect to", "four-eyes verified close-out."],
    heroSubtitle:
      "End-to-end maintenance management, LOTO safety permits, preventive PM schedules, and offline-ready mobile workflows.",
    overview:
      "Equipment reliability stalls when breakdowns run through informal messaging apps and paper trackers. Gigasys Technologies equips planners and technicians with structured EAM and a single Frontline mobile app where rounds, stores issues, skill checks, and digital sign-offs happen in one thread.",
    architecturalApproach:
      "Every corrective work order ties directly to asset lineage, qualified workforce bookings, reserved warehouse spares, meter readings, and documented close-out evidence—queueing safely offline across zero-signal areas until synchronized with server confirmation.",
    cardImage: "/media/images/services-card-3.jpg",
    detailVideo: "/media/videos/service-detail-robotics.mp4",
    detailImage: "/media/images/service-detail-3.jpg",
    slaHighlight: "Offline Ready",
    slaLabel: "Native mobile execution engineered for online and disconnected plant floors",
    engagementPhases: [
      {
        phase: "Phase 1: Asset & Spares Taxonomy",
        duration: "Onboarding",
        summary:
          "Bulk import plant equipment trees, meter triggers, preventive templates, and storeroom bill of materials.",
      },
      {
        phase: "Phase 2: Permit, LOTO & Mobile Rollout",
        duration: "Activation",
        summary:
          "Configure safety isolation checklists, skill-gated assignments, QR fault tags, and tablet offline queues.",
      },
      {
        phase: "Phase 3: Reliability & Cost Optimization",
        duration: "Continuous",
        summary:
          "Track downtime causes, MTTR/MTBF trends, waiting-on-parts delays, and true asset lifecycle maintenance costs.",
      },
    ],
    capabilities: [
      {
        name: "Work Orders, PM & Calibration",
        detail:
          "Time- and meter-driven schedules with guided checklists, printable job cards, and automatic corrective escalation.",
      },
      {
        name: "Safety Permits, LOTO & Contractor Gates",
        detail:
          "Digital lockout/tagout verification, stop-work hazard logging, shift logbooks, and contractor gate pass controls.",
      },
      {
        name: "Frontline Mobile & Offline Queue",
        detail:
          "Barcode/QR asset lookup, checkpoint rounds, geofenced punch, photo close-out, and resilient local sync.",
      },
      {
        name: "Integrated MRO Stores & Workforce",
        detail:
          "Reserve spares onto active orders, block unqualified task starts, and export pay-ready technician hours.",
      },
    ],
    governanceStandards: [
      "Loginless QR fault intake with duplicate triage protection",
      "Mandatory skill & certification enforcement before hazardous dispatch",
      "Four-eyes digital signature close-out prior to asset restart",
    ],
  },
  {
    slug: "cloud-sovereign-infrastructure",
    code: "MaaS Telemetry",
    title: "Monitoring-as-a-Service (MaaS) & Edge Telemetry",
    shortTitle: "MaaS & Telemetry",
    heroHeadline: ["Monitor every asset.", "Separate signal from noise."],
    heroSubtitle:
      "Hardware-agnostic Monitoring-as-a-Service with resilient edge buffering, correlated incident detection, and Remote Operations Center oversight.",
    overview:
      "Industrial leaders often need multi-site condition visibility immediately—before committing to a full core ERP migration. Gigasys MaaS delivers standalone monitoring-as-a-service across heterogeneous plant equipment, fleets, and utilities, with an optional bridge directly into maintenance execution.",
    architecturalApproach:
      "Read-only edge collectors buffer high-frequency streams locally to prevent data loss during network outages, evaluate state-duration and multi-signal rules deterministically, clearly distinguish stale signals from healthy equipment, and expose delegated multi-site operations views under strict SLA clocks.",
    cardImage: "/media/images/services-card-4.jpg",
    detailVideo: "/media/videos/service-detail-cloud.mp4",
    detailImage: "/media/images/service-detail-4.jpg",
    slaHighlight: "24/7 ROC",
    slaLabel: "Remote operations monitoring isolating asset condition from telemetry freshness",
    engagementPhases: [
      {
        phase: "Phase 1: Signal & Asset Mapping",
        duration: "Onboarding",
        summary:
          "Catalog site hierarchies, physical unit contracts, and read-only equipment connectivity without touching safety PLCs.",
      },
      {
        phase: "Phase 2: Rule & Incident Calibration",
        duration: "Commissioning",
        summary:
          "Configure deadbands, sustained state durations, alert cooldowns, and correlated multi-signal incident playbooks.",
      },
      {
        phase: "Phase 3: Managed MaaS & SLA Operations",
        duration: "Managed SLA",
        summary:
          "Continuous Remote Operations Center triage, gateway health tracking, and automated work order escalation.",
      },
    ],
    capabilities: [
      {
        name: "Hardware-Agnostic Edge Collection",
        detail:
          "Encrypted store-and-forward ingestion with out-of-order replay, deduplication, and zero write intrusion on local controllers.",
      },
      {
        name: "State-Duration & Correlated Rules",
        detail:
          "Multi-signal rules capturing transient drift, hysteresis, and root-cause grouping while suppressing alarm storms.",
      },
      {
        name: "Portfolio Remote Operations Center",
        detail:
          "Cross-site status boards ordered by criticality with explicit customer-provider delegation boundaries.",
      },
      {
        name: "Standalone or Execution-Linked Modes",
        detail:
          "Operate strictly as a clean visibility and SLA portal, or trigger maintenance tickets and spares reservations on verified faults.",
      },
    ],
    governanceStandards: [
      "Local site control hardware always retains emergency interlock authority",
      "Strict separation between stale/disconnected streams and healthy equipment states",
      "Explicit customer authorization governing every cross-tenant ROC session",
    ],
  },
  {
    slug: "supply-chain-digital-twins",
    code: "Supply & MRP",
    title: "Inventory, Manufacturing MRP & Fulfillment",
    shortTitle: "Supply & MRP",
    heroHeadline: ["Reserve what exists.", "Promise what ships."],
    heroSubtitle:
      "Real-time stock balances, multi-level MRP netting, cut-shop scheduling, procurement matching, and end-to-end fulfillment control.",
    overview:
      "Broken stock promises halt assembly lines and frustrate customers. Gigasys Technologies unites product masters, warehouse bin transfers, Available-to-Promise (ATP) checks, purchase requisitioning, and discrete manufacturing scheduling so planning, stores, and production work from identical numbers.",
    architecturalApproach:
      "From sales intake through cut jobs, machine-capacity checks against maintenance schedules, shipping confirmation, and invoicing, every material movement posts through an immutable ledger eliminating phantom inventory.",
    cardImage: "/media/images/services-card-5.jpg",
    detailVideo: "/media/videos/service-detail-twins.mp4",
    detailImage: "/media/images/service-detail-5.jpg",
    slaHighlight: "ATP Sync",
    slaLabel: "Discrete and process manufacturing depth aligned with inventory and maintenance",
    engagementPhases: [
      {
        phase: "Phase 1: Master Item & Warehouse Setup",
        duration: "Foundation",
        summary:
          "Establish unit-of-measure conversions, storage locators, vendor price lists, and min-max replenishment baselines.",
      },
      {
        phase: "Phase 2: BOM, MRP & Purchasing Sync",
        duration: "Integration",
        summary:
          "Connect production bills of material with reservation checks, three-way invoice verification, and landed costing.",
      },
      {
        phase: "Phase 3: Full Fulfillment & Cycle Control",
        duration: "Operations",
        summary:
          "Operate weighbridge grading, scrap rollup, continuous cycle counts, and reverse RMA returns on one trail.",
      },
    ],
    capabilities: [
      {
        name: "Real-Time Stock & ATP Engine",
        detail:
          "Prevent over-promising with hard bin reservations separating physical on-hand counts from allocated jobs.",
      },
      {
        name: "Multi-Level Manufacturing & MRP",
        detail:
          "Detect component shortages before production release while validating workcenter availability against maintenance calendars.",
      },
      {
        name: "Source-to-Pay & 3-Way Match",
        detail:
          "Requisition approvals, purchase orders, goods receipt verification, landed costs, and supplier discrepancy holds.",
      },
      {
        name: "Omnichannel Orders & Reverse RMA",
        detail:
          "Whole-unit and custom cut-size commerce fulfillment alongside inspected warehouse returns workflows.",
      },
    ],
    governanceStandards: [
      "Quarantined goods released strictly after formal review sign-off",
      "Append-only stock ledger corrected strictly via counter-documents",
      "Unified item costing connecting purchase receipt, WIP scrap, and billing",
    ],
  },
  {
    slug: "cyber-assurance-governance",
    code: "Safety & Governance",
    title: "Process Safety, Compliance & Audit Assurance",
    shortTitle: "Safety & Governance",
    heroHeadline: ["Evidence by design.", "Safety before scale-up."],
    heroSubtitle:
      "SPEED pharma route hazard screening, multi-site geospatial enforcement, role-scoped permissions, and tamper-evident close-out trails.",
    overview:
      "Safety documentation and regulatory readiness fail when assembled weeks after an event. Gigasys Technologies weaves safety gates, chemical hazard screening, geofenced identity validation, and signed checklists directly into everyday operational workflows.",
    architecturalApproach:
      "Every inspection, route screening calculation, permission change, and asset handback writes atomically with its timestamp, spatial coordinates, and user authority—delivering audit-ready proof on demand across distributed regulated estates.",
    cardImage: "/media/images/services-card-6.jpg",
    detailVideo: "/media/videos/service-detail-cyber.mp4",
    detailImage: "/media/images/service-detail-6.jpg",
    slaHighlight: "99.99%",
    slaLabel: "Target platform availability SLA engineered for critical industrial & pharma operations",
    engagementPhases: [
      {
        phase: "Phase 1: Risk, Scope & Role Modeling",
        duration: "Governance",
        summary:
          "Define organization hierarchy boundaries, spatial zones, mandatory training prerequisites, and segregation-of-duties rules.",
      },
      {
        phase: "Phase 2: Workflow & SPEED Enforcement",
        duration: "Activation",
        summary:
          "Wire four-eyes approvals, stop-work authority, and desk-stage synthesis hazard checks prior to plant execution.",
      },
      {
        phase: "Phase 3: Continuous Audit & Evidence Export",
        duration: "Ongoing SLA",
        summary:
          "Real-time compliance calendars, read-and-understood training sign-offs, and cryptographically signed workspace archives.",
      },
    ],
    capabilities: [
      {
        name: "SPEED Chemical Route Screening",
        detail:
          "Identify exothermic, thermal, and stoichiometric risks at the research desk before manufacturing commitment.",
      },
      {
        name: "Geospatial Zones & Geofenced Access",
        detail:
          "Validate attendance, crew punch-in, hazardous area qualifications, and inspection locations against site geometry.",
      },
      {
        name: "Documents & E-Signature Envelopes",
        detail:
          "Keep photos, checklists, contractor permits, and digital acceptance signatures permanently bound to the work record.",
      },
      {
        name: "Signed Workspace Governance",
        detail:
          "Organization-scoped authorization and tamper-evident audit logs spanning every action and escalation.",
      },
    ],
    governanceStandards: [
      "Deterministic permission boundaries scoped by organization and physical place",
      "Tamper-evident audit records linking people, assets, spares, and approvals",
      "Signed data exportability ensuring full institutional data portability",
    ],
  },
];
