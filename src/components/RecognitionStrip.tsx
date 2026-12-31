"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { RecognitionBadgeLockup } from "@/components/RecognitionMarks";
import { INDIA_REGISTRATION } from "@/data/aboutData";

export function RecognitionStrip() {
  const { t } = useLanguage();

  return (
    <section
      aria-label={t.recognition.eyebrow}
      className="giga-surface-ticker border-t giga-border"
    >
      <div className="giga-container py-10 md:py-12">
        <div className="flex flex-col items-start justify-between gap-7 lg:flex-row lg:items-center">
          <div>
            <div className="type-eyebrow giga-accent">
              {t.recognition.eyebrow}
            </div>
            <div className="font-display mt-1.5 text-lg font-medium giga-ink">
              {t.recognition.entityLabel}
            </div>
            <div className="type-meta mt-1 tabular-nums giga-ink-muted">
              {t.footer.inCin}
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-3.5 sm:w-auto sm:grid-cols-2">
            <RecognitionBadgeLockup
              kind="startupIndia"
              title={t.recognition.startupIndiaTitle}
              subtitle={t.recognition.startupIndiaSubtitle}
              regNumber={INDIA_REGISTRATION.dipp}
            />
            <RecognitionBadgeLockup
              kind="msme"
              title={t.recognition.msmeTitle}
              subtitle={t.recognition.msmeSubtitle}
              regNumber={INDIA_REGISTRATION.udyam}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
