export interface WorkflowBlueprint {
  id: string;
  code: string;
  sector: string;
  title: string;
  challenge: string;
  execution: string;
  image: string;
  controls: string[];
}

export const WORKFLOW_BLUEPRINTS: WorkflowBlueprint[] = [
  {
    id: "connected-order-cut-dispatch",
    code: "Manufacturing & MRP",
    sector: "Smart Manufacturing",
    title: "Sales order intake through cut-shop scheduling, asset availability, and proof of delivery",
    challenge:
      "Orders get promised without checking raw stock reservations or live cutter maintenance schedules.",
    execution:
      "GigaOps links commercial intake to real-time ATP bins, checks machine maintenance state before releasing cut jobs, captures signed delivery proof, and posts billing on one record.",
    image: "/media/images/work-case-1.jpg",
    controls: [
      "Unified state across sales, cut job, machine & POD",
      "Whole-unit and custom dimension reservations",
      "Consistent site workflow configuration",
    ],
  },
  {
    id: "maas-telemetry-dispatch",
    code: "MaaS Monitoring",
    sector: "Energy & Utilities",
    title: "Hardware-agnostic MaaS isolating machine faults from connectivity drops across estates",
    challenge:
      "Brief gateway dropouts trigger alert floods that mask real bearing, thermal, or pressure drift.",
    execution:
      "Read-only edge collectors buffer local streams cleanly, verify signal freshness separately from equipment state, and escalate confirmed incidents into technician queues.",
    image: "/media/images/work-case-2.jpg",
    controls: [
      "Data freshness separated from asset condition",
      "Local edge buffering across remote WAN drops",
      "Audited escalation & acknowledgment logs",
    ],
  },
  {
    id: "cmms-loto-workforce-handback",
    code: "Asset & Safety",
    sector: "Smart Manufacturing",
    title: "QR fault intake through qualification-gated LOTO and dual digital handback",
    challenge:
      "Operators report breakdowns in informal chats while uncertified tasks skip parts and sign-off controls.",
    execution:
      "QR intake initiates triaged work orders gated by active technician credentials, MRO spare reservations, isolation checklists, and four-eyes completion signatures.",
    image: "/media/images/work-case-3.jpg",
    controls: [
      "Expired safety credentials block work activation",
      "Spare part reservations linked per repair",
      "Four-eyes completion review before restart",
    ],
  },
  {
    id: "frontline-offline-field-execution",
    code: "Field Mobility",
    sector: "Precision Agriculture",
    title: "Online and offline mobile syncing rounds, geofenced labor punch, and stores moves",
    challenge:
      "Crews inside basements and rural fields lose work or transcribe paper notes after shifts end.",
    execution:
      "Frontline Mobile queues inspection rounds, geofenced punches, barcode spares issues, and photos locally with explicit sync receipt confirmation.",
    image: "/media/images/work-case-4.jpg",
    controls: [
      "Rounds, spares, punch & signatures in one app",
      "Pending-sync state clearly visible to crews",
      "Geofenced time capture tied to active work",
    ],
  },
  {
    id: "speed-pharma-route-safety",
    code: "Pharma & Safety",
    sector: "Life Sciences",
    title: "Desk-stage SPEED chemical safety screening paired with GMP calibration and QA release",
    challenge:
      "Thermal reaction risks emerge late during scale-up while calibration records sit outside quality release.",
    execution:
      "SPEED evaluates synthesis reaction hazards before lab commitments and connects cleanly into GMP instrument calibration, quarantine holds, and electronic QA sign-offs.",
    image: "/media/images/work-case-5.jpg",
    controls: [
      "Pre-pilot thermal & energetic route screening",
      "Quarantined inventory held until QA sign-off",
      "Calibration history attached per asset",
    ],
  },
  {
    id: "self-service-erp-connectors",
    code: "Core Integration",
    sector: "Logistics & Infrastructure",
    title: "Self-service enterprise connectivity synchronizing plant execution to corporate finance",
    challenge:
      "Opening new depots or plants triggers bespoke middleware projects to keep existing finance books aligned.",
    execution:
      "Governed Connector Hub links APIs, flat files, webhooks, and outbound plant agents with live mapping previews, allowlists, and replay recovery.",
    image: "/media/images/work-case-6.jpg",
    controls: [
      "Admin mapping previews & failed-message replay",
      "Reusable templates across new facilities",
      "Reconciled labor, parts & billing journals",
    ],
  },
];
