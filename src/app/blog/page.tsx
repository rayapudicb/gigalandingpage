"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  ExternalLink,
  FileText,
  Play,
  Radio,
  ShieldCheck,
  X,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { BLOG_POSTS, BlogPost } from "@/data/blogData";
import {
  RADAR_ITEMS,
  RADAR_SECTORS,
  RadarFormatGroup,
  RadarSector,
} from "@/data/radarData";
import type { BlogSlug } from "@/i18n";

const CATEGORIES: ("All" | BlogPost["category"])[] = [
  "All",
  "MaaS & Telemetry",
  "Plant Reliability",
  "Field Mobility",
  "Enterprise AI",
];

const FORMAT_GROUPS: ("all" | RadarFormatGroup)[] = [
  "all",
  "read",
  "video",
  "standard",
];

export default function BlogPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"radar" | "notes">("radar");

  // Industry Radar filters
  const [radarSector, setRadarSector] = useState<"All" | RadarSector>("All");
  const [radarFormat, setRadarFormat] = useState<"all" | RadarFormatGroup>("all");
  const [playingVideoId, setPlayingVideoId] = useState<string>("");

  // Engineering Notes filters
  const [category, setCategory] = useState<"All" | BlogPost["category"]>("All");
  const [openSlug, setOpenSlug] = useState<string>(BLOG_POSTS[0].slug);

  const visibleRadar = RADAR_ITEMS.filter((item) => {
    const sectorMatch = radarSector === "All" || item.sector === radarSector;
    const formatMatch = radarFormat === "all" || item.formatGroup === radarFormat;
    return sectorMatch && formatMatch;
  });

  const visibleNotes =
    category === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  const formatIcon = (group: RadarFormatGroup) => {
    if (group === "video") return <Play className="h-3.5 w-3.5" />;
    if (group === "standard") return <ShieldCheck className="h-3.5 w-3.5" />;
    return <FileText className="h-3.5 w-3.5" />;
  };

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/blog-hero.mp4"
        eyebrow={t.blogPage.hero.eyebrow}
        headline={t.blogPage.hero.headline}
        subtitle={t.blogPage.hero.subtitle}
        ctaHref="/products#maas"
        ctaLabel={t.blogPage.hero.ctaLabel}
      />

      <section className="giga-surface-alt border-b">
        <div className="giga-container giga-section">
          {/* Top-level view toggle */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-8">
            <div className="inline-flex rounded-full border border-[#0B0F15]/12 bg-white p-1">
              <button
                type="button"
                onClick={() => setActiveTab("radar")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  activeTab === "radar"
                    ? "bg-[#1C2B33] text-white"
                    : "text-[#434D5B] hover:text-[#1C2B33]"
                }`}
              >
                <Radio className="h-4 w-4" />
                <span>{t.blogPage.radar.tabRadar}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                    activeTab === "radar"
                      ? "bg-white/15 text-white"
                      : "bg-[#F4F5F7] text-[#5A6472]"
                  }`}
                >
                  {RADAR_ITEMS.length}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("notes")}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  activeTab === "notes"
                    ? "bg-[#1C2B33] text-white"
                    : "text-[#434D5B] hover:text-[#1C2B33]"
                }`}
              >
                <BookOpen className="h-4 w-4" />
                <span>{t.blogPage.radar.tabNotes}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                    activeTab === "notes"
                      ? "bg-white/15 text-white"
                      : "bg-[#F4F5F7] text-[#5A6472]"
                  }`}
                >
                  {BLOG_POSTS.length}
                </span>
              </button>
            </div>

            {activeTab === "radar" ? (
              <div className="flex flex-wrap gap-2">
                {FORMAT_GROUPS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setRadarFormat(group)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                      radarFormat === group
                        ? "bg-[#0F62FE] text-white"
                        : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#0F62FE]"
                    }`}
                  >
                    {t.blogPage.radar.formatLabels[group]}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => {
                  const label =
                    cat === "All"
                      ? t.blogPage.allCategoriesLabel
                      : t.blogPage.categoryLabels[cat] || cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                        category === cat
                          ? "bg-[#1C2B33] text-white"
                          : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {activeTab === "radar" ? (
            <div className="mt-10">
              <div className="max-w-3xl">
                <div className="type-eyebrow text-[#0F62FE]">
                  {t.blogPage.radar.eyebrow}
                </div>
                <h2 className="type-section mt-2 text-[#1C2B33]">
                  {t.blogPage.radar.headline}
                </h2>
                <p className="mt-3 text-[15.5px] leading-relaxed text-[#434D5B]">
                  {t.blogPage.radar.subcopy}
                </p>
              </div>

              {/* Sector filters */}
              <div className="mt-8 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setRadarSector("All")}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    radarSector === "All"
                      ? "bg-[#1C2B33] text-white"
                      : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                  }`}
                >
                  {t.blogPage.radar.allSectorsLabel}
                </button>
                {RADAR_SECTORS.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => setRadarSector(sector)}
                    className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                      radarSector === sector
                        ? "bg-[#1C2B33] text-white"
                        : "border border-[#0B0F15]/15 bg-white text-[#434D5B] hover:border-[#1C2B33]"
                    }`}
                  >
                    {t.blogPage.radar.sectorLabels[sector] || sector}
                  </button>
                ))}
              </div>

              {/* Radar cards */}
              {visibleRadar.length === 0 ? (
                <div className="mt-10 rounded-2xl border border-[#0B0F15]/12 bg-white p-10 text-center text-sm text-[#5A6472]">
                  {t.blogPage.radar.emptyLabel}
                </div>
              ) : (
                <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-2">
                  {visibleRadar.map((item) => {
                    const isPlaying =
                      Boolean(item.youtubeId) && playingVideoId === item.id;
                    const sectorLabel =
                      t.blogPage.radar.sectorLabels[item.sector] || item.sector;

                    return (
                      <article
                        key={item.id}
                        className="flex flex-col justify-between rounded-2xl border border-[#0B0F15]/12 bg-white p-7 transition hover:border-[#0F62FE] md:p-8"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-[#1C2B33] px-3 py-1 text-xs font-medium text-white">
                                {sectorLabel}
                              </span>
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B0F15]/12 bg-[#F4F5F7] px-3 py-1 text-xs font-medium text-[#353E4A]">
                                {formatIcon(item.formatGroup)}
                                <span>{item.formatLabel}</span>
                              </span>
                            </div>
                            <span className="type-meta tabular-nums text-[#5A6472]">
                              {item.curatedDate}
                            </span>
                          </div>

                          <div className="mt-4 text-xs font-semibold uppercase tracking-[0.04em] text-[#5A6472]">
                            {item.source}
                          </div>

                          <h3 className="font-display mt-1.5 text-xl font-medium leading-snug text-[#1C2B33]">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transition hover:text-[#0F62FE]"
                            >
                              {item.title}
                            </a>
                          </h3>

                          {isPlaying && item.youtubeId && (
                            <div className="mt-5 overflow-hidden rounded-xl border border-[#0B0F15]/12 bg-[#05070A]">
                              <div className="aspect-video w-full">
                                <iframe
                                  src={`https://www.youtube-nocookie.com/embed/${item.youtubeId}?rel=0`}
                                  title={item.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                  className="h-full w-full"
                                />
                              </div>
                            </div>
                          )}

                          <div className="mt-5">
                            <div className="text-xs font-semibold text-[#5A6472]">
                              {t.blogPage.radar.whyItMattersLabel}
                            </div>
                            <p className="mt-1.5 text-[15px] leading-[1.55] text-[#353E4A]">
                              {item.whyItMatters}
                            </p>
                          </div>

                          <div className="mt-4 rounded-xl border border-[#0F62FE]/18 bg-[#F4F8FE] p-4">
                            <div className="text-xs font-semibold text-[#0F62FE]">
                              {t.blogPage.radar.gigaopsAngleLabel}
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#1C2B33]">
                              {item.gigaopsAngle}
                            </p>
                          </div>
                        </div>

                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#0B0F15]/10 pt-4">
                          <div className="flex flex-wrap items-center gap-4">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F62FE] hover:text-[#1C2B33]"
                            >
                              <span>{t.blogPage.radar.openSourceLabel}</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>

                            {item.youtubeId && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPlayingVideoId(isPlaying ? "" : item.id)
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C2B33] hover:text-[#0F62FE]"
                              >
                                {isPlaying ? (
                                  <>
                                    <X className="h-3.5 w-3.5" />
                                    <span>{t.blogPage.radar.hideVideoLabel}</span>
                                  </>
                                ) : (
                                  <>
                                    <Play className="h-3.5 w-3.5" />
                                    <span>{t.blogPage.radar.watchInlineLabel}</span>
                                  </>
                                )}
                              </button>
                            )}
                          </div>

                          <Link
                            href={item.relatedHref}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#434D5B] hover:text-[#0F62FE]"
                          >
                            <span className="text-[#5A6472]">
                              {t.blogPage.radar.relatedPrefix}
                            </span>
                            <span>{item.relatedLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              <div className="mt-10 rounded-xl border border-[#0B0F15]/10 bg-white px-6 py-4 text-xs leading-relaxed text-[#5A6472]">
                <div>{t.blogPage.radar.disclaimer}</div>
                <div className="mt-1 text-[#434D5B]">
                  {t.blogPage.radar.pipelineHint}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10">
              <div>
                <div className="type-eyebrow text-[#0F62FE]">
                  {t.blogPage.eyebrow}
                </div>
                <h2 className="type-section mt-2 text-[#1C2B33]">
                  {t.blogPage.headline}
                </h2>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
                {visibleNotes.map((post) => {
                  const isOpen = openSlug === post.slug;
                  const loc = t.blogPage.posts[post.slug as BlogSlug] || post;
                  const catLabel =
                    t.blogPage.categoryLabels[post.category] || post.category;
                  return (
                    <article
                      key={post.slug}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white transition hover:border-[#0F62FE]"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-[#E6E8EC]">
                        <img
                          src={post.image}
                          alt={loc.title}
                          className="editorial-photo h-full w-full object-cover"
                        />
                        <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/75 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                          {catLabel}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-7">
                        <div>
                          <h3 className="font-display text-xl font-medium leading-snug text-[#1C2B33]">
                            {loc.title}
                          </h3>
                          <p className="mt-3 text-[15px] leading-[1.55] text-[#434D5B]">
                            {loc.excerpt}
                          </p>

                          {isOpen && (
                            <div className="mt-5 rounded-xl border border-[#0B0F15]/10 bg-[#F4F5F7] p-4">
                              <div className="text-xs font-semibold text-[#0F62FE]">
                                {t.blogPage.takeawaysHeading}
                              </div>
                              <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-[#1C2B33]">
                                {loc.keyTakeaways.map((item, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F62FE]" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        <div className="mt-6 flex items-center justify-end border-t border-[#0B0F15]/10 pt-4">
                          <button
                            type="button"
                            onClick={() => setOpenSlug(isOpen ? "" : post.slug)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F62FE] hover:text-[#1C2B33]"
                          >
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>
                              {isOpen
                                ? t.blogPage.hideSummary
                                : t.blogPage.showSummary}
                            </span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-[#1C2B33] p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <div className="type-eyebrow text-[#9CC2FF]">
                {t.blogPage.bottomEyebrow}
              </div>
              <h3 className="type-title mt-2">{t.blogPage.bottomHeadline}</h3>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-medium text-[#1C2B33] transition hover:bg-[#0F62FE] hover:text-white"
            >
              <span>{t.blogPage.bottomCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
