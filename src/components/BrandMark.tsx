export const HJM_LOGO_SVG_STRING = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" fill="none">
  <rect x="6" y="6" width="108" height="108" rx="18" fill="#0F172A"/>
  <path d="M28 84V36H41V55H59V36H72V84H59V66H41V84H28Z" fill="#FFFFFF"/>
  <path d="M80 84V52L94 36V84H80Z" fill="#D97706"/>
  <rect x="28" y="92" width="66" height="4" rx="2" fill="#D97706"/>
</svg>`;

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-16 h-16' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 120 120"
      fill="none"
      role="img"
      aria-label="HJM Logistics and Investment geometric emblem"
      className={className}
    >
      <rect x="6" y="6" width="108" height="108" rx="18" fill="#0F172A" />
      <path d="M28 84V36H41V55H59V36H72V84H59V66H41V84H28Z" fill="#FFFFFF" />
      <path d="M80 84V52L94 36V84H80Z" fill="#D97706" />
      <rect x="28" y="92" width="66" height="4" rx="2" fill="#D97706" />
    </svg>
  );
}
