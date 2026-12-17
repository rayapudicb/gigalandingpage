interface GigasysLogoProps {
  className?: string;
  size?: number;
}

/**
 * Official Gigasys Technologies emblem from the production brand system.
 */
export function GigasysLogo({ className = "", size = 28 }: GigasysLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="16"
        y="16"
        width="168"
        height="168"
        rx="40"
        stroke="#0F62FE"
        strokeWidth="16"
      />
      <rect
        x="58"
        y="58"
        width="84"
        height="84"
        rx="22"
        stroke="#0F62FE"
        strokeWidth="14"
      />
    </svg>
  );
}
