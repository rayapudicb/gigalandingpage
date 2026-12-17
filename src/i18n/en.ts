import { CORE_PRODUCTS, MAAS_CAPABILITIES, MOBILE_JOURNEYS } from "@/data/productsData";
import { SERVICE_PRACTICES } from "@/data/servicesData";
import { INDUSTRY_SECTORS } from "@/data/industriesData";
import { CASE_STUDIES } from "@/data/workData";
import { BLOG_POSTS } from "@/data/blogData";
import { RESEARCH_PAPERS } from "@/data/insightsData";
import { CAREER_AREAS, JOB_OPENINGS } from "@/data/careersData";
import {
  ABOUT_CAMPUS_HUBS,
  ABOUT_DELIVERY_METRICS,
  ABOUT_TEAMS,
  CONTACT_HUBS,
} from "@/data/aboutData";
import {
  HOME_FIELD_DISPATCHES,
  HOME_HERO_PHRASES,
  HOME_STICKY_PRACTICES,
  HOME_VIDEO_CHAPTERS,
} from "@/data/homeData";
import type {
  BlogSlug,
  CaseStudyId,
  IndustrySlug,
  JobId,
  ProductId,
  ResearchPaperId,
  ServiceSlug,
  TranslationBundle,
} from "./types";

function indexByKey<T, K extends string, V>(
  list: T[],
  getKey: (item: T) => K,
  mapVal: (item: T) => V
): Record<K, V> {
  return list.reduce((acc, item) => {
    acc[getKey(item)] = mapVal(item);
    return acc;
  }, {} as Record<K, V>);
}

