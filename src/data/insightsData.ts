export interface ResearchPaper {
  id: string;
  category: "MaaS & Telemetry" | "Mobile & Field" | "Unified Operations" | "Safety & AI";
  issueCode: string;
  title: string;
  thesisQuote: string;
  abstract: string;
  keyFindings: string[];
  image: string;
}

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: "maas-condition-vs-freshness",
    category: "MaaS & Telemetry",
    issueCode: "MaaS Note",
    title: "Separating Asset Condition From Telemetry Freshness",
    thesisQuote:
      "A silent sensor is neither healthy nor broken—it is stale until link recovery.",
    abstract:
      "How read-only edge buffering, lag checks, and multi-signal state rules isolate equipment drift without modifying local safety PLCs.",
    keyFindings: [
      "Explicit stale states prevent false-green monitoring boards during outages.",
      "Local store-and-forward preserves event traces across WAN drops.",
      "Related alarms consolidate into one actionable fault ticket.",
    ],
    image: "/media/images/insights-paper-1.jpg",
  },
  {
    id: "configurable-industry-packs",
    category: "Unified Operations",
    issueCode: "Platform Note",
    title: "One Configurable Core Across Multi-Site Plants & Depots",
    thesisQuote:
      "Sites share the same operational mechanics—work, crew, stock, and proof—while rules adapt per facility.",
    abstract:
      "Separating tenant-isolated execution ledgers from site metadata prevents software fragmentation when adding facilities.",
    keyFindings: [
      "Configurable terminology fits manufacturing, agriculture, utilities, and labs.",
      "Custom rules evolve cleanly without duplicating codebases.",
      "Connector Hub aligns operations with existing finance books.",
    ],
    image: "/media/images/insights-paper-2.jpg",
  },
  {
    id: "frontline-offline-integrity",
    category: "Mobile & Field",
    issueCode: "Mobility Note",
    title: "Deterministic Offline Queues Without Silent State Loss",
    thesisQuote:
      "Field software must distinguish a queued draft from a server-committed transaction.",
    abstract:
      "Patterns behind skill-gated tasks, barcode asset lookup, geofenced time punch, and verifiable sync receipts.",
    keyFindings: [
      "Pending-sync status stays visible on-device until acknowledged.",
      "QR/Barcode scanning replaces manual asset and spare selection.",
      "Credential checks unlock restricted safety steps automatically.",
    ],
    image: "/media/images/insights-paper-3.jpg",
  },
  {
    id: "speed-process-safety-desk",
    category: "Safety & AI",
    issueCode: "Safety Note",
    title: "Screening Chemical Route Hazards Prior to Kilo-Lab Scale-Up",
    thesisQuote:
      "Desk screening catches thermal instability while synthesis routes can still be adjusted cleanly.",
    abstract:
      "Pairing SPEED reaction energetics checks with GMP calibration rounds, quarantined batch holds, and dual QA release.",
    keyFindings: [
      "Standardized thermal, oxygen-balance, and incompatibility scoring.",
      "Material balances and process sustainability metrics in one dossier.",
      "Quarantined stock held strictly pending dual QA approval.",
    ],
    image: "/media/images/insights-paper-4.jpg",
  },
  {
    id: "unified-order-to-cash-mrp",
    category: "Unified Operations",
    issueCode: "Supply Note",
    title: "Preventing Double-Promised Stock Across Production & MRO",
    thesisQuote:
      "A part promised to both an emergency repair and a rush order stalls one of the two.",
    abstract:
      "Hard warehouse bin reservations, available-to-promise checks aligned with maintenance calendars, and three-way matching.",
    keyFindings: [
      "Ledger reservations separate on-hand stock from allocated jobs.",
      "MRP checks machine maintenance windows prior to shop release.",
      "Three-way purchase matching blocks unverified vendor bills.",
    ],
    image: "/media/images/insights-paper-5.jpg",
  },
  {
    id: "bounded-voice-ai-ops",
    category: "Safety & AI",
    issueCode: "AI Note",
    title: "Operational AI With Bounded Tool Scopes & Live Handoff",
    thesisQuote:
      "Operational AI accelerates triage and SOP retrieval while humans retain commit authority.",
    abstract:
      "Grounded retrieval patterns linking approved manuals, call transcripts, whisper coaching, and explicit human approvals.",
    keyFindings: [
      "Retrieves strictly from approved SOPs and inventory records.",
      "Supervisors monitor live audio and take over calls anytime.",
      "Critical operational writes require explicit human review.",
    ],
    image: "/media/images/insights-paper-6.jpg",
  },
];
