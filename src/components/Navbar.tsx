"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { GigasysLogo } from "@/components/GigasysLogo";
import { useTheme } from "@/components/ThemeProvider";

const PRODUCT_LINKS = [
  {
    title: "GigaOps Operations Platform",
    href: "/products#gigaops",
    tag: "Core Platform",
    summary: "Unified asset maintenance, workforce scheduling, inventory, manufacturing, and operational finance.",
  },
  {
    title: "MaaS Remote Monitoring",
    href: "/products#maas",
    tag: "Flagship Capability",
    summary: "Continuous equipment telemetry, automated fault correlation, and 24/7 portfolio dispatch.",
  },
  {
    title: "Frontline Mobile Execution",
    href: "/products#mobile",
    tag: "Field App",
    summary: "Offline-resilient rounds, work orders, barcode stores issues, and four-eyes digital sign-off.",
  },
  {
    title: "SPEED Process Safety",
    href: "/products#speed",
    tag: "Life Sciences",
    summary: "Early synthesis route hazard and thermal risk screening before plant scale-up.",
  },
  {
    title: "Giga AI & Voice Agents",
    href: "/products#digital-suite",
    tag: "Assisted AI",
    summary: "Sub-500ms grounded voice assistance with live call supervision and human approval gates.",
  },
  {
    title: "GigaCommerce & CRM Suite",
    href: "/products#digital-suite",
    tag: "Digital Products",
    summary: "Catalog pricing, order fulfillment, revenue operations, and omnichannel communications.",
  },
];

const SERVICE_LINKS = [
  {
    title: "MaaS & Remote Operations",
    href: "/services/cloud-sovereign-infrastructure",
    tag: "MaaS Capability",
    summary: "Standalone remote asset monitoring or full integration into maintenance and crew scheduling.",
  },
  {
    title: "Giga AI & Assisted Intelligence",
    href: "/services/ai-cognitive-engineering",
    tag: "Enterprise AI",
    summary: "Private operational retrieval and sub-500ms voice triage anchored strictly on verified SOPs.",
  },
  {
    title: "Enterprise Core & Integration",
    href: "/services/digital-core-modernization",
    tag: "Unified Core",
    summary: "Configurable industry deployments connected cleanly to trusted corporate systems of record.",
  },
  {
    title: "Asset Maintenance & Frontline Mobile",
    href: "/services/industrial-robotics-automation",
    tag: "Plant & Field",
    summary: "Preventive schedules, safety permits, LOTO controls, QR fault intake, and mobile crew workflows.",
  },
  {
    title: "Inventory, MRP & Fulfillment",
    href: "/services/supply-chain-digital-twins",
    tag: "Supply Chain",
    summary: "Real-time ATP reservations, multi-site transfers, production planning, and dispatch confirmation.",
  },
  {
    title: "Safety, Compliance & Assurance",
    href: "/services/cyber-assurance-governance",
    tag: "Governance",
    summary: "SPEED chemistry safety checks, geofenced controls, e-signatures, and tamper-evident audit logs.",
  },
];

