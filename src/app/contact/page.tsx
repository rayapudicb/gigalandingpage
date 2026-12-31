"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useLanguage } from "@/components/LanguageProvider";
import { RecognitionBadgeLockup } from "@/components/RecognitionMarks";
import { CONTACT_HUBS, INDIA_REGISTRATION } from "@/data/aboutData";

export default function ContactPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [organization, setOrganization] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("");

  const practiceOptions = t.contactPage.form.practiceOptions;
  const selectedPractice = practiceOptions[selectedIdx] || practiceOptions[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/contact-hero.mp4"
        eyebrow={t.contactPage.hero.eyebrow}
        headline={t.contactPage.hero.headline}
        subtitle={t.contactPage.hero.subtitle}
      />

      <section className="giga-surface-alt border-b">
        <div className="giga-container giga-section">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Interactive Scoping Brief Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#0B0F15]/12 bg-white p-8 md:p-10">
                <div className="type-eyebrow text-[#0F62FE]">
                  {t.contactPage.form.eyebrow}
                </div>
                <h2 className="type-section mt-3 text-[#1C2B33]">
                  {t.contactPage.form.headline}
                </h2>

                {submitted ? (
                  <div className="mt-10 rounded-2xl border border-[#0F62FE]/30 bg-[#F4F8FE] p-8">
                    <div className="flex items-center gap-3 text-[#0F62FE]">
                      <CheckCircle2 className="h-6 w-6" />
                      <span className="text-sm font-semibold">
                        {t.contactPage.form.submitted.badge}
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-2xl font-medium text-[#1C2B33]">
                      {t.contactPage.form.submitted.thankYouPrefix}
                      {name}.
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-[#434D5B]">
                      {t.contactPage.form.submitted.bodyPart1}
                      <span className="font-semibold text-[#1C2B33]">
                        {selectedPractice}
                      </span>{" "}
                      {organization
                        ? `${t.contactPage.form.submitted.bodyForOrgPrefix}${organization} `
                        : ""}
                      {t.contactPage.form.submitted.bodyPart2}{" "}
                      <a
                        href={`mailto:connect@gigasystech.com?subject=${encodeURIComponent(
                          `${t.contactPage.form.submitted.emailSubjectPrefix}${selectedPractice}`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\n\n${scope}`
                        )}`}
                        className="font-semibold text-[#0F62FE] underline"
                      >
                        connect@gigasystech.com
                      </a>{" "}
                      {t.contactPage.form.submitted.bodyPart3}{" "}
                      <span className="font-medium">+91-6303162096</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setScope("");
                      }}
                      className="mt-6 rounded-full border border-[#0B0F15]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#1C2B33] hover:border-[#1C2B33]"
                    >
                      {t.contactPage.form.submitted.resetBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-[#434D5B]">
                        {t.contactPage.form.focusLabel}
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {practiceOptions.map((opt, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setSelectedIdx(idx)}
                            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                              selectedIdx === idx
                                ? "bg-[#1C2B33] text-white"
                                : "border border-[#0B0F15]/15 bg-[#F4F5F7] text-[#434D5B] hover:border-[#1C2B33]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-sm font-medium text-[#434D5B]"
                        >
                          {t.contactPage.form.nameLabel}
                        </label>
                        <input
                          id="contact-name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.contactPage.form.namePlaceholder}
                          className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-sm font-medium text-[#434D5B]"
                        >
                          {t.contactPage.form.orgLabel}
                        </label>
                        <input
                          id="contact-org"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder={t.contactPage.form.orgPlaceholder}
                          className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#434D5B]"
                      >
                        {t.contactPage.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contactPage.form.emailPlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-scope"
                        className="block text-sm font-medium text-[#434D5B]"
                      >
                        {t.contactPage.form.scopeLabel}
                      </label>
                      <textarea
                        id="contact-scope"
                        rows={4}
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        placeholder={t.contactPage.form.scopePlaceholder}
                        className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#0F62FE] px-8 py-4 text-[15px] font-medium text-white transition hover:bg-[#1C2B33]"
                    >
                      {t.contactPage.form.submitBtn}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Real US & India Offices */}
            <div className="space-y-6 lg:col-span-5">
              {CONTACT_HUBS.map((hub, idx) => {
                const loc = t.contactPage.hubs[idx] || hub;
                return (
                  <div
                    key={hub.city}
                    className="group overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-12">
                      <div className="relative aspect-[4/3] overflow-hidden bg-[#E6E8EC] sm:aspect-auto sm:h-full sm:min-h-[210px] sm:col-span-5">
                        <img
                          src={hub.image}
                          alt={`${loc.city}${t.contactPage.hubs[idx]?.officeSuffix || ""}`}
                          className="editorial-photo h-full w-full object-cover sm:absolute sm:inset-0"
                        />
                      </div>
                      <div className="p-6 sm:col-span-7">
                        <div className="type-meta font-semibold text-[#0F62FE]">
                          {loc.region}
                        </div>
                        <h3 className="type-title mt-1 text-[#1C2B33]">
                          {loc.city}
                        </h3>
                        <div className="type-meta mt-1 font-medium text-[#5A6472]">
                          {loc.entity}
                        </div>
                        <div className="mt-4 space-y-2.5 text-xs text-[#434D5B]">
                          <div className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#525C6B]" />
                            <span>{loc.address}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5 shrink-0 text-[#525C6B]" />
                            <a href="tel:+916303162096" className="hover:text-[#0F62FE]">
                              {hub.phone}
                            </a>
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="h-3.5 w-3.5 shrink-0 text-[#525C6B]" />
                            <a
                              href={`mailto:${hub.email}`}
                              className="hover:text-[#0F62FE]"
                            >
                              {hub.email}
                            </a>
                          </div>
                        </div>
                        {hub.isIndiaEntity && (
                          <div className="mt-4 border-t border-[#0B0F15]/10 pt-3">
                            <div className="text-xs tabular-nums text-[#5A6472]">
                              {t.footer.inCin}
                            </div>
                            <div className="mt-2.5 flex flex-wrap gap-2">
                              <RecognitionBadgeLockup
                                kind="startupIndia"
                                title={t.recognition.startupIndiaTitle}
                                subtitle={t.recognition.startupIndiaSubtitle}
                                regNumber={INDIA_REGISTRATION.dipp}
                                surface="light"
                                compact
                              />
                              <RecognitionBadgeLockup
                                kind="msme"
                                title={t.recognition.msmeTitle}
                                subtitle={t.recognition.msmeSubtitle}
                                regNumber={INDIA_REGISTRATION.udyam}
                                surface="light"
                                compact
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
