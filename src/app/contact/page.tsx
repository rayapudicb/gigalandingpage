"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CONTACT_HUBS } from "@/data/aboutData";

const PRACTICE_OPTIONS = [
  "GigaOps Operations Platform",
  "Monitoring-as-a-Service (MaaS)",
  "Frontline Mobile Offline App",
  "SPEED Process Safety Screening",
  "Unified Core & Connector Integration",
  "Giga AI & Digital Suite",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedPractice, setSelectedPractice] = useState(PRACTICE_OPTIONS[0]);
  const [organization, setOrganization] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="giga-surface">
      <PageHero
        videoSrc="/media/videos/contact-hero.mp4"
        eyebrow="Contact Gigasys Technologies"
        headline={["Bring a site, a process,", "and tools to simplify."]}
        subtitle="Connect with Gigasys Technologies Inc in Dover, Delaware (USA) or Gigasys Technologies Pvt Ltd in HITEC City, Hyderabad (India). Reach us directly at connect@gigasystech.com or +91-6303162096."
      />

      <section className="giga-surface-alt border-b">
        <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-24 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Interactive Scoping Brief Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#0B0F15]/12 bg-white p-8 md:p-10">
                <div className="text-sm font-medium text-[#0F62FE]">
                  Direct Engagement Request
                </div>
                <h2 className="font-display mt-3 text-3xl font-medium text-[#1C2B33] md:text-4xl">
                  Request a site walkthrough or demo.
                </h2>

                {submitted ? (
                  <div className="mt-10 rounded-2xl border border-[#0F62FE]/30 bg-[#F4F8FE] p-8">
                    <div className="flex items-center gap-3 text-[#0F62FE]">
                      <CheckCircle2 className="h-6 w-6" />
                      <span className="text-sm font-semibold">Briefing Prepared</span>
                    </div>
                    <h3 className="font-display mt-4 text-2xl font-medium text-[#1C2B33]">
                      Thank you, {name}.
                    </h3>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-[#434D5B]">
                      Your inquiry regarding{" "}
                      <span className="font-semibold text-[#1C2B33]">
                        {selectedPractice}
                      </span>{" "}
                      {organization ? `for ${organization} ` : ""}is ready. You can also
                      email our engineering team directly at{" "}
                      <a
                        href={`mailto:connect@gigasystech.com?subject=${encodeURIComponent(
                          `Inquiry: ${selectedPractice}`
                        )}&body=${encodeURIComponent(
                          `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\n\n${scope}`
                        )}`}
                        className="font-semibold text-[#0F62FE] underline"
                      >
                        connect@gigasystech.com
                      </a>{" "}
                      or call <span className="font-medium">+91-6303162096</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setScope("");
                      }}
                      className="mt-6 rounded-full border border-[#0B0F15]/20 bg-white px-5 py-2.5 text-xs font-semibold text-[#1C2B33] hover:border-[#1C2B33]"
                    >
                      Prepare Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-[#434D5B]">
                        Primary Focus Area
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {PRACTICE_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setSelectedPractice(opt)}
                            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                              selectedPractice === opt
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
                          Your Name *
                        </label>
                        <input
                          id="contact-name"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full Name"
                          className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-org"
                          className="block text-sm font-medium text-[#434D5B]"
                        >
                          Company / Plant Name
                        </label>
                        <input
                          id="contact-org"
                          value={organization}
                          onChange={(e) => setOrganization(e.target.value)}
                          placeholder="Organization"
                          className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#434D5B]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-scope"
                        className="block text-sm font-medium text-[#434D5B]"
                      >
                        Sites, Equipment &amp; Operational Goals
                      </label>
                      <textarea
                        id="contact-scope"
                        rows={4}
                        value={scope}
                        onChange={(e) => setScope(e.target.value)}
                        placeholder="Share whether you are evaluating GigaOps Maintenance, MaaS remote telemetry, Frontline mobile execution, or SPEED process safety..."
                        className="mt-2 w-full rounded-xl border border-[#0B0F15]/18 bg-[#F9FAFB] px-4 py-3 text-sm text-[#1C2B33] outline-none transition focus:border-[#0F62FE] focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full bg-[#0F62FE] px-8 py-4 text-[15px] font-medium text-white transition hover:bg-[#1C2B33]"
                    >
                      Prepare Inquiry &amp; Email Routing
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Real US & India Offices */}
            <div className="space-y-6 lg:col-span-5">
              {CONTACT_HUBS.map((hub) => (
                <div
                  key={hub.city}
                  className="group overflow-hidden rounded-2xl border border-[#0B0F15]/12 bg-white"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-12">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#E6E8EC] sm:aspect-auto sm:h-full sm:min-h-[210px] sm:col-span-5">
                      <img
                        src={hub.image}
                        alt={`${hub.city} office`}
                        className="editorial-photo h-full w-full object-cover sm:absolute sm:inset-0"
                      />
                    </div>
                    <div className="p-6 sm:col-span-7">
                      <div className="text-xs font-semibold text-[#0F62FE]">
                        {hub.region}
                      </div>
                      <h3 className="font-display mt-1 text-2xl font-medium text-[#1C2B33]">
                        {hub.city}
                      </h3>
                      <div className="mt-1 text-xs font-medium text-[#525C6B]">
                        {hub.entity}
                      </div>
                      <div className="mt-4 space-y-2.5 text-xs text-[#434D5B]">
                        <div className="flex items-start gap-2">
                          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#525C6B]" />
                          <span>{hub.address}</span>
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
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
