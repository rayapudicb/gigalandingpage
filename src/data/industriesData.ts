export interface IndustrySector {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  heroHeadline: string[];
  heroSubtitle: string;
  sectorContext: string;
  cardImage: string;
  detailVideo: string;
  detailImage: string;
  fieldSolutions: { title: string; detail: string }[];
  regulatoryFocus: string[];
}

export const INDUSTRY_SECTORS: IndustrySector[] = [
  {
    slug: "smart-manufacturing",
    code: "Manufacturing",
    title: "Discrete & Process Manufacturing",
    shortTitle: "Manufacturing",
    heroHeadline: ["One plant record for", "maintenance, spares & MRP."],
    heroSubtitle:
      "Unite asset reliability, worker qualification, MRO stores, production orders, and digital close-out across facilities.",
    sectorContext:
      "GigaOps configures plant hierarchies, preventive meters, spare reservations, and shop-floor close-out onto one workflow connected cleanly to corporate accounting.",
    cardImage: "/media/images/industries-card-1.jpg",
    detailVideo: "/media/videos/industry-detail-manufacturing.mp4",
    detailImage: "/media/images/industry-detail-1.jpg",
    fieldSolutions: [
      {
        title: "Meter & Condition Maintenance",
        detail: "Trigger preventive or corrective orders directly from runtime counters and MaaS alerts.",
      },
      {
        title: "Production & Asset Availability",
        detail: "Check machine maintenance calendars before committing customer delivery dates.",
      },
      {
        title: "MRO Spare Reservations",
        detail: "Separate physical storeroom balances from parts allocated to active repair jobs.",
      },
      {
        title: "Permit & Dual Handback Control",
        detail: "Record LOTO isolation, calibration checks, photos, and second-person close-out.",
      },
    ],
    regulatoryFocus: ["LOTO Safety Isolation", "ISO Operational Quality", "Calibration Control", "Digital Audit Trail"],
  },
  {
    slug: "precision-agriculture",
    code: "Agriculture",
    title: "Precision Agriculture & Agri-Tech",
    shortTitle: "Precision Agriculture",
    heroHeadline: ["Keep distributed fleets", "and irrigation online."],
    heroSubtitle:
      "Coordinate equipment overhauls, remote pump monitoring, offline crews, and regional parts depots across acreage.",
    sectorContext:
      "Seasonal planting and harvest windows leave no room for uncoordinated breakdowns. GigaOps pairs rural offline mobile execution with pump and cold-silo MaaS telemetry.",
    cardImage: "/media/images/industries-card-2.jpg",
    detailVideo: "/media/videos/industry-detail-agriculture.mp4",
    detailImage: "/media/images/industry-detail-2.jpg",
    fieldSolutions: [
      {
        title: "Fleet & Implement Readiness",
        detail: "Run pre-season checklists, QR breakdown intake, and depot spare staging.",
      },
      {
        title: "Irrigation & Silo MaaS",
        detail: "Monitor pump pressure, power drops, and cold storage temperatures remotely.",
      },
      {
        title: "Geofenced Field Attendance",
        detail: "Verify seasonal qualifications and location-stamped hours across dispersed blocks.",
      },
      {
        title: "Weighbridge & Lot Stores",
        detail: "Record incoming harvest grading, moisture logs, and input chemical balances.",
      },
    ],
    regulatoryFocus: ["Traceable Lot Custody", "Fleet Readiness", "Zone Timekeeping"],
  },
  {
    slug: "financial-core-banking",
    code: "Retail & Commerce",
    title: "E-Commerce, Retail & Multi-Site Stock",
    shortTitle: "Retail & Commerce",
    heroHeadline: ["Promise what your stores", "and hubs can deliver."],
    heroSubtitle:
      "Connect catalogs, live warehouse ATP checks, facility refrigeration maintenance, and omnichannel order fulfillment.",
    sectorContext:
      "Retailers balance online orders, store transfers, cold-case reliability, and returned inventory. GigaOps aligns fulfillment commitments with real warehouse and equipment capacity.",
    cardImage: "/media/images/industries-card-3.jpg",
    detailVideo: "/media/videos/industry-detail-banking.mp4",
    detailImage: "/media/images/industry-detail-3.jpg",
    fieldSolutions: [
      {
        title: "Live Multi-Site ATP",
        detail: "Reserve stock dynamically across regional distribution hubs and store backrooms.",
      },
      {
        title: "Cold-Case & Facility Uptime",
        detail: "Route refrigeration thermal excursions straight to store maintenance contractors.",
      },
      {
        title: "GigaCommerce & Custom Sizing",
        detail: "Support whole-item SKUs alongside cut-to-order fulfillment and invoicing.",
      },
      {
        title: "Inspected Reverse RMA",
        detail: "Grade returned goods straight back into saleable inventory or write-off bins.",
      },
    ],
    regulatoryFocus: ["Cold-Chain Integrity", "Inventory Accuracy", "Three-Way Vendor Match"],
  },
  {
    slug: "autonomous-logistics",
    code: "Logistics",
    title: "Transport, Ports & Cold-Chain",
    shortTitle: "Logistics & Fleet",
    heroHeadline: ["Keep every depot unit", "inspected and dispatch ready."],
    heroSubtitle:
      "Unite daily vehicle pre-trip checks, maintenance bays, tire and parts cribs, driver shifts, and delivery proof.",
    sectorContext:
      "Fleet terminals stall when driver defect cards sit unlogged on clipboards. GigaOps routes walk-around inspections directly into workshop schedules and mobile stores.",
    cardImage: "/media/images/industries-card-4.jpg",
    detailVideo: "/media/videos/industry-detail-logistics.mp4",
    detailImage: "/media/images/industry-detail-4.jpg",
    fieldSolutions: [
      {
        title: "Pre-Trip Defect Intake",
        detail: "Convert failed walk-around vehicle checks into prioritized workshop bay tickets.",
      },
      {
        title: "Cold-Chain Excursion Alerts",
        detail: "Track refrigerated trailer stability and escalate temperature drifts early.",
      },
      {
        title: "Depot Parts & Procurement",
        detail: "Manage spare kits, tires, and min-max restocking with three-way bill verification.",
      },
      {
        title: "Yard Zone & Equipment Gates",
        detail: "Match certified operators cleanly to terminal cranes and depot equipment.",
      },
    ],
    regulatoryFocus: ["Pre-Trip Inspection Logs", "Cold-Chain Monitoring", "Contractor Gate Safety"],
  },
  {
    slug: "clean-energy-utilities",
    code: "Energy & Utilities",
    title: "Energy, Grid & Utilities",
    shortTitle: "Energy & Utilities",
    heroHeadline: ["Dispatch certified crews", "to verified network faults."],
    heroSubtitle:
      "Combine remote substation and turbine MaaS telemetry with switching permits, credentials, and offline restoration.",
    sectorContext:
      "Distributed utilities require strict safety authorization before work starts. GigaOps validates high-voltage credentials, isolates permits, and buffers field close-out offline.",
    cardImage: "/media/images/industries-card-5.jpg",
    detailVideo: "/media/videos/industry-detail-energy.mp4",
    detailImage: "/media/images/industry-detail-5.jpg",
    fieldSolutions: [
      {
        title: "Substation & Asset MaaS",
        detail: "Aggregate remote operational status while separating link drops from real faults.",
      },
      {
        title: "Switching & LOTO Permits",
        detail: "Enforce isolation checklists and dual handback verification before re-energizing.",
      },
      {
        title: "Geospatial Corridor Routing",
        detail: "Tie asset locations and access rules cleanly to regional dispatch zones.",
      },
      {
        title: "Spares & Truck Staging",
        detail: "Verify transformer kits and crew vehicle stock ahead of field deployment.",
      },
    ],
    regulatoryFocus: ["Switching Permits", "Asset Isolation Rules", "Restoration Audit Logs"],
  },
  {
    slug: "life-sciences-clinical",
    code: "Life Sciences",
    title: "Pharmaceuticals & Healthcare",
    shortTitle: "Life Sciences",
    heroHeadline: ["Screen route hazards early.", "Validate every plant round."],
    heroSubtitle:
      "SPEED synthesis hazard screening paired with instrument calibration, cleanroom rounds, and dual QA release.",
    sectorContext:
      "Life sciences teams discover hazards too late when safety checks sit in offline spreadsheets. SPEED brings route evaluation to the desk alongside governed GMP maintenance records.",
    cardImage: "/media/images/industries-card-6.jpg",
    detailVideo: "/media/videos/industry-detail-lifesciences.mp4",
    detailImage: "/media/images/industry-detail-6.jpg",
    fieldSolutions: [
      {
        title: "SPEED Chemical Hazard Screening",
        detail: "Calculate thermal runaway risk, oxygen balance, and reaction criticality before pilot transfer.",
      },
      {
        title: "Instrument Calibration & Cleanrooms",
        detail: "Track scheduled calibration due dates, room differentials, and follow-up deviations.",
      },
      {
        title: "Quarantine & QA Hold Queues",
        detail: "Restrict received batches until formal Quality Assurance release approval clears.",
      },
      {
        title: "Clinical Utility Monitoring",
        detail: "Monitor cold pharmacies, negative-pressure rooms, and medical gas infrastructure.",
      },
    ],
    regulatoryFocus: ["Record Integrity", "Dual QA Release", "Calibration Traceability", "Process Safety"],
  },
];