const INDUSTRY_LINKS = [
  {
    title: "Discrete & Process Manufacturing",
    href: "/industries/smart-manufacturing",
    tag: "Flagship Pack",
  },
  {
    title: "Precision Agriculture & Agri-Tech",
    href: "/industries/precision-agriculture",
    tag: "Distributed Fields",
  },
  {
    title: "E-Commerce & Multi-Site Retail",
    href: "/industries/financial-core-banking",
    tag: "Store & DC Ops",
  },
  {
    title: "Transport, Fleet & Cold Chain",
    href: "/industries/autonomous-logistics",
    tag: "Fleet & Depots",
  },
  {
    title: "Energy & Distributed Utilities",
    href: "/industries/clean-energy-utilities",
    tag: "Grid & MaaS",
  },
  {
    title: "Pharmaceuticals & Life Sciences",
    href: "/industries/life-sciences-clinical",
    tag: "SPEED & Quality",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<
    "products" | "services" | "industries" | null
  >(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
  }, [pathname]);

  const isLight = theme === "light";
  const isSolid = scrolled || activeMega !== null || mobileOpen;
  const lightHeader = isLight && isSolid;

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-medium transition ${
      lightHeader
        ? active
          ? "bg-[#1C2B33]/10 text-[#1C2B33]"
          : "text-[#353E4A] hover:text-[#1C2B33]"
        : active
        ? "bg-white/14 text-white"
        : "text-white/85 hover:text-white"
    }`;

  return (
    <header
      onMouseLeave={() => setActiveMega(null)}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        lightHeader
          ? "border-b border-[#0B0F15]/10 bg-white/95 text-[#1C2B33] backdrop-blur-xl"
          : isSolid
          ? "border-b border-white/10 bg-[#05070A]/92 text-white backdrop-blur-xl"
          : "border-b border-transparent bg-gradient-to-b from-[#05070A]/75 to-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1920px] items-center justify-between px-4 sm:px-6 lg:px-10">
        {/* Official Gigasys Technologies Logo */}
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3 focus:outline-none"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-105">
            <GigasysLogo size={28} />
          </span>
          <span
            className={`font-display text-[18px] font-semibold tracking-[-0.01em] ${
              lightHeader ? "text-[#1C2B33]" : "text-white"
            }`}
          >
            Gigasys Technologies
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Primary"
        >
          <div onMouseEnter={() => setActiveMega("products")} className="relative">
            <Link
              href="/products"
              className={navLinkClass(pathname.startsWith("/products"))}
            >
              <span>Products</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  activeMega === "products" ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>

          <div onMouseEnter={() => setActiveMega("services")} className="relative">
            <Link
              href="/services"
              className={navLinkClass(pathname.startsWith("/services"))}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  activeMega === "services" ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>

          <div onMouseEnter={() => setActiveMega("industries")} className="relative">
            <Link
              href="/industries"
              className={navLinkClass(pathname.startsWith("/industries"))}
            >
              <span>Industries</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  activeMega === "industries" ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>

          <Link
            href="/work"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/work"))}
          >
            Solutions
          </Link>

          <Link
            href="/blog"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/blog"))}
          >
            Blog
          </Link>

          <Link
            href="/careers"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/careers"))}
          >
            Careers
          </Link>

          <Link
            href="/about"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/about"))}
          >
            About
          </Link>
        </nav>

        {/* Right Theme Switcher + CTA */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"
            }
            className={`hidden items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition sm:inline-flex ${
              lightHeader
                ? "border-[#1C2B33]/20 bg-[#F4F5F7] text-[#1C2B33] hover:border-[#1C2B33]"
                : "border-white/25 bg-white/[0.08] text-white hover:bg-white/16"
            }`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FCD34D]" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#0F62FE]" />
                <span>Dark</span>
              </>
            )}
          </button>

          <Link
            href="/contact"
            className={`group hidden items-center gap-2 rounded-full bg-[#0F62FE] px-5 py-2.5 text-[14px] font-medium text-white transition duration-300 sm:inline-flex ${
              theme === "dark"
                ? "hover:bg-white hover:text-[#05070A]"
                : "hover:bg-[#1C2B33] hover:text-white"
            }`}
          >
            <span>Contact</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              lightHeader
                ? "border-[#1C2B33]/25 text-[#1C2B33]"
                : "border-white/25 text-white"
            }`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Drawer */}
      {activeMega && (
        <div
          className={`hidden border-t backdrop-blur-2xl lg:block ${
            isLight
              ? "border-[#0B0F15]/10 bg-white/98 text-[#1C2B33]"
              : "border-white/10 bg-[#070A10]/96 text-white"
          }`}
        >
          <div className="mx-auto w-full max-w-[1920px] px-4 py-10 sm:px-6 lg:px-10">
            {activeMega === "products" ? (
              <div className="grid grid-cols-12 gap-8">
                <div
                  className={`col-span-4 border-r pr-8 ${
                    isLight ? "border-[#0B0F15]/10" : "border-white/10"
                  }`}
                >
                  <div className="text-sm font-medium text-[#0F62FE]">
                    Operations Platform &amp; MaaS
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-medium leading-tight">
                    Delivering unified reliability across plants, assets, and crews.
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isLight ? "text-[#434D5B]" : "text-white/70"
                    }`}
                  >
                    Integrated operations software paired with continuous MaaS monitoring,
                    offline mobile execution, and chemistry safety.
                  </p>
                  <Link
                    href="/products"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE] hover:underline"
                  >
                    <span>Explore all products</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  {PRODUCT_LINKS.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className={`group rounded-xl border p-5 transition ${
                        isLight
                          ? "border-[#0B0F15]/10 bg-[#F4F5F7] hover:border-[#0F62FE] hover:bg-white"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#0F62FE]">
                          {item.tag}
                        </span>
                        <ArrowUpRight className="h-4 w-4 opacity-45 transition group-hover:opacity-100" />
                      </div>
                      <div className="font-display mt-2 text-lg font-medium">
                        {item.title}
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isLight ? "text-[#525C6B]" : "text-white/65"
                        }`}
                      >
                        {item.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : activeMega === "services" ? (
              <div className="grid grid-cols-12 gap-8">
                <div
                  className={`col-span-4 border-r pr-8 ${
                    isLight ? "border-[#0B0F15]/10" : "border-white/10"
                  }`}
                >
                  <div className="text-sm font-medium text-[#0F62FE]">
                    Value Delivery &amp; MaaS
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-medium leading-tight">
                    Configure faster. Monitor continuously. Deliver measurable uptime.
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isLight ? "text-[#434D5B]" : "text-white/70"
                    }`}
                  >
                    Enterprise discovery, multi-site configuration, managed remote asset
                    monitoring, and seamless integration into existing systems.
                  </p>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE] hover:underline"
                  >
                    <span>Explore all services</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  {SERVICE_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group rounded-xl border p-5 transition ${
                        isLight
                          ? "border-[#0B0F15]/10 bg-[#F4F5F7] hover:border-[#0F62FE] hover:bg-white"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#0F62FE]">
                          {item.tag}
                        </span>
                        <ArrowUpRight className="h-4 w-4 opacity-45 transition group-hover:opacity-100" />
                      </div>
                      <div className="font-display mt-2 text-lg font-medium">
                        {item.title}
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isLight ? "text-[#525C6B]" : "text-white/65"
                        }`}
                      >
                        {item.summary}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-8">
                <div
                  className={`col-span-4 border-r pr-8 ${
                    isLight ? "border-[#0B0F15]/10" : "border-white/10"
                  }`}
                >
                  <div className="text-sm font-medium text-[#0F62FE]">
                    Industry Solutions
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-medium leading-tight">
                    Purpose-configured for industrial sites and essential sectors.
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isLight ? "text-[#434D5B]" : "text-white/70"
                    }`}
                  >
                    Manufacturing, agriculture, utilities, logistics, retail distribution,
                    and life sciences running on one cohesive enterprise core.
                  </p>
                  <Link
                    href="/industries"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE] hover:underline"
                  >
                    <span>View all industries</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-3 gap-4">
                  {INDUSTRY_LINKS.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`group flex flex-col justify-between rounded-xl border p-5 transition ${
                        isLight
                          ? "border-[#0B0F15]/10 bg-[#F4F5F7] hover:border-[#0F62FE] hover:bg-white"
                          : "border-white/10 bg-white/[0.03] hover:border-white/30 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-xs font-medium ${
                            isLight ? "text-[#525C6B]" : "text-white/60"
                          }`}
                        >
                          {item.tag}
                        </span>
                        <ArrowUpRight className="h-4 w-4 opacity-45 transition group-hover:opacity-100" />
                      </div>
                      <div className="font-display mt-6 text-lg font-medium leading-snug">
                        {item.title}
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Full Drawer */}
      {mobileOpen && (
        <div
          className={`border-t px-5 py-8 lg:hidden ${
            isLight
              ? "border-[#0B0F15]/10 bg-white text-[#1C2B33]"
              : "border-white/10 bg-[#05070A] text-white"
          }`}
        >
          <div className="flex flex-col space-y-4">
            <Link href="/products" className="font-display text-2xl">
              Products &amp; MaaS
            </Link>
            <Link href="/services" className="font-display text-2xl">
              Services
            </Link>
            <Link href="/industries" className="font-display text-2xl">
              Industries
            </Link>
            <Link href="/work" className="font-display text-2xl">
              Solutions
            </Link>
            <Link href="/blog" className="font-display text-2xl">
              Blog
            </Link>
            <Link href="/careers" className="font-display text-2xl">
              Careers
            </Link>
            <Link href="/about" className="font-display text-2xl">
              About
            </Link>

            <div className="flex flex-wrap items-center gap-3 pt-3">
              <button
                type="button"
                onClick={toggleTheme}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium ${
                  isLight
                    ? "border-[#1C2B33]/20 bg-[#F4F5F7] text-[#1C2B33]"
                    : "border-white/25 bg-white/10 text-white"
                }`}
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-4 w-4 text-[#FCD34D]" />
                    <span>Light Theme</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#0F62FE]" />
                    <span>Dark Theme</span>
                  </>
                )}
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F62FE] px-6 py-2.5 text-sm font-medium text-white"
              >
                <span>Contact Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
