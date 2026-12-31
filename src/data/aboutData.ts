export const ABOUT_TEAMS = [
  {
    name: "Product Architecture",
    role: "Core Workflows & Sector Templates",
    focus: "Define operational boundaries, ownership rules, safety gates, and evidence trails across sites.",
  },
  {
    name: "Platform & MaaS Engineering",
    role: "SaaS Core, Telemetry & Security",
    focus: "Build multi-tenant isolation, append-only ledgers, read-only edge buffering, and Connector Hub flows.",
  },
  {
    name: "Frontline Mobile",
    role: "Online & Offline Crew App",
    focus: "Deliver deterministic point-of-work rounds, barcode stores moves, geofenced hours, and signatures.",
  },
  {
    name: "Customer Implementation",
    role: "Discovery to Site Go-Live",
    focus: "Map existing site processes, configure sector packs, and integrate trusted corporate systems.",
  },
];

export const INDIA_REGISTRATION = {
  cin: "U62011AP2025PTC122251",
  dipp: "DIPP302102",
  udyam: "UDYAM-AP-13-0104729",
};

export const ABOUT_CAMPUS_HUBS: {
  title: string;
  location: string;
  focus: string;
  image: string;
  isIndiaEntity?: boolean;
}[] = [
  {
    title: "Dover Corporate Headquarters",
    location: "United States · Gigasys Technologies Inc",
    focus: "Corporate governance, commercial operations, and North American partnerships.",
    image: "/media/images/about-campus-1.jpg",
  },
  {
    title: "Hyderabad Engineering Hub",
    location: "India · Gigasys Technologies Pvt Ltd",
    focus: "GigaOps platform engineering, MaaS telemetry software, frontline mobile, and SPEED safety systems.",
    image: "/media/images/about-campus-2.jpg",
    isIndiaEntity: true,
  },
];

export const CONTACT_HUBS: {
  region: string;
  city: string;
  entity: string;
  address: string;
  phone: string;
  email: string;
  image: string;
  isIndiaEntity?: boolean;
}[] = [
  {
    region: "United States Headquarters",
    city: "Dover, Delaware",
    entity: "Gigasys Technologies Inc",
    address: "8 The Green, Suite B, Dover, DE 19901, USA",
    phone: "+91-6303162096",
    email: "connect@gigasystech.com",
    image: "/media/images/contact-hub-1.jpg",
  },
  {
    region: "India Engineering Hub",
    city: "Hyderabad, India",
    entity: "Gigasys Technologies Pvt Ltd",
    address: "103, New Mark House, Patrika Nagar, HITEC City, Hyderabad, Telangana 500081, India",
    phone: "+91-6303162096",
    email: "connect@gigasystech.com",
    image: "/media/images/contact-hub-2.jpg",
    isIndiaEntity: true,
  },
];
