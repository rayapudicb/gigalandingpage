const TELEMETRY_ITEMS = [
  "Monitoring-as-a-Service (MaaS) · Continuous Equipment Visibility & SLA Dispatch",
  "GigaOps Operations Platform · Maintenance, Workforce, Inventory & MRP",
  "Frontline Mobile App · Resilient Online & Offline Field Execution",
  "SPEED Process Safety · Early Route Hazard Screening for Life Sciences",
  "Giga AI · Grounded Sub-500ms Operational Voice & Triage Assistance",
  "Enterprise Integration · Synchronized Multi-Site Governance · 99.99% SLA",
];

export function EnterpriseTicker() {
  const sequence = [...TELEMETRY_ITEMS, ...TELEMETRY_ITEMS];

  return (
    <div className="giga-surface-ticker overflow-hidden border-y py-4">
      <div className="animate-giga-ticker flex items-center gap-12">
        {sequence.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex shrink-0 items-center gap-3.5">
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
