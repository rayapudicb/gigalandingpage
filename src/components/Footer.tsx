"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { GigasysLogo } from "@/components/GigasysLogo";
import { useLanguage } from "@/components/LanguageProvider";

const COLUMN_HREFS = [
  [
    "/products#gigaops",
    "/products#maas",
    "/products#mobile",
    "/products#speed",
    "/products#digital-suite",
  ],
  [
    "/services/cloud-sovereign-infrastructure",
    "/services/digital-core-modernization",
    "/services/industrial-robotics-automation",
    "/industries/smart-manufacturing",
    "/industries/life-sciences-clinical",
  ],
  ["/about", "/work", "/blog", "/careers", "/contact"],
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="giga-surface border-t giga-border">
      <div className="giga-container py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 border-b giga-border pb-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="type-eyebrow giga-accent">{t.footer.eyebrow}</div>
            <h2 className="type-section mt-3 max-w-[22ch] giga-ink">
              {t.footer.headline}
            </h2>
          </div>
          <div className="flex flex-col justify-between lg:col-span-5 lg:items-end">
            <p className="type-body max-w-[44ch] giga-ink-secondary lg:text-right">
              {t.footer.description}
            </p>
            <Link
              href="/contact"
              className="giga-cta-solid group mt-7 inline-flex w-fit items-center gap-3 rounded-full px-7 py-3.5 text-[15px] font-medium transition"
            >
              <span>{t.footer.cta}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 py-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center">
                <GigasysLogo size={34} />
              </span>
              <span className="font-display text-xl font-semibold giga-ink">
                {t.footer.brandName}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium giga-ink-secondary">
              <a
                href="mailto:connect@gigasystech.com"
                className="inline-flex items-center gap-2 hover:text-[#0F62FE]"
              >
                <Mail className="h-4 w-4 text-[#0F62FE]" />
                <span>connect@gigasystech.com</span>
              </a>
              <a
                href="tel:+916303162096"
                className="inline-flex items-center gap-2 hover:text-[#0F62FE]"
              >
                <Phone className="h-4 w-4 text-[#0F62FE]" />
                <span>+91-6303162096</span>
              </a>
            </div>

            <div className="mt-6 space-y-3 type-meta giga-ink-secondary">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                <div>
                  <span className="font-semibold giga-ink">
                    {t.footer.usEntity}
                  </span>
                  <div>{t.footer.usAddress}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F62FE]" />
                <div>
                  <span className="font-semibold giga-ink">
                    {t.footer.inEntity}
                  </span>
                  <div>{t.footer.inAddress}</div>
                  <div className="mt-1 tabular-nums giga-ink-muted">
                    {t.footer.inCin}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 lg:col-span-7">
            {t.footer.columns.map((col, colIdx) => (
              <div key={colIdx}>
                <h3 className="type-meta font-medium giga-ink-muted">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((label, linkIdx) => (
                    <li key={linkIdx}>
                      <Link
                        href={COLUMN_HREFS[colIdx]?.[linkIdx] || "/"}
                        className="text-sm giga-ink-secondary transition hover:text-[#0F62FE]"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t giga-border pt-7 type-meta giga-ink-muted sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {t.footer.copyright}
          </div>
          <div>{t.footer.securityBadge}</div>
        </div>
      </div>
    </footer>
  );
}
