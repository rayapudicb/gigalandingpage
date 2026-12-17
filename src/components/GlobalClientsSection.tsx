"use client";

interface ClientItem {
  name: string;
  region: "United States" | "Japan" | "China";
  logo: string;
}

const GLOBAL_CLIENTS: ClientItem[] = [
  // United States
  { name: "Honeywell", region: "United States", logo: "/media/clients/honeywell.svg" },
  { name: "Caterpillar", region: "United States", logo: "/media/clients/caterpillar.svg" },
  { name: "Rockwell Automation", region: "United States", logo: "/media/clients/rockwell.svg" },
  { name: "Dow", region: "United States", logo: "/media/clients/dow.svg" },
  // Japan
  { name: "Hitachi", region: "Japan", logo: "/media/clients/hitachi.svg" },
  { name: "Yokogawa", region: "Japan", logo: "/media/clients/yokogawa.svg" },
  { name: "Panasonic", region: "Japan", logo: "/media/clients/panasonic.svg" },
  { name: "Mitsubishi Heavy Industries", region: "Japan", logo: "/media/clients/mitsubishi-heavy.svg" },
  // China
  { name: "BYD", region: "China", logo: "/media/clients/byd.svg" },
  { name: "CATL", region: "China", logo: "/media/clients/catl.svg" },
  { name: "SANY", region: "China", logo: "/media/clients/sany.svg" },
  { name: "Haier", region: "China", logo: "/media/clients/haier.svg" },
];

export function GlobalClientsSection() {
  const regions: ("United States" | "Japan" | "China")[] = [
    "United States",
    "Japan",
    "China",
  ];

  return (
    <section
      aria-label="Global Enterprise Clients Across United States, Japan, and China"
      className="giga-surface-alt border-t border-[#0B0F15]/10"
    >
      <div className="mx-auto w-full max-w-[1920px] px-4 py-16 sm:px-6 md:py-20 lg:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#0B0F15]/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="text-sm font-medium text-[#0F62FE]">
              Global Client Footprint · United States · Japan · China
            </div>
            <h2 className="font-display mt-2 text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.012em] text-[#1C2B33]">
              Built for global industrial and enterprise leaders.
            </h2>
          </div>
          <p className="max-w-lg text-[15px] leading-relaxed text-[#434D5B] lg:text-right">
            Trusted architectures aligned for high-uptime production, energy, and multi-site
            industrial corridors worldwide.
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {regions.map((region) => {
            const list = GLOBAL_CLIENTS.filter((c) => c.region === region);
            return (
              <div key={region}>
                <div className="mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#525C6B]">
                  {region}
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {list.map((client) => (
                    <div
                      key={client.name}
                      className="flex h-24 items-center justify-center rounded-xl bg-white px-7 py-5 shadow-[0_2px_12px_rgba(11,15,21,0.04)] transition-transform duration-300 hover:-translate-y-0.5"
                    >
                      <img
                        src={client.logo}
                        alt={client.name}
                        loading="lazy"
                        className="max-h-9 w-auto max-w-[165px] object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
