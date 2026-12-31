export interface BlogPost {
  slug: string;
  category: "MaaS & Telemetry" | "Plant Reliability" | "Field Mobility" | "Enterprise AI";
  title: string;
  excerpt: string;
  keyTakeaways: string[];
  image: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "maas-monitoring-strategic-capability",
    category: "MaaS & Telemetry",
    title: "Monitoring-as-a-Service Without Disrupting Plant Controllers",
    excerpt:
      "Deploy read-only telemetry adapters across existing equipment to detect degradation early while keeping local interlocks untouched.",
    keyTakeaways: [
      "Separates machine anomalies from gateway connectivity drops.",
      "Leaves emergency stop logic inside local site PLCs.",
      "Links verified faults straight into work orders and spares.",
    ],
    image: "/media/images/blog-post-1.jpg",
  },
  {
    slug: "skill-gated-safety-execution",
    category: "Plant Reliability",
    title: "Enforcing Qualification & Permit Gates Prior to Maintenance Start",
    excerpt:
      "Prevent uncertified work by validating lockout/tagout and high-voltage credentials automatically when jobs are assigned.",
    keyTakeaways: [
      "Blocks task activation if safety certifications are expired.",
      "Keeps shift handovers and contractor permits in one record.",
      "Ties geofenced labor attendance directly to job cost.",
    ],
    image: "/media/images/blog-post-2.jpg",
  },
  {
    slug: "honest-offline-frontline-sync",
    category: "Field Mobility",
    title: "Deterministic Offline Queues for Subterranean & Rural Crews",
    excerpt:
      "Give field teams transparent local queues that preserve inspection evidence offline and confirm core server receipt on reconnect.",
    keyTakeaways: [
      "Clear pending-sync markers prevent silent dropped entries.",
      "Barcode and QR scanning eliminates ambiguous free-text parts input.",
      "Photos, meter readings, and sign-offs stay bound to the job.",
    ],
    image: "/media/images/blog-post-3.jpg",
  },
  {
    slug: "four-eyes-equipment-handback",
    category: "Plant Reliability",
    title: "Dual Electronic Sign-Off Before Equipment Restarts Production",
    excerpt:
      "Consolidate completion checklists, parts issued, and supervisor verification into one close-out workflow.",
    keyTakeaways: [
      "Captures checklists, parts consumed, and dual signatures together.",
      "Reduces post-audit paper reconciliation across regulated lines.",
      "Logs true component and labor cost per asset lifecycle.",
    ],
    image: "/media/images/blog-post-4.jpg",
  },
  {
    slug: "unifying-plant-maintenance-and-production",
    category: "Plant Reliability",
    title: "Synchronizing Maintenance Schedules With Production & Fulfillment",
    excerpt:
      "Avoid missed customer delivery commitments by checking machine maintenance calendars and spare stock in real time.",
    keyTakeaways: [
      "Order intake checks equipment availability and stock together.",
      "Meter triggers alert planners early ahead of cut schedules.",
      "Connector Hub keeps existing accounting ledgers updated.",
    ],
    image: "/media/images/blog-post-5.jpg",
  },
  {
    slug: "grounded-voice-ai-enterprise-ops",
    category: "Enterprise AI",
    title: "Grounded Operational AI Backed by Human Approval Gates",
    excerpt:
      "Assist floor staff and intake desks using internal SOP manuals while reserving record commits for authorized personnel.",
    keyTakeaways: [
      "Cites only approved engineering manuals and stock data.",
      "Supports live call supervision and instant human handoff.",
      "Retains complete audit trails of queries and handoffs.",
    ],
    image: "/media/images/blog-post-6.jpg",
  },
];
