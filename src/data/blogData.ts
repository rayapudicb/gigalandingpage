export interface BlogPost {
  slug: string;
  category: "MaaS & Telemetry" | "Plant Reliability" | "Field Mobility" | "Enterprise AI";
  publishedDate: string;
  readTime: string;
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  image: string;
  author: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "maas-monitoring-strategic-capability",
    category: "MaaS & Telemetry",
    publishedDate: "December 2026",
    readTime: "4 min read",
    title: "Why Monitoring-as-a-Service (MaaS) Is the Fastest Path to Multi-Site Asset Visibility",
    excerpt:
      "Most enterprises delay continuous equipment monitoring because legacy upgrades feel disruptive. Standalone MaaS delivers immediate fault correlation, freshness clarity, and SLA accountability across existing plant assets.",
    keyTakeaways: [
      "Separates genuine equipment anomalies from transient gateway connectivity interruptions.",
      "Retains emergency stop and safety interlocks strictly inside local site controllers.",
      "Connects verified incidents directly into maintenance work orders and spare reservations.",
    ],
    image: "/media/images/blog-post-1.jpg",
    author: "Gigasys MaaS & Operations Team",
  },
  {
    slug: "skill-gated-safety-execution",
    category: "Plant Reliability",
    publishedDate: "December 2026",
    readTime: "3 min read",
    title: "Stopping Uncertified Dispatches Through Role & Credential Validation",
    excerpt:
      "Ensuring technicians hold current lockout/tagout and high-voltage authorizations before work starts protects personnel, preserves equipment warranties, and satisfies regulatory audits effortlessly.",
    keyTakeaways: [
      "Automated certification verification blocks unapproved task activation prior to start.",
      "Shift handover logs and contractor permits live cleanly beside maintenance history.",
      "Geofenced site check-in links payroll-ready time directly to active work orders.",
    ],
    image: "/media/images/blog-post-2.jpg",
    author: "Gigasys Workforce & Safety Practice",
  },
  {
    slug: "honest-offline-frontline-sync",
    category: "Field Mobility",
    publishedDate: "November 2026",
    readTime: "4 min read",
    title: "Designing Offline Frontline Mobility That Shop-Floor Crews Actually Trust",
    excerpt:
      "Field engineers working inside basements, remote depots, and substation corridors require mobile applications that buffer inspections reliably and confirm official server acceptance upon reconnect.",
    keyTakeaways: [
      "Transparent draft indicators clearly distinguish queued field updates from committed records.",
      "Barcode and QR asset scanning eliminates manual data entry errors under pressure.",
      "Inspection photos and digital sign-off checklists stay permanently attached to the job.",
    ],
    image: "/media/images/blog-post-3.jpg",
    author: "Gigasys Frontline Mobile Group",
  },
  {
    slug: "four-eyes-equipment-handback",
    category: "Plant Reliability",
    publishedDate: "November 2026",
    readTime: "3 min read",
    title: "Closing Maintenance Risk with Dual Electronic Asset Handback",
    excerpt:
      "Returning repaired industrial or pharmaceutical equipment to production requires verified completion checks, reconciled parts consumption, and a formal second-person sign-off on record.",
    keyTakeaways: [
      "Consolidates checklists, meter baselines, parts issues, and dual signatures on one screen.",
      "Eliminates post-audit document assembly across critical regulated manufacturing lines.",
      "Captures true labor and component costs directly against asset lifecycle history.",
    ],
    image: "/media/images/blog-post-4.jpg",
    author: "Gigasys Asset Reliability Team",
  },
  {
    slug: "unifying-plant-maintenance-and-production",
    category: "Plant Reliability",
    publishedDate: "October 2026",
    readTime: "5 min read",
    title: "Synchronizing Maintenance Status with Customer Fulfillment & Cut Capacity",
    excerpt:
      "Commercial promises break when order scheduling operates blind to planned maintenance windows or spare parts shortages. Real-time operational visibility aligns promises directly with floor capacity.",
    keyTakeaways: [
      "Order intake verifies machine readiness and material stock reservations simultaneously.",
      "Preventive meter triggers alert planners early before customer delivery dates slip.",
      "Seamless ERP synchronization updates corporate finance without dual data entry.",
    ],
    image: "/media/images/blog-post-5.jpg",
    author: "Gigasys Enterprise Integration Practice",
  },
  {
    slug: "grounded-voice-ai-enterprise-ops",
    category: "Enterprise AI",
    publishedDate: "October 2026",
    readTime: "4 min read",
    title: "Sub-500ms Grounded Voice AI for Live Industrial & Service Operations",
    excerpt:
      "Responsive operational voice agents resolve routine stock checks, procedure queries, and ticket triage in real time—strictly anchored in company documentation with full supervisor visibility.",
    keyTakeaways: [
      "Low-latency conversational response handles frontline and telephony triage smoothly.",
      "Strict procedural grounding ensures cited steps match approved internal SOPs.",
      "Live call monitoring allows immediate human handoff whenever complexity rises.",
    ],
    image: "/media/images/blog-post-6.jpg",
    author: "Gigasys Applied AI Practice",
  },
];
