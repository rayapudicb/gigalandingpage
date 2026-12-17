export interface IndustrySector {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  heroHeadline: string[];
  heroSubtitle: string;
  sectorContext: string;
  transformationThesis: string;
  cardImage: string;
  detailVideo: string;
  detailImage: string;
  benchmarks: { value: string; label: string }[];
  fieldSolutions: { title: string; detail: string }[];
  regulatoryFocus: string[];
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    slug: "smart-manufacturing",
    code: "Manufacturing",
    title: "Discrete & Process Manufacturing",
    shortTitle: "Manufacturing",
    heroHeadline: ["One plant operating record.", "Work, crew, spares & MRP."],
    heroSubtitle:
      "Gigasys's flagship industry pack connecting asset maintenance, workforce qualification, MRO stores, production orders, and close-out evidence across multi-plant estates.",
    sectorContext:
      "Factories routinely operate asset reliability, spare parts cribs, shift staffing, and production planning as disconnected programs—creating delays whenever opening new plants.",
    transformationThesis:
      "Gigasys Technologies configures our manufacturing templates onto GigaOps—uniting equipment meters, breakdown dispatches, component ATP checks, and digital close-out signatures consistently.",
    cardImage: "/media/images/industries-card-1.jpg",
    detailVideo: "/media/videos/industry-detail-manufacturing.mp4",
    detailImage: "/media/images/industry-detail-1.jpg",
    benchmarks: [
      { value: "MaaS Ready", label: "Live telemetry escalated automatically into maintenance work queues" },
      { value: "Site Agile", label: "Configure terminology and site rules cleanly per factory" },
      { value: "4-Eyes Close", label: "Formal digital inspection sign-off before equipment restarts" },
    ],
    fieldSolutions: [
      {
        title: "Planned PM & Meter-Triggered Work",
        detail:
          "Equipment counters, inspection rounds, and MaaS condition thresholds initiate work orders automatically with required spares.",
      },
      {
        title: "Cutter & Workcenter Conflict Check",
        detail:
          "Production and cut jobs verify machine maintenance status in real time before committing customer delivery dates.",
      },
      {
        title: "MRO Reservation & Stores Crib Control",
        detail:
          "Separate on-hand warehouse counts from job reservations so technicians never walk up to an empty spare bin.",
      },
      {
        title: "Shop-Floor Evidence & Shift Handover",
        detail:
          "Photos, LOTO safety checks, calibration records, and true maintenance labor/material cost stay on the job.",
      },
    ],
    regulatoryFocus: ["LOTO Safety Isolation", "ISO Operational Quality", "Calibration Compliance", "Digital Audit Trail"],
  },
  {
    slug: "precision-agriculture",
    code: "Agriculture",
    title: "Precision Agriculture & Agri-Tech",
    shortTitle: "Precision Agriculture",
    heroHeadline: ["Keep narrow seasonal", "field windows moving."],
    heroSubtitle:
      "Coordinating heavy field equipment maintenance, irrigation telemetry, mobile crews, and depot supply readiness across non-contiguous acreage.",
    sectorContext:
      "Commercial agricultural estates, processing co-ops, and regional irrigation districts face short seasonal planting and harvest windows where any delayed repair or missing part costs an entire crop cycle.",
    transformationThesis:
      "Gigasys configures Places & Geospatial zones, MaaS pump and cold-storage monitoring, mobile skill-gated maintenance, and mobile stock issuance so crews never arrive on site unprepared.",
    cardImage: "/media/images/industries-card-2.jpg",
    detailVideo: "/media/videos/industry-detail-agriculture.mp4",
    detailImage: "/media/images/industry-detail-2.jpg",
    benchmarks: [
      { value: "Offline App", label: "Field technicians capture rounds, defects & parts without rural signal" },
      { value: "Geofenced", label: "GPS-verified time punch and checkpoint validation per farm parcel" },
      { value: "MaaS Pumps", label: "Continuous monitoring for irrigation pressure, cold silos & generators" },
    ],
    fieldSolutions: [
      {
        title: "Field Fleet & Implement Maintenance",
        detail:
          "Pre-season inspection rounds, breakdown triage by QR code, and depot parts staging before crews roll out.",
      },
      {
        title: "Remote Irrigation & Pump MaaS",
        detail:
          "Detect abnormal pressure drop, pump cavitation, or power trips remotely and dispatch mobile mechanics immediately.",
      },
      {
        title: "Distributed Crew Scheduling & Payroll",
        detail:
          "Manage seasonal certifications, geofenced time capture, and pay-ready export across dispersed estate locations.",
      },
      {
        title: "Weighbridge & Silo Inventory Receipt",
        detail:
          "Grade incoming lots cleanly, record moisture checks, and maintain traceable cold-chain and chemical stores control.",
      },
    ],
    regulatoryFocus: ["Food Safety Traceability", "Heavy Fleet Readiness", "Water & Input Accounting"],
  },
  {
    slug: "financial-core-banking",
    code: "Retail & Commerce",
    title: "E-Commerce, Retail & Multi-Site Stock",
    shortTitle: "Retail & Commerce",
    heroHeadline: ["Promise what your stores", "and DCs can fulfil."],
    heroSubtitle:
      "Connecting GigaCommerce catalogues, real-time inventory ATP, store equipment uptime, regional crew rosters, and omnichannel customer engagement.",
    sectorContext:
      "Retail chains and distribution centers juggle online order promises against regional stock transfers, cold-case maintenance failures, cut-size orders, and distributed store teams.",
    transformationThesis:
      "Gigasys unites whole-unit and custom-dimension ordering, real-time warehouse ATP checks, RMA returns inspection, and facility maintenance on a shared core paired with MyPint loyalty tools.",
    cardImage: "/media/images/industries-card-3.jpg",
    detailVideo: "/media/videos/industry-detail-banking.mp4",
    detailImage: "/media/images/industry-detail-3.jpg",
    benchmarks: [
      { value: "Real-Time ATP", label: "Instant available-to-promise checks across stores and distribution hubs" },
      { value: "Cut & Unit", label: "Native support for whole-item SKUs alongside custom cut dimensions" },
      { value: "Unified RMA", label: "Structured reverse returns grading directly back into saleable or scrap bins" },
    ],
    fieldSolutions: [
      {
        title: "Multi-Warehouse ATP & Stock Transfers",
        detail:
          "Reserve stock dynamically per sales order and balance inventory cleanly across store backrooms and regional depots.",
      },
      {
        title: "Store HVAC, Refrigeration & DC Conveyors",
        detail:
          "Prevent perishables spoilage via automated MaaS thermal alerts escalating straight to store facility contractors.",
      },
      {
        title: "Digital Commerce & Loyalty Stack",
        detail:
          "Power catalog pricing rules, order fulfillment, automated customer communications, and merchant rewards workflows.",
      },
      {
        title: "Crew Rosters & Compliance Checks",
        detail:
          "Ensure licensed forklift and store handling staff are rostered cleanly across multi-shift warehouse peaks.",
      },
    ],
    regulatoryFocus: ["Cold-Chain Integrity", "Tax & Multi-Currency Accuracy", "Three-Way Vendor AP Control"],
  },
  {
    slug: "autonomous-logistics",
    code: "Logistics",
    title: "Transport, Ports & Cold-Chain Warehousing",
    shortTitle: "Logistics & Fleet",
    heroHeadline: ["Keep every depot vehicle", "and run ready to dispatch."],
    heroSubtitle:
      "Bringing daily vehicle defect checks, depot maintenance bays, tire/part cribs, driver shifts, and proof-of-delivery together.",
    sectorContext:
      "Fleet depots and port terminals lose utilization whenever driver pre-trip inspection defects sit unnoticed in paper folders or maintenance delays miss dispatch windows.",
    transformationThesis:
      "Gigasys connects driver defect intake, bay technician scheduling, mobile barcode parts issue, and customer delivery proof inside one continuous operational timeline.",
    cardImage: "/media/images/industries-card-4.jpg",
    detailVideo: "/media/videos/industry-detail-logistics.mp4",
    detailImage: "/media/images/industry-detail-4.jpg",
    benchmarks: [
      { value: "Pre-Trip Digital", label: "Walk-around vehicle inspections feeding instant bay corrective work" },
      { value: "Depot-to-POD", label: "Dispatch readiness, warehouse cross-dock pick & verified delivery evidence" },
      { value: "Yard Geofence", label: "Zone-level tracking for trailers, containers, cranes & mobile equipment" },
    ],
    fieldSolutions: [
      {
        title: "Pre-Trip Checks & Fleet PM Bays",
        detail:
          "Turn failed daily safety checks into scheduled workshop bays aligned cleanly with vehicle odometer triggers.",
      },
      {
        title: "Cold-Chain Excursion MaaS Alerts",
        detail:
          "Monitor reefer container temperatures in transit and trigger depot containment immediately on threshold drift.",
      },
      {
        title: "Depot Parts Crib & Procurement",
        detail:
          "Track consumables, spare kits, and min-max vendor replenishments with formal three-way invoice matching.",
      },
      {
        title: "Cross-Dock Crew & Permit Dispatch",
        detail:
          "Match certified operators cleanly to crane and terminal equipment shifts while logging gate contractor entries.",
      },
    ],
    regulatoryFocus: ["Roadworthiness & Pre-Trip Logs", "GDP Cold-Chain Monitoring", "Contractor Gate Safety"],
  },
  {
    slug: "clean-energy-utilities",
    code: "Energy & Utilities",
    title: "Energy, Grid & Distributed Utilities",
    shortTitle: "Energy & Utilities",
    heroHeadline: ["Route qualified crews to", "distributed network faults."],
    heroSubtitle:
      "Linking remote substation and renewable site telemetry, geospatial network zones, high-voltage credentials, and verified field restoration.",
    sectorContext:
      "Grid operators, solar portfolios, and utility field contractors manage vast networks where sending an uncertified crew or arriving without isolating permits wastes hours during critical outages.",
    transformationThesis:
      "Gigasys pairs hardware-agnostic MaaS network telemetry with Geospatial corridor mapping, strict skill-gating on mobile work orders, and offline field restoration evidence.",
    cardImage: "/media/images/industries-card-5.jpg",
    detailVideo: "/media/videos/industry-detail-energy.mp4",
    detailImage: "/media/images/industry-detail-5.jpg",
    benchmarks: [
      { value: "Skill-Gated", label: "High-voltage permits strictly enforce current operator certifications" },
      { value: "MaaS ROC", label: "Separates real feeder faults from temporary gateway telemetry blackouts" },
      { value: "Offline Sync", label: "Field crews record pole photos, switching logs & close-out offline" },
    ],
    fieldSolutions: [
      {
        title: "Substation, Wind & Solar MaaS Monitoring",
        detail:
          "Aggregate multi-site operational status, correlate feeder alarms, and escalate breaches under SLA clocks.",
      },
      {
        title: "Permits, LOTO & High-Voltage Safety",
        detail:
          "Enforce step-by-step isolation checklists and four-eyes authorization before energized asset return.",
      },
      {
        title: "Geospatial Network & Crew Routing",
        detail:
          "Tie assets, fault corridors, and crew dispatch directly to verified regional service zones and access permits.",
      },
      {
        title: "Spares Staging & Vehicle Checks",
        detail:
          "Verify transformer kits and truck inventory ahead of storm dispatch with full field cost attribution.",
      },
    ],
    regulatoryFocus: ["High-Voltage Switching Permits", "Critical Infrastructure Isolation", "Outage Audit Trails"],
  },
  {
    slug: "life-sciences-clinical",
    code: "Life Sciences",
    title: "Pharmaceuticals, Chemistry & Healthcare",
    shortTitle: "Life Sciences",
    heroHeadline: ["Screen route hazards early.", "Validate every plant round."],
    heroSubtitle:
      "SPEED chemistry process-safety screening alongside calibration management, cleanroom operator rounds, batch evidence, and four-eyes release.",
    sectorContext:
      "Pharmaceutical plants, contract manufacturing sites, and clinical facilities require unbreakable audit custody—yet early synthesis route hazards often surface late during scale-up.",
    transformationThesis:
      "Gigasys unifies early desk process-safety screening in SPEED with calibrated GMP asset schedules, role-scoped signatures, and tamper-evident cleanroom inspection logs in GigaOps.",
    cardImage: "/media/images/industries-card-6.jpg",
    detailVideo: "/media/videos/industry-detail-lifesciences.mp4",
    detailImage: "/media/images/industry-detail-6.jpg",
    benchmarks: [
      { value: "SPEED Core", label: "Desk-stage energetic, thermal & synthesis hazard screening before scale-up" },
      { value: "4-Eyes QA", label: "Mandatory dual electronic verification on calibration & work close-out" },
      { value: "Audit Trail", label: "Immutable timestamped trail linking people, certificates, lots & tools" },
    ],
    fieldSolutions: [
      {
        title: "SPEED Chemical Process Safety Screening",
        detail:
          "Evaluate reaction hazards, oxygen balance, and route thermochemistry before transferring processes into plant reactors.",
      },
      {
        title: "GMP Asset Calibration & Cleanroom Rounds",
        detail:
          "Enforce scheduled instrument calibration, differential pressure checkpoints, and automatic deviation CAPA triggers.",
      },
      {
        title: "Quarantined Materials & Review Releases",
        detail:
          "Hold received excipients and spare components in quarantine queues until Quality Assurance signs release approval.",
      },
      {
        title: "Healthcare & Sterile Facility Uptime",
        detail:
          "Monitor cold pharmacies, negative-pressure rooms, and medical gas infrastructure under 24/7 MaaS SLA visibility.",
      },
    ],
    regulatoryFocus: ["Electronic Record Integrity", "Dual-Sign Quality Review", "Calibration Traceability", "Process Safety Governance"],
  },
];
