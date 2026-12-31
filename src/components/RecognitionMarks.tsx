import { useId } from "react";

interface LogoMarkProps {
  className?: string;
  size?: number;
}

/**
 * Brand-safe custom emblem for Startup India registration.
 * Avoids reproducing protected DPIIT hashtag/step artwork or the State Emblem of India.
 * Replace this SVG with an approved asset in /public/brand/ once official DPIIT logo clearance is obtained.
 */
export function StartupIndiaEmblem({ className = "", size = 44 }: LogoMarkProps) {
  const clipId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="1" y="1" width="46" height="46" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="1" y="1" width="46" height="46" rx="11" fill="#FFFFFF" />
        {/* Stylized ascending spark / trajectory */}
        <path
          d="M14 31L22.5 22.5L27 27L34.5 16.5"
          stroke="#1C2B33"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27.5 16.5H34.5V23.5"
          stroke="#F47D20"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="14" cy="31" r="2.75" fill="#138808" />
        <circle cx="22.5" cy="22.5" r="2.25" fill="#0F62FE" />
        {/* Subtle India tricolor base ribbon */}
        <rect x="0" y="42.5" width="16" height="5.5" fill="#FF9933" />
        <rect x="16" y="42.5" width="16" height="5.5" fill="#E2E8F0" />
        <rect x="32" y="42.5" width="16" height="5.5" fill="#138808" />
      </g>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="11"
        stroke="#0B0F15"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Brand-safe custom emblem for MSME registration.
 * Deliberately excludes the State Emblem of India (Lion Capital of Ashoka) in line with
 * the State Emblem of India (Prohibition of Improper Use) Act, 2005.
 */
export function MsmeEmblem({ className = "", size = 44 }: LogoMarkProps) {
  const clipId = useId();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="1" y="1" width="46" height="46" rx="11" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect x="1" y="1" width="46" height="46" rx="11" fill="#FFFFFF" />
        {/* Geometric enterprise hexagon + ascending M/S/M pillars */}
        <path
          d="M24 9.5L35 15.8V28.2L24 34.5L13 28.2V15.8L24 9.5Z"
          stroke="#1C2B33"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <rect x="18.2" y="22.5" width="2.8" height="6.2" rx="1" fill="#F47D20" />
        <rect x="22.6" y="18.5" width="2.8" height="10.2" rx="1" fill="#0F62FE" />
        <rect x="27" y="15.2" width="2.8" height="13.5" rx="1" fill="#138808" />
        {/* Subtle India tricolor base ribbon */}
        <rect x="0" y="42.5" width="16" height="5.5" fill="#FF9933" />
        <rect x="16" y="42.5" width="16" height="5.5" fill="#E2E8F0" />
        <rect x="32" y="42.5" width="16" height="5.5" fill="#138808" />
      </g>
      <rect
        x="1"
        y="1"
        width="46"
        height="46"
        rx="11"
        stroke="#0B0F15"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
    </svg>
  );
}

interface RecognitionBadgeLockupProps {
  kind: "startupIndia" | "msme";
  title: string;
  subtitle: string;
  regNumber?: string;
  surface?: "theme" | "light";
  compact?: boolean;
}

export function RecognitionBadgeLockup({
  kind,
  title,
  subtitle,
  regNumber,
  surface = "theme",
  compact = false,
}: RecognitionBadgeLockupProps) {
  const iconSize = compact ? 34 : 44;
  const isLight = surface === "light";

  return (
    <div
      className={`relative flex items-center overflow-hidden rounded-xl border ${
        compact ? "gap-2.5 px-3 py-2" : "gap-3.5 px-5 py-3.5"
      } ${
        isLight
          ? "border-[#0B0F15]/12 bg-[#F8F9FB] text-[#1C2B33]"
          : "giga-border bg-[var(--bg-canvas)] giga-ink"
      }`}
    >
      {kind === "startupIndia" ? (
        <StartupIndiaEmblem size={iconSize} />
      ) : (
        <MsmeEmblem size={iconSize} />
      )}
      <div className="min-w-0 leading-tight">
        <div
          className={`font-display font-semibold tracking-tight ${
            compact ? "text-[13px]" : "text-[16px]"
          } ${isLight ? "text-[#1C2B33]" : "giga-ink"}`}
        >
          {title}
        </div>
        <div
          className={`mt-0.5 ${
            compact ? "text-[11px]" : "text-xs"
          } ${isLight ? "text-[#5A6472]" : "giga-ink-muted"}`}
        >
          {subtitle}
        </div>
        {regNumber && (
          <div
            className={`mt-1 font-medium tabular-nums tracking-[0.01em] ${
              compact ? "text-[10.5px]" : "text-[11.5px]"
            } ${isLight ? "text-[#1C2B33]" : "giga-ink-secondary"}`}
          >
            {regNumber}
          </div>
        )}
      </div>
    </div>
  );
}
