"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { BLOG_POSTS, BlogPost } from "@/data/blogData";
import type { BlogSlug } from "@/i18n";

const CATEGORIES: ("All" | BlogPost["category"])[] = [
  "All",
  "MaaS & Telemetry",
  "Plant Reliability",
  "Field Mobility",
  "Enterprise AI",
];

export default function BlogPage() {
  const { t } = useLanguage();
  const [category, setCategory] = useState<"All" | BlogPost["category"]>("All");
  const [openSlug, setOpenSlug] = useState<string>(BLOG_POSTS[0].slug);

  const visible =
    category === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === category);

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/blog-hero.mp4"
        eyebrow={t.blogPage.hero.eyebrow}
        headline={t.blogPage.hero.headline}
        subtitle={t.blogPage.hero.subtitle}
        ctaHref="/products#maas"
        ctaLabel={t.blogPage.hero.ctaLabel}
        rightStats={t.blogPage.hero.stats}
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#0B0F15]/12 pb-9">
            <div>
              <div className="text-sm font-medium text-[#0F62FE]">
                {t.blogPage.eyebrow}
              </div>
              <h2 className="font-display mt-2 text-3xl font-medium text-[#1C2B33] md:text-4xl">
                {t.blogPage.headline}
              </h2>
            </div>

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
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post) => {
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
                    <span className="absolute left-4 top-4 rounded-full bg-[#05070A]/80 px-3.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      {catLabel}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center justify-between text-xs text-[#525C6B]">
                        <span>{loc.publishedDate}</span>
                        <span>{loc.readTime}</span>
                      </div>
                      <h3 className="font-display mt-3 text-xl font-medium leading-snug text-[#1C2B33]">
                        {loc.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-[#434D5B]">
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

                    <div className="mt-6 flex items-center justify-between border-t border-[#0B0F15]/10 pt-4">
                      <span className="text-xs text-[#525C6B]">{loc.author}</span>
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

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#0B0F15]/12 bg-[#1C2B33] p-8 text-white md:flex-row md:items-center md:p-10">
            <div>
              <div className="text-sm font-medium text-[#9CC2FF]">
                {t.blogPage.bottomEyebrow}
              </div>
              <h3 className="font-display mt-2 text-2xl font-medium">
                {t.blogPage.bottomHeadline}
              </h3>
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
