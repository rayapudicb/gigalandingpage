"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Globe,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { GigasysLogo } from "@/components/GigasysLogo";
import { useTheme } from "@/components/ThemeProvider";
import { useLanguage } from "@/components/LanguageProvider";

const PRODUCT_HREFS = [
  "/products#gigaops",
  "/products#maas",
  "/products#mobile",
  "/products#speed",
  "/products#digital-suite",
  "/products#digital-suite",
];

const SERVICE_HREFS = [
  "/services/cloud-sovereign-infrastructure",
  "/services/ai-cognitive-engineering",
  "/services/digital-core-modernization",
  "/services/industrial-robotics-automation",
  "/services/supply-chain-digital-twins",
  "/services/cyber-assurance-governance",
];

const INDUSTRY_HREFS = [
  "/industries/smart-manufacturing",
  "/industries/precision-agriculture",
  "/industries/financial-core-banking",
  "/industries/autonomous-logistics",
  "/industries/clean-energy-utilities",
  "/industries/life-sciences-clinical",
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const { locale, setLocale, t, locales } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<
    "products" | "services" | "industries" | null
  >(null);
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMega(null);
    setMobileOpen(false);
    setLangOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!langOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [langOpen]);

  const activeLocaleOption =
    locales.find((item) => item.code === locale) || locales[0];

  const isLight = theme === "light";
  const isSolid = scrolled || activeMega !== null || mobileOpen;
  const lightHeader = isLight && isSolid;

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-[14px] font-medium transition ${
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
            className={`font-display whitespace-nowrap text-[18px] font-semibold tracking-[-0.01em] ${
              lightHeader ? "text-[#1C2B33]" : "text-white"
            }`}
          >
            {t.nav.brandName}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Primary"
        >
          <div
            onMouseEnter={() => {
              setActiveMega("products");
              setLangOpen(false);
            }}
            className="relative"
          >
            <Link
              href="/products"
              className={navLinkClass(pathname.startsWith("/products"))}
            >
              <span>{t.nav.links.products}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  activeMega === "products" ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>

          <div
            onMouseEnter={() => {
              setActiveMega("services");
              setLangOpen(false);
            }}
            className="relative"
          >
            <Link
              href="/services"
              className={navLinkClass(pathname.startsWith("/services"))}
            >
              <span>{t.nav.links.services}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  activeMega === "services" ? "rotate-180" : ""
                }`}
              />
            </Link>
          </div>

          <div
            onMouseEnter={() => {
              setActiveMega("industries");
              setLangOpen(false);
            }}
            className="relative"
          >
            <Link
              href="/industries"
              className={navLinkClass(pathname.startsWith("/industries"))}
            >
              <span>{t.nav.links.industries}</span>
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
            {t.nav.links.solutions}
          </Link>

          <Link
            href="/blog"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/blog"))}
          >
            {t.nav.links.blog}
          </Link>

          <Link
            href="/careers"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/careers"))}
          >
            {t.nav.links.careers}
          </Link>

          <Link
            href="/about"
            onMouseEnter={() => setActiveMega(null)}
            className={navLinkClass(pathname.startsWith("/about"))}
          >
            {t.nav.links.about}
          </Link>
        </nav>

        {/* Right Language Switcher + Theme Switcher + CTA */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Multi-lingual Selector */}
          <div ref={langMenuRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLangOpen((v) => !v);
                setActiveMega(null);
              }}
              aria-label={t.nav.languageAria}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              title={t.nav.languageAria}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-2 text-xs font-medium transition ${
                lightHeader
                  ? "border-[#1C2B33]/20 bg-[#F4F5F7] text-[#1C2B33] hover:border-[#1C2B33]"
                  : "border-white/25 bg-white/[0.08] text-white hover:bg-white/16"
              }`}
            >
              <Globe
                className={`h-3.5 w-3.5 ${
                  lightHeader ? "text-[#0F62FE]" : "text-[#9CC2FF]"
                }`}
              />
              <span>{activeLocaleOption.shortLabel}</span>
              <ChevronDown
                className={`h-3 w-3 opacity-70 transition-transform duration-200 ${
                  langOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {langOpen && (
              <div
                role="listbox"
                aria-label={t.nav.languageAria}
                className={`absolute right-0 mt-2 w-48 overflow-hidden rounded-2xl border p-1.5 shadow-2xl backdrop-blur-2xl ${
                  isLight
                    ? "border-[#0B0F15]/12 bg-white/98 text-[#1C2B33]"
                    : "border-white/15 bg-[#070A10]/96 text-white"
                }`}
              >
                {locales.map((item) => {
                  const selected = item.code === locale;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        setLocale(item.code);
                        setLangOpen(false);
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition ${
                        selected
                          ? isLight
                            ? "bg-[#0F62FE]/10 text-[#0F62FE]"
                            : "bg-white/14 text-white"
                          : isLight
                          ? "text-[#353E4A] hover:bg-[#F4F5F7]"
                          : "text-white/80 hover:bg-white/[0.08] hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`inline-flex min-w-[34px] items-center justify-center rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                            isLight
                              ? "bg-[#1C2B33]/8 text-[#1C2B33]"
                              : "bg-white/10 text-white/90"
                          }`}
                        >
                          {item.shortLabel}
                        </span>
                        <span>{item.nativeName}</span>
                      </span>
                      {selected && (
                        <Check className="h-3.5 w-3.5 text-[#0F62FE]" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? t.nav.theme.switchToLight
                : t.nav.theme.switchToDark
            }
            title={
              theme === "dark"
                ? t.nav.theme.switchToLight
                : t.nav.theme.switchToDark
            }
            className={`hidden items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-medium transition sm:inline-flex ${
              lightHeader
                ? "border-[#1C2B33]/20 bg-[#F4F5F7] text-[#1C2B33] hover:border-[#1C2B33]"
                : "border-white/25 bg-white/[0.08] text-white hover:bg-white/16"
            }`}
          >
            {theme === "dark" ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[#FCD34D]" />
                <span>{t.nav.theme.light}</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[#0F62FE]" />
                <span>{t.nav.theme.dark}</span>
              </>
            )}
          </button>

          <Link
            href="/contact"
            className={`group hidden items-center gap-2 whitespace-nowrap rounded-full bg-[#0F62FE] px-5 py-2.5 text-[14px] font-medium text-white transition duration-300 sm:inline-flex ${
              theme === "dark"
                ? "hover:bg-white hover:text-[#05070A]"
                : "hover:bg-[#1C2B33] hover:text-white"
            }`}
          >
            <span>{t.nav.links.contact}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={t.nav.menuAria}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              lightHeader
                ? "border-[#1C2B33]/25 text-[#1C2B33]"
                : "border-white/25 text-white"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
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
                    {t.nav.mega.productsEyebrow}
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-medium leading-tight">
                    {t.nav.mega.productsHeadline}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isLight ? "text-[#434D5B]" : "text-white/70"
                    }`}
                  >
                    {t.nav.mega.productsSummary}
                  </p>
                  <Link
                    href="/products"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE] hover:underline"
                  >
                    <span>{t.nav.mega.productsCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  {t.nav.mega.productItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={PRODUCT_HREFS[idx] || "/products"}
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
                    {t.nav.mega.servicesEyebrow}
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-medium leading-tight">
                    {t.nav.mega.servicesHeadline}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isLight ? "text-[#434D5B]" : "text-white/70"
                    }`}
                  >
                    {t.nav.mega.servicesSummary}
                  </p>
                  <Link
                    href="/services"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE] hover:underline"
                  >
                    <span>{t.nav.mega.servicesCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-2 gap-4">
                  {t.nav.mega.serviceItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={SERVICE_HREFS[idx] || "/services"}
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
                    {t.nav.mega.industriesEyebrow}
                  </div>
                  <h3 className="font-display mt-3 text-3xl font-medium leading-tight">
                    {t.nav.mega.industriesHeadline}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isLight ? "text-[#434D5B]" : "text-white/70"
                    }`}
                  >
                    {t.nav.mega.industriesSummary}
                  </p>
                  <Link
                    href="/industries"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#0F62FE] hover:underline"
                  >
                    <span>{t.nav.mega.industriesCta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="col-span-8 grid grid-cols-3 gap-4">
                  {t.nav.mega.industryItems.map((item, idx) => (
                    <Link
                      key={idx}
                      href={INDUSTRY_HREFS[idx] || "/industries"}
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
              {t.nav.mobileProductsLabel}
            </Link>
            <Link href="/services" className="font-display text-2xl">
              {t.nav.links.services}
            </Link>
            <Link href="/industries" className="font-display text-2xl">
              {t.nav.links.industries}
            </Link>
            <Link href="/work" className="font-display text-2xl">
              {t.nav.links.solutions}
            </Link>
            <Link href="/blog" className="font-display text-2xl">
              {t.nav.links.blog}
            </Link>
            <Link href="/careers" className="font-display text-2xl">
              {t.nav.links.careers}
            </Link>
            <Link href="/about" className="font-display text-2xl">
              {t.nav.links.about}
            </Link>

            {/* Mobile Language Selector Strip */}
            <div className="pt-2">
              <div
                className={`mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                  isLight ? "text-[#525C6B]" : "text-white/60"
                }`}
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{t.nav.languageAria}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {locales.map((item) => {
                  const selected = item.code === locale;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLocale(item.code)}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        selected
                          ? "border-[#0F62FE] bg-[#0F62FE] text-white"
                          : isLight
                          ? "border-[#1C2B33]/20 bg-[#F4F5F7] text-[#1C2B33]"
                          : "border-white/25 bg-white/10 text-white/90"
                      }`}
                    >
                      <span>{item.nativeName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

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
                    <span>{t.nav.theme.lightTheme}</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[#0F62FE]" />
                    <span>{t.nav.theme.darkTheme}</span>
                  </>
                )}
              </button>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0F62FE] px-6 py-2.5 text-sm font-medium text-white"
              >
                <span>{t.nav.contactUsCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
