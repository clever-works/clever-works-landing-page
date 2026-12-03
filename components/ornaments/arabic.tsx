// Small Arabic design accents shared across sections: the eight-point star (khatam)
// from the Clevers Work mark, a star divider, and Arabic captions set in Amiri.

export function EightPointStar({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <svg className={`eight-star ${className}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="5" y="5" width="14" height="14" rx="1.2" />
      <rect x="5" y="5" width="14" height="14" rx="1.2" transform="rotate(45 12 12)" />
      <circle cx="12" cy="12" r="2.2" />
    </svg>
  );
}

export function StarDivider({ className = "" }: { className?: string }) {
  return <span className={`star-divider ${className}`} aria-hidden="true"><i /><EightPointStar size={13} /><i /></span>;
}

export function ArabicCaption({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`arabic-caption ${className}`} lang="ar" dir="rtl">{children}</span>;
}
