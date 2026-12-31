interface GigasysLogoProps {
  className?: string;
  size?: number;
}

/**
 * Official Gigasys Technologies emblem.
 */
export function GigasysLogo({ className = "", size = 34 }: GigasysLogoProps) {
  return (
    <img
      src="/brand/gigasys-logo.png"
      alt="Gigasys Technologies"
      width={size}
      height={size}
      className={`shrink-0 select-none object-contain ${className}`}
    />
  );
}
