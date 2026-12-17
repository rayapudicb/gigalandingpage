"use client";

import { useLanguage } from "@/components/LanguageProvider";

export function EnterpriseTicker() {
  const { t } = useLanguage();
  const sequence = [...t.ticker, ...t.ticker];

  return (
    <div className="giga-surface-ticker overflow-hidden border-y py-4">
      <div className="animate-giga-ticker flex items-center gap-12">
        {sequence.map((item, idx) => (
          <div key={idx} className="flex shrink-0 items-center gap-3.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0F62FE]" />
            <span className="text-[13.5px] font-medium tracking-[0.01em] giga-ink-secondary">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