export const en: TranslationBundle = {
  meta: {
    siteTitle:
      "Gigasys Technologies — GigaOps Platform, MaaS, Frontline Mobile & Enterprise Consulting",
    pageTitles: {
      "/": "Gigasys Technologies — GigaOps Platform, MaaS, Frontline Mobile & Enterprise Consulting",
      "/products": "Products & MaaS Platform | Gigasys Technologies",
      "/services": "Enterprise Services & Consulting | Gigasys Technologies",
      "/industries": "Industries | Gigasys Technologies",
      "/work": "Solutions | Gigasys Technologies",
      "/blog": "Blog & Perspectives | Gigasys Technologies",
      "/insights": "Capability Briefings | Gigasys Technologies",
      "/careers": "Careers | Gigasys Technologies",
      "/about": "Who We Are | Gigasys Technologies",
      "/contact": "Contact | Gigasys Technologies",
    },
  },
  nav: {
    brandName: "Gigasys Technologies",
    links: {
      products: "Products",
      services: "Services",
      industries: "Industries",
      solutions: "Solutions",
      blog: "Blog",
      careers: "Careers",
      about: "About",
      contact: "Contact",
    },
    mobileProductsLabel: "Products & MaaS",
    contactUsCta: "Contact Us",
    theme: {
      light: "Light",
      dark: "Dark",
      lightTheme: "Light Theme",
      darkTheme: "Dark Theme",
      switchToLight: "Switch to light mode",
      switchToDark: "Switch to dark mode",
    },
    languageAria: "Select language",
    menuAria: "Toggle navigation menu",
    mega: {
      productsEyebrow: "Operations Platform & MaaS",
      productsHeadline:
        "Delivering unified reliability across plants, assets, and crews.",
      productsSummary:
        "Integrated operations software paired with continuous MaaS monitoring, offline mobile execution, and chemistry safety.",
      productsCta: "Explore all products",
      productItems: [
        {
          title: "GigaOps Operations Platform",
          tag: "Core Platform",
          summary:
            "Unified asset maintenance, workforce scheduling, inventory, manufacturing, and operational finance.",
        },
        {
          title: "MaaS Remote Monitoring",
          tag: "Flagship Capability",
          summary:
            "Continuous equipment telemetry, automated fault correlation, and 24/7 portfolio dispatch.",
        },
        {
          title: "Frontline Mobile Execution",
          tag: "Field App",
          summary:
            "Offline-resilient rounds, work orders, barcode stores issues, and four-eyes digital sign-off.",
        },
        {
          title: "SPEED Process Safety",
          tag: "Life Sciences",
          summary:
            "Early synthesis route hazard and thermal risk screening before plant scale-up.",
        },
        {
          title: "Giga AI & Voice Agents",
          tag: "Assisted AI",
          summary:
            "Sub-500ms grounded voice assistance with live call supervision and human approval gates.",
        },
        {
          title: "GigaCommerce & CRM Suite",
          tag: "Digital Products",
          summary:
            "Catalog pricing, order fulfillment, revenue operations, and omnichannel communications.",
        },
      ],
      servicesEyebrow: "Value Delivery & MaaS",
      servicesHeadline:
        "Configure faster. Monitor continuously. Deliver measurable uptime.",
      servicesSummary:
        "Enterprise discovery, multi-site configuration, managed remote asset monitoring, and seamless integration into existing systems.",
      servicesCta: "Explore all services",
      serviceItems: [
        {
          title: "MaaS & Remote Operations",
          tag: "MaaS Capability",
          summary:
            "Standalone remote asset monitoring or full integration into maintenance and crew scheduling.",
        },
        {
          title: "Giga AI & Assisted Intelligence",
          tag: "Enterprise AI",
          summary:
            "Private operational retrieval and sub-500ms voice triage anchored strictly on verified SOPs.",
        },
        {
          title: "Enterprise Core & Integration",
          tag: "Unified Core",
          summary:
            "Configurable industry deployments connected cleanly to trusted corporate systems of record.",
        },
        {
          title: "Asset Maintenance & Frontline Mobile",
          tag: "Plant & Field",
          summary:
            "Preventive schedules, safety permits, LOTO controls, QR fault intake, and mobile crew workflows.",
        },
        {
          title: "Inventory, MRP & Fulfillment",
          tag: "Supply Chain",
          summary:
            "Real-time ATP reservations, multi-site transfers, production planning, and dispatch confirmation.",
        },
        {
          title: "Safety, Compliance & Assurance",
          tag: "Governance",
          summary:
            "SPEED chemistry safety checks, geofenced controls, e-signatures, and tamper-evident audit logs.",
        },
      ],
      industriesEyebrow: "Industry Solutions",
      industriesHeadline:
        "Purpose-configured for industrial sites and essential sectors.",
      industriesSummary:
        "Manufacturing, agriculture, utilities, logistics, retail distribution, and life sciences running on one cohesive enterprise core.",
      industriesCta: "View all industries",
      industryItems: [
        { title: "Discrete & Process Manufacturing", tag: "Flagship Pack" },
        { title: "Precision Agriculture & Agri-Tech", tag: "Distributed Fields" },
        { title: "E-Commerce & Multi-Site Retail", tag: "Store & DC Ops" },
        { title: "Transport, Fleet & Cold Chain", tag: "Fleet & Depots" },
        { title: "Energy & Distributed Utilities", tag: "Grid & MaaS" },
        { title: "Pharmaceuticals & Life Sciences", tag: "SPEED & Quality" },
      ],
    },
  },
  ticker: [
    "Monitoring-as-a-Service (MaaS) · Continuous Equipment Visibility & SLA Dispatch",
    "GigaOps Operations Platform · Maintenance, Workforce, Inventory & MRP",
    "Frontline Mobile App · Resilient Online & Offline Field Execution",
    "SPEED Process Safety · Early Route Hazard Screening for Life Sciences",
    "Giga AI · Grounded Sub-500ms Operational Voice & Triage Assistance",
    "Enterprise Integration · Synchronized Multi-Site Governance · 99.99% SLA",
  ],
  clients: {
    ariaLabel: "Global Enterprise Clients Across United States, Japan, and China",
    eyebrow: "Global Client Footprint · United States · Japan · China",
    headline: "Built for global industrial and enterprise leaders.",
    subcopy:
      "Trusted architectures aligned for high-uptime production, energy, and multi-site industrial corridors worldwide.",
    regions: {
      "United States": "United States",
      Japan: "Japan",
      China: "China",
    },
  },
  footer: {
    eyebrow: "Gigasys Technologies",
    headline:
      "Operational visibility, MaaS telemetry, and connected enterprise delivery.",
    description:
      "Delivering scalable asset monitoring, mobile execution, safety screening, and unified operations software across global sites.",
    cta: "Schedule Executive Briefing",
    brandName: "Gigasys Technologies",
    usEntity: "United States — Gigasys Technologies Inc",
    usAddress: "8 The Green, Suite B, Dover, DE 19901, USA",
    inEntity: "India — Gigasys Technologies Pvt Ltd",
    inAddress:
      "103, New Mark House, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081, India",
    followUs: "Follow us on",
    columns: [
      {
        heading: "Platform & Products",
        links: [
          "GigaOps Operations Platform",
          "MaaS Remote Monitoring",
          "Frontline Mobile App",
          "SPEED Process Safety",
          "Giga AI & Digital Suite",
        ],
      },
      {
        heading: "Capabilities & Sectors",
        links: [
          "Monitoring-as-a-Service (MaaS)",
          "Enterprise Core & Connectors",
          "Asset Maintenance & Mobile",
          "Smart Manufacturing",
          "Life Sciences & Pharma",
        ],
      },
      {
        heading: "Company",
        links: ["About Gigasys", "Solutions", "Blog", "Careers", "Contact"],
      },
    ],
    copyright:
      "Gigasys Technologies Inc · Gigasys Technologies Pvt Ltd. All rights reserved.",
    slaBadge: "99.99% Availability SLA",
    securityBadge: "Enterprise Security & Governance",
  },
  heroControls: {
    pauseHero: "Pause hero cinema",
    playHero: "Play hero cinema",
    pauseAmbient: "Pause ambient video",
    playAmbient: "Play ambient video",
    selectMandate: "Select mandate",
  },
  home: {
    topStrip:
      "GigaOps Platform · MaaS Monitoring · Frontline Mobile · Enterprise Integration",
    heroCtaPrimary: "Explore GigaOps & Products",
    heroCtaSecondary: "Inspect Consulting & MaaS",
    chapterNav: {
      maas: "MaaS Monitoring",
      core: "Operations Core",
      mobile: "Maintenance & Mobile",
      industries: "Industry Solutions",
      safetyAi: "SPEED & Giga AI",
      scrollToExplore: "Scroll to explore",
    },
    mandate: {
      eyebrow: "Our Operating Mandate",
      quote:
        "“Configure the operation once. Never force a plant, crew, or depot to run four tools for one shared job.”",
      attribution: "— Gigasys Technologies · Dover & Hyderabad",
      headlineLines: [
        "Real-time monitoring and",
        "operational discipline for",
        "essential enterprises.",
      ],
      body: "Gigasys Technologies delivers Monitoring-as-a-Service (MaaS), the GigaOps operations platform, offline-capable mobile execution, and SPEED process safety across the United States and India—connecting cleanly to existing systems while giving operational leaders measurable visibility.",
      stats: [
        { value: "MaaS 24/7", label: "Remote Condition Monitoring" },
        { value: "99.99%", label: "Platform Availability SLA" },
        { value: "Offline Ready", label: "Field Mobility & e-Sign-Off" },
        { value: "US · India", label: "Dover & Hyderabad Delivery" },
      ],
    },
    stickySectionSubtitle:
      "Delivering measurable operational value across remote MaaS monitoring, asset reliability, frontline mobile workflows, and enterprise integration.",
    stickyInspectCta: "Inspect Capability",
    heroPhrases: HOME_HERO_PHRASES,
    videoChapters: HOME_VIDEO_CHAPTERS.map((c) => ({
      chapterCode: c.chapterCode,
      domainLabel: c.domainLabel,
      headline: c.headline,
      summary: c.summary,
      metrics: c.metrics,
      ctaLabel: c.ctaLabel,
    })),
    stickyPractices: HOME_STICKY_PRACTICES.map((s) => ({
      code: s.code,
      pillar: s.pillar,
      headline: s.headline,
      description: s.description,
      deliverables: s.deliverables,
      impactMetric: s.impactMetric,
      impactLabel: s.impactLabel,
    })),
    blueprintsSection: {
      eyebrow: "Solution Blueprints",
      headlineLines: ["Proven operational paths", "from alarm to ledger."],
      cta: "All Operational Workflows",
      dispatches: HOME_FIELD_DISPATCHES.map((d) => ({
        code: d.code,
        title: d.title,
        summary: d.summary,
        metric: d.metric,
      })),
    },
  },
  productsPage: {
    hero: {
      eyebrow: "MaaS Monitoring & Enterprise Platform",
      headline: ["Monitor continuously.", "Deliver measurable uptime."],
      subtitle:
        "Gigasys Technologies combines hardware-agnostic Monitoring-as-a-Service (MaaS), unified operational management, offline mobile workflows, and chemical safety screening on one enterprise foundation.",
      ctaLabel: "Request Capability Demo",
      stats: [
        {
          value: "MaaS 24/7",
          label: "Standalone or workflow-linked condition monitoring",
        },
        {
          value: "Offline Ready",
          label: "Verified mobile execution across zero-signal zones",
        },
      ],
    },
    portfolioSection: {
      eyebrow: "Product Architecture Portfolio",
      headline: ["Systems built for operations,", "telemetry, and crew speed."],
    },
    products: indexByKey(
      CORE_PRODUCTS,
      (p) => p.id as ProductId,
      (p) => ({
        tag: p.tag,
        name: p.name,
        headline: p.headline,
        summary: p.summary,
        highlights: p.highlights,
        ctaLabel: p.ctaLabel,
      })
    ),
    maasChapter: {
      chapterCode: "Monitoring-as-a-Service",
      domainLabel: "Remote Asset Intelligence & Edge Telemetry",
      headline: ["Monitor every critical asset.", "Dispatch only on truth."],
      summary:
        "Gigasys MaaS deploys standalone across customer estates or feeds directly into maintenance and crew scheduling—combining encrypted local buffering, state-duration rules, and a 24/7 Remote Operations Center separating machine condition from connectivity outages.",
      metrics: [
        {
          value: "Store & Forward",
          label: "Encrypted local edge buffering through remote WAN dropouts",
        },
        {
          value: "Standalone or Linked",
          label: "Operate as a telemetry portal or automate work order dispatch",
        },
      ],
      ctaLabel: "Inspect MaaS Service Practice",
    },
    maasSection: {
      eyebrow: "MaaS Capabilities Architecture",
      headline: ["Condition intelligence built", "for distributed estates."],
      subcopy:
        "Designed so local plant control hardware always retains safety interlocks while remote engineers gain portfolio-level observability, incident correlation, and SLA accountability.",
      capabilities: MAAS_CAPABILITIES,
    },
    mobileChapter: {
      chapterCode: "Frontline Mobile",
      domainLabel: "Point-of-Work Online & Offline Execution",
      headline: ["Mobile execution built for", "zero-signal plant floors."],
      summary:
        "Technicians, operators, and stores teams execute rounds, repairs, spare issues, and e-signatures directly on mobile or tablet. Online work confirms immediately; offline drafts sync deterministically once connectivity returns.",
      metrics: [
        {
          value: "Full Traceability",
          label: "Rounds, work orders, punch, barcode stores, meters & sign-off",
        },
        {
          value: "Deterministic Sync",
          label: "Maintains signed sync receipts across connectivity drops",
        },
      ],
      ctaLabel: "Request Frontline Mobile Demo",
    },
    mobileSection: {
      eyebrow: "Frontline Mobility Capabilities",
      headline: "Essential field workflows built for reliability.",
      ctaLabel: "Inspect Maintenance & Mobile Practice",
      journeys: MOBILE_JOURNEYS,
    },
    speedChapter: {
      chapterCode: "SPEED Safety",
      domainLabel: "Pharmaceutical Synthesis & Route Hazard Screening",
      headline: ["Screen chemical risk", "before scale-up begins."],
      summary:
        "SPEED brings structured desk screening for thermal energetics, stoichiometric balance, and reaction criticality directly onto the same enterprise record used later for GMP calibration and QA release.",
      metrics: [
        {
          value: "Pre-Pilot Gate",
          label: "Flag reaction hazards while synthesis routes remain flexible",
        },
        {
          value: "Unified Record",
          label: "Traceability connected cleanly to laboratory and plant custody",
        },
      ],
      ctaLabel: "Explore Pharmaceuticals & Safety",
    },
  },
  servicesPage: {
    hero: {
      eyebrow: "Consulting, Implementation & Managed MaaS",
      headline: ["MaaS telemetry and core delivery", "built for lasting value."],
      subtitle:
        "Gigasys Technologies pairs Monitoring-as-a-Service (MaaS), offline mobile execution, and governed enterprise integration—so multi-site organizations gain reliable uptime faster.",
      ctaLabel: "Schedule Capability Review",
      stats: [
        { value: "MaaS 24/7", label: "Remote equipment monitoring & SLA response" },
        { value: "99.99%", label: "Target uptime SLA with multi-tenant governance" },
      ],
    },
    directory: {
      eyebrow: "Service Practice Directory",
      headline: ["Capabilities aligned cleanly", "from edge to enterprise core."],
      benchmarkLabel: "Platform Benchmark",
      inspectLabel: "Inspect",
    },
    showcaseChapter: {
      chapterCode: "Self-Service Connectivity",
      domainLabel: "Governed Enterprise Integration",
      headline: [
        "Connect systems you trust.",
        "Keep ownership cleanly inside.",
      ],
      summary:
        "Our Connector Hub links APIs, flat files, webhooks, and secure on-site agents through replayable mapping flows—ensuring work orders, spares movements, and billing records stay synchronized without exposing brittle integration complexity.",
      metrics: [
        {
          value: "Metadata Driven",
          label: "Site rules evolve cleanly through configuration",
        },
        {
          value: "Audit Replay",
          label:
            "Every inbound and outbound message logged with failure recovery",
        },
      ],
      ctaLabel: "See End-to-End Workflows",
    },
    methodology: {
      eyebrow: "Delivery Methodology",
      headline: "From walkthrough to live site execution.",
      phasePrefix: "Phase",
      stages: [
        {
          step: "01",
          title: "Operational Discovery",
          detail:
            "Map active work orders, technician rosters, spare cribs, and existing financial tools across facilities—deciding clearly what consolidates and what stays connected.",
        },
        {
          step: "02",
          title: "Site & Sector Configuration",
          detail:
            "Establish site hierarchies, skill gates, approval routes, and metadata rules on one shared platform without duplicating custom builds.",
        },
        {
          step: "03",
          title: "System & Edge Telemetry Sync",
          detail:
            "Wire self-service enterprise connectors and read-only MaaS telemetry collectors with store-and-forward edge resilience and full replay journals.",
        },
        {
          step: "04",
          title: "Measurable Floor Go-Live",
          detail:
            "Equip supervisors and mobile crews with offline-ready workflows, four-eyes digital close-out signatures, and 99.99% availability continuity.",
        },
      ],
    },
    detail: {
      backLink: "Back to all services",
      scopeEyebrow: "Practice Scope",
      scopeHeadline: "Configured clearly for measurable uptime.",
      governanceHeading: "Governance Guarantees",
      capabilitiesEyebrow: "Delivered Capabilities",
      capabilitiesHeadline: "What this practice implements on your site.",
      activationEyebrow: "Activation Path",
      activationHeadline: "Structured rollout.",
      discussCtaTemplate: "Discuss {name}",
      scheduleCtaTemplate: "Schedule {name} Walkthrough",
    },
    items: indexByKey(
      SERVICE_PRACTICES,
      (s) => s.slug as ServiceSlug,
      (s) => ({
        code: s.code,
        title: s.title,
        shortTitle: s.shortTitle,
        heroHeadline: s.heroHeadline,
        heroSubtitle: s.heroSubtitle,
        overview: s.overview,
        architecturalApproach: s.architecturalApproach,
        slaHighlight: s.slaHighlight,
        slaLabel: s.slaLabel,
        engagementPhases: s.engagementPhases,
        capabilities: s.capabilities,
        governanceStandards: s.governanceStandards,
      })
    ),
  },
  industriesPage: {
    hero: {
      eyebrow: "Industry Solutions",
      headline: ["Tailored by sector.", "Proven across sites."],
      subtitle:
        "Whether running a manufacturing line, sterile pharma suite, irrigation network, or retail warehouse—our platform adapts terminology, workflows, and MaaS telemetry to deliver immediate value.",
      ctaLabel: "Inspect Solution Blueprints",
      stats: [
        {
          value: "MaaS 24/7",
          label: "Live telemetry adapted to critical industrial assets",
        },
        {
          value: "Multi-Site",
          label: "Rapid configuration across plants, depots & labs",
        },
      ],
    },
    grid: {
      eyebrow: "Sector Packs",
      headline: [
        "Domain configurations shaped",
        "around physical reality.",
      ],
      coreFocusLabel: "Core Focus",
      explorePackLabel: "Explore Pack",
    },
    showcaseChapter: {
      chapterCode: "Additional Verticals",
      domainLabel: "Field Services · Healthcare · Venues & Events",
      headline: ["From stadium gates", "to hospital utility rooms."],
      summary:
        "Beyond our six core packs, GigaOps also configures cleanly for distributed field service contractors, clinical healthcare biomedical uptime, and multi-gate venue event readiness.",
      metrics: [
        {
          value: "Turnstiles to Wards",
          label:
            "Same modular staffing, permits & offline defect tracking",
        },
        {
          value: "Swappy & MyPint",
          label:
            "Paired cleanly with ticketing exchange and retail loyalty products",
        },
      ],
      ctaLabel: "View Full Product & Pack Catalog",
    },
    detail: {
      backLink: "Back to all industries",
      contextEyebrow: "Operational Context",
      contextHeadline: "Tailored vocabulary and rules on one unified core.",
      governanceHeading: "Governance & Operational Controls",
      workflowsEyebrow: "Configured Field Workflows",
      workflowsHeadline: "Pack capabilities in action.",
      discussCtaTemplate: "Discuss {name} Pack",
      scheduleCtaTemplate: "Schedule {name} Walkthrough",
    },
    items: indexByKey(
      INDUSTRY_SECTORS,
      (i) => i.slug as IndustrySlug,
      (i) => ({
        code: i.code,
        title: i.title,
        shortTitle: i.shortTitle,
        heroHeadline: i.heroHeadline,
        heroSubtitle: i.heroSubtitle,
        sectorContext: i.sectorContext,
        transformationThesis: i.transformationThesis,
        benchmarks: i.benchmarks,
        fieldSolutions: i.fieldSolutions,
        regulatoryFocus: i.regulatoryFocus,
      })
    ),
  },
  workPage: {
    hero: {
      eyebrow: "Operational Solution Blueprints",
      headline: ["End-to-end workflows", "built for physical operations."],
      subtitle:
        "See how GigaOps connects maintenance, MaaS remote monitoring, frontline mobile apps, spare parts reservations, process safety, and financial close-out on one unified record.",
      ctaLabel: "Walk Through a Live Workflow",
      stats: [
        {
          value: "MaaS 24/7",
          label:
            "Remote equipment visibility paired with maintenance execution",
        },
        {
          value: "99.99%",
          label: "Target availability SLA across connected sites",
        },
      ],
    },
    filterEyebrow: "Filter by Operational Domain",
    filterHeadline: "Connected solution architectures.",
    allSectorsLabel: "All Sectors",
    sectorLabels: {
      "Smart Manufacturing": "Smart Manufacturing",
      "Energy & Utilities": "Energy & Utilities",
      "Precision Agriculture": "Precision Agriculture",
      "Life Sciences": "Life Sciences",
      "Logistics & Infrastructure": "Logistics & Infrastructure",
    },
    frictionLabel: "Operational Friction Removed",
    workflowLabel: "Platform Workflow",
    bottomEyebrow: "Live Site Walkthroughs",
    bottomHeadline:
      "Bring a site map, roster list, and tools you want to consolidate.",
    bottomCta: "Request Technical Briefing",
    caseStudies: indexByKey(
      CASE_STUDIES,
      (c) => c.id as CaseStudyId,
      (c) => ({
        code: c.code,
        clientProfile: c.clientProfile,
        title: c.title,
        duration: c.duration,
        region: c.region,
        challenge: c.challenge,
        execution: c.execution,
        outcomes: c.outcomes,
      })
    ),
  },
  blogPage: {
    hero: {
      eyebrow: "Gigasys Blog & Perspectives",
      headline: [
        "Practical viewpoints on",
        "reliable industrial operations.",
      ],
      subtitle:
        "Brief, field-grounded articles on Monitoring-as-a-Service (MaaS), asset reliability, offline frontline mobility, process safety, and enterprise AI.",
      ctaLabel: "Explore MaaS Capability",
      stats: [
        { value: "MaaS", label: "Monitoring-as-a-Service perspectives" },
        {
          value: "Operations",
          label: "Maintenance, mobility, safety & AI briefs",
        },
      ],
    },
    eyebrow: "Editorial Dispatches",
    headline: "Latest insights & capability articles.",
    allCategoriesLabel: "All",
    categoryLabels: {
      "MaaS & Telemetry": "MaaS & Telemetry",
      "Plant Reliability": "Plant Reliability",
      "Field Mobility": "Field Mobility",
      "Enterprise AI": "Enterprise AI",
    },
    takeawaysHeading: "Key Value Takeaways",
    hideSummary: "Hide Summary",
    showSummary: "Key Takeaways",
    bottomEyebrow: "Explore MaaS & Platform Capabilities",
    bottomHeadline:
      "See how Gigasys Monitoring-as-a-Service powers multi-site uptime.",
    bottomCta: "Talk to Our Team",
    posts: indexByKey(
      BLOG_POSTS,
      (p) => p.slug as BlogSlug,
      (p) => ({
        publishedDate: p.publishedDate,
        readTime: p.readTime,
        title: p.title,
        excerpt: p.excerpt,
        keyTakeaways: p.keyTakeaways,
        author: p.author,
      })
    ),
  },
  insightsPage: {
    hero: {
      eyebrow: "Platform Capabilities & Architecture Briefs",
      headline: ["Engineering discipline", "from telemetry to sign-off."],
      subtitle:
        "Technical notes detailing how GigaOps separates condition from stale links in MaaS, queues offline mobile evidence honestly, enforces process safety early, and scales via industry packs.",
      ctaLabel: "Explore Product Capabilities",
      stats: [
        { value: "MaaS 24/7", label: "Condition intelligence & SLA governance" },
        {
          value: "99.99%",
          label: "Availability SLA engineered for plant workloads",
        },
      ],
    },
    eyebrow: "Capability Briefings",
    headline: "Platform engineering principles & operational guides.",
    allCategoriesLabel: "All",
    categoryLabels: {
      "MaaS & Telemetry": "MaaS & Telemetry",
      "Mobile & Field": "Mobile & Field",
      "Unified Operations": "Unified Operations",
      "Safety & AI": "Safety & AI",
    },
    guaranteesHeading: "Key Capability Guarantees",
    hideGuarantees: "Hide Guarantees",
    showGuarantees: "Read Guarantees",
    bottomEyebrow: "Technical Evaluation",
    bottomHeadline:
      "Schedule an operational walkthrough tailored to your equipment and workflows.",
    bottomCta: "Schedule Walkthrough",
    papers: indexByKey(
      RESEARCH_PAPERS,
      (p) => p.id as ResearchPaperId,
      (p) => ({
        issueCode: p.issueCode,
        publishedDate: p.publishedDate,
        readTime: p.readTime,
        title: p.title,
        thesisQuote: p.thesisQuote,
        abstract: p.abstract,
        keyFindings: p.keyFindings,
        authors: p.authors,
      })
    ),
  },
  careersPage: {
    hero: {
      eyebrow: "Careers at Gigasys Technologies",
      headline: ["Engineer systems that run", "real global operations."],
      subtitle:
        "Join engineering, MaaS telemetry, quality, product, and applied AI teams solving tangible reliability challenges across manufacturing, utilities, life sciences, and field logistics.",
      ctaLabel: "View Open Positions",
      stats: [
        {
          value: "Hyderabad",
          label: "Primary Product & Engineering Hub (Hybrid)",
        },
        {
          value: "US · India",
          label: "Cross-border delivery & customer impact",
        },
      ],
    },
    culture: {
      eyebrow: "Engineering Culture",
      headline: ["Precision craft built for", "long-horizon reliability."],
      body: "Every system we ship supports technicians on plant floors, operators inside remote command centers, and planners orchestrating critical inventory. We value clarity of engineering, verifiable contracts, and direct ownership.",
      points: [
        "Direct collaboration with enterprise plant, safety, and operations leaders",
        "High-ownership product and MaaS telemetry engineering squads",
        "Direct executive review—send your application straight to hiring leads",
      ],
      imageAlt: "Gigasys field and engineering teams collaborating",
    },
    areas: CAREER_AREAS,
    openingsSection: {
      eyebrow: "Open Roles",
      headline: "Current opportunities in Hyderabad.",
      emailGeneralCv: "Email General CV",
      applyNow: "Apply Now",
      bottomHeadline: "Looking for an engineering role outside these listings?",
      bottomPrefix: "Share your resume directly with our hiring team at",
      bottomCta: "Contact Hiring Team",
      emailSubjectGeneral: "General Career Inquiry — Gigasys Technologies",
      applySubjectPrefix: "Application — ",
      applyBodyGreeting: "Hello Gigasys Hiring Team,",
    },
    openings: indexByKey(
      JOB_OPENINGS,
      (j) => j.id as JobId,
      (j) => ({
        title: j.title,
        team: j.team,
        location: j.location,
        type: j.type,
        summary: j.summary,
      })
    ),
  },
  aboutPage: {
    hero: {
      eyebrow: "About Gigasys Technologies",
      headline: ["Engineering reliability", "across plants and fleets."],
      subtitle:
        "Gigasys Technologies Inc in the United States and Gigasys Technologies Pvt Ltd in India build and deliver MaaS monitoring, GigaOps, offline frontline mobility, and SPEED process safety.",
      ctaLabel: "Explore GigaOps & MaaS",
      stats: [
        { value: "US & India", label: "Dover, DE (USA) & Hyderabad (India) hubs" },
        { value: "MaaS 24/7", label: "Continuous asset telemetry and SLA governance" },
      ],
    },
    principles: {
      eyebrow: "How We Build & Deliver",
      headline: ["Start with the record", "the site struggles to keep."],
      body: "Industrial enterprises run maintenance, workforce rosters, spare parts, procurement, and laboratory safety across fragmented tools—so opening a second factory usually means standing up a second integration stack. Gigasys Technologies replaces isolated spreadsheets with configurable operational modules while integrating cleanly into the financial books your organization already trusts.",
    },
    metrics: ABOUT_DELIVERY_METRICS,
    hubs: ABOUT_CAMPUS_HUBS.map((h) => ({
      title: h.title,
      location: h.location,
      focus: h.focus,
    })),
    charterChapter: {
      chapterCode: "Operating Charter",
      domainLabel: "US & India Product and Delivery Collaboration",
      headline: ["Product rigor paired", "with operational execution."],
      summary:
        "Every engagement begins with structured operational discovery alongside site leaders—simplifying redundant tools, connecting trusted financial systems, and configuring clean multi-site workflows.",
      metrics: [
        {
          value: "99.99%",
          label: "Platform availability target SLA for operational sites",
        },
        {
          value: "Site Agile",
          label: "Rapid multi-site rollouts through metadata configuration",
        },
      ],
      ctaLabel: "Meet Our Engineering Teams",
    },
    orgSection: {
      eyebrow: "Our Engineering Organization",
      headline: "Built around the operator, planner, and plant controller.",
      engageTeam: "Engage Team",
    },
    teams: ABOUT_TEAMS,
  },
  contactPage: {
    hero: {
      eyebrow: "Contact Gigasys Technologies",
      headline: ["Bring a site, a process,", "and tools to simplify."],
      subtitle:
        "Connect with Gigasys Technologies Inc in Dover, Delaware (USA) or Gigasys Technologies Pvt Ltd in HITEC City, Hyderabad (India). Reach us directly at connect@gigasystech.com or +91-6303162096.",
    },
    form: {
      eyebrow: "Direct Engagement Request",
      headline: "Request a site walkthrough or demo.",
      focusLabel: "Primary Focus Area",
      practiceOptions: [
        "GigaOps Operations Platform",
        "Monitoring-as-a-Service (MaaS)",
        "Frontline Mobile Offline App",
        "SPEED Process Safety Screening",
        "Unified Core & Connector Integration",
        "Giga AI & Digital Suite",
      ],
      nameLabel: "Your Name *",
      namePlaceholder: "Full Name",
      orgLabel: "Company / Plant Name",
      orgPlaceholder: "Organization",
      emailLabel: "Work Email *",
      emailPlaceholder: "you@company.com",
      scopeLabel: "Sites, Equipment & Operational Goals",
      scopePlaceholder:
        "Share whether you are evaluating GigaOps Maintenance, MaaS remote telemetry, Frontline mobile execution, or SPEED process safety...",
      submitBtn: "Prepare Inquiry & Email Routing",
      submitted: {
        badge: "Briefing Prepared",
        thankYouPrefix: "Thank you, ",
        bodyPart1: "Your inquiry regarding ",
        bodyForOrgPrefix: "for ",
        bodyPart2: "is ready. You can also email our engineering team directly at ",
        bodyPart3: "or call ",
        resetBtn: "Prepare Another Inquiry",
        emailSubjectPrefix: "Inquiry: ",
      },
    },
    hubs: CONTACT_HUBS.map((h) => ({
      region: h.region,
      city: h.city,
      entity: h.entity,
      address: h.address,
      officeSuffix: " office",
    })),
  },
};
