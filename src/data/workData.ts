export interface CaseStudy {
  id: string;
  code: string;
  sector: string;
  clientProfile: string;
  title: string;
  duration: string;
  region: string;
  challenge: string;
  execution: string;
  image: string;
  outcomes: { value: string; label: string }[];
  servicesUsed: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "connected-order-cut-dispatch",
    code: "Manufacturing & ERP",
    sector: "Smart Manufacturing",
    clientProfile: "Multi-Site Sheet & Material Processor",
    title: "End-to-end fulfillment connecting sales intake, cut-job scheduling, machine availability, proof of delivery, and billing",
    duration: "Core Blueprint",
    region: "Global Industry Pack",
    challenge:
      "Customer orders were accepted without confirming cutter line availability, raw sheet stock reservations, or live maintenance downtime—creating late promises and manual re-keying.",
    execution:
      "Gigasys connected commercial ordering directly to inventory ATP reservations, checked production cutter availability against live asset maintenance status, captured signed mobile proof of delivery, and posted operational billing on one record.",
    image: "/media/images/work-case-1.jpg",
    outcomes: [
      { value: "Single Record", label: "Sales order, cut job, asset status & POD sharing unified state" },
      { value: "Cut + Unit", label: "Exact dimension jobs matched against reserved raw warehouse stock" },
      { value: "Site Agile", label: "Scaled across locations via configurable workflows and packs" },
    ],
    servicesUsed: ["GigaOps Core", "Inventory & MRP"],
  },
  {
    id: "maas-telemetry-dispatch",
    code: "MaaS Monitoring",
    sector: "Energy & Utilities",
    clientProfile: "Distributed Industrial & Utility Estates",
    title: "Hardware-agnostic Monitoring-as-a-Service separating equipment faults from connectivity noise across remote assets",
    duration: "MaaS Blueprint",
    region: "Multi-Site ROC",
    challenge:
      "Operators suffered alert floods whenever remote site gateways dropped packets briefly, drowning genuine bearing heat or pressure excursions until equipment shut down.",
    execution:
      "Deployed read-only edge collectors with local store-and-forward replay, explicit signal freshness checks, multi-signal state-duration rules, and SLA-tracked escalation into assigned field maintenance orders.",
    image: "/media/images/work-case-2.jpg",
    outcomes: [
      { value: "24/7 ROC", label: "Portfolio visibility separating asset condition from stale signals" },
      { value: "Local Buffer", label: "Zero evidence loss across intermittent remote WAN connections" },
      { value: "SLA Clocks", label: "Automated acknowledgment, shift escalation & audit logbooks" },
    ],
    servicesUsed: ["MaaS Telemetry", "Workforce Dispatch"],
  },
  {
    id: "cmms-loto-workforce-handback",
    code: "Asset & Safety",
    sector: "Smart Manufacturing",
    clientProfile: "High-Throughput Production Campus",
    title: "Closing the breakdown loop from loginless QR fault scan through skill-gated LOTO and four-eyes asset handback",
    duration: "Platform Proof",
    region: "Enterprise Plant",
    challenge:
      "Operators reported line stops over informal chats while planners assigned jobs to uncertified technicians or closed repairs without parts reservation trails and dual safety sign-offs.",
    execution:
      "Rolled out GigaOps Maintenance paired with Workforce qualification checks and MRO storeroom reservations—enforcing lock/tagout verification, spare issue links, true job costs, and second-person close-out signatures.",
    image: "/media/images/work-case-3.jpg",
    outcomes: [
      { value: "Skill-Gated", label: "Expired or missing safety credentials block work start automatically" },
      { value: "QR to Close", label: "Loginless fault intake linked cleanly to reserved MRO spares" },
      { value: "4-Eyes Sign", label: "Second-person verification logged permanently before restart" },
    ],
    servicesUsed: ["Maintenance & Mobile", "Safety & Governance"],
  },
  {
    id: "frontline-offline-field-execution",
    code: "Agriculture & Field",
    sector: "Precision Agriculture",
    clientProfile: "Dispersed Estate & Utility Contractors",
    title: "Online and offline mobile workflows syncing rounds, geofenced labor punch, and bin movements across dead zones",
    duration: "Frontline Mobile",
    region: "Field & Plant",
    challenge:
      "Crews inspecting remote pump houses, basements, and rural parcels lost hours transcribing checklists because connectivity dropped past the depot gate.",
    execution:
      "Deployed Gigasys Frontline mobile with deterministic local draft queues, barcode asset/part scanning, geofenced site punch, inspection photo capture, and explicit sync receipt confirmation.",
    image: "/media/images/work-case-4.jpg",
    outcomes: [
      { value: "Field Tested", label: "Rounds, orders, punch, stores, meters & sign-off in one app" },
      { value: "100% Durable", label: "Offline actions stay transparently queued until server receipt" },
      { value: "Geofenced", label: "Time and attendance validated against physical site zones" },
    ],
    servicesUsed: ["Frontline Mobile", "Workforce & Places"],
  },
  {
    id: "speed-pharma-route-safety",
    code: "Pharma & Safety",
    sector: "Life Sciences",
    clientProfile: "API Synthesis & Biopharma R&D",
    title: "Early desk-stage chemical process safety screening and GMP calibration release on a unified audit platform",
    duration: "SPEED + GMP",
    region: "Regulated Labs",
    challenge:
      "Thermal runaway risks were frequently caught only after routes advanced toward pilot plants, while analytical instrument calibration checks lived outside maintenance and QA release records.",
    execution:
      "Unified SPEED process-safety screening for synthesis chemists with GigaOps Maintenance calibration calendars, quarantined batch approvals, and electronic signature evidence envelopes.",
    image: "/media/images/work-case-5.jpg",
    outcomes: [
      { value: "Desk Gate", label: "Synthesis energetic & oxygen balance risks screened pre-pilot" },
      { value: "QA Release", label: "Quarantined stock held until dual-approval workflow clears" },
      { value: "Traceable", label: "Calibration certificates linked permanently to equipment assets" },
    ],
    servicesUsed: ["SPEED Safety", "Compliance Assurance"],
  },
  {
    id: "self-service-erp-connectors",
    code: "Core Integration",
    sector: "Logistics & Infrastructure",
    clientProfile: "Multi-Site Operations Group",
    title: "Self-service enterprise connectivity synchronizing plant execution records back into corporate finance",
    duration: "Integration Layer",
    region: "Enterprise Core",
    challenge:
      "Running a modern plant operations layer beside legacy accounting ledgers normally meant costly custom middleware for every newly acquired warehouse or factory.",
    execution:
      "Enabled governed Connector Hub workspaces supporting API, file, webhook, and outbound local plant agents with mapped previews, strict allowlists, duplicate suppression, and failed-message replay.",
    image: "/media/images/work-case-6.jpg",
    outcomes: [
      { value: "Self-Service", label: "Workspace admins preview mappings and replay errors directly" },
      { value: "Unified Stack", label: "Onboard new factories rapidly using reusable integration flows" },
      { value: "Reconciled", label: "Operational labor, material & invoicing journals sync with audit proof" },
    ],
    servicesUsed: ["Unified Core", "Connector Hub"],
  },
];
