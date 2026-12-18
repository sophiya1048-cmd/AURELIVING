export const MonogramA = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M32 6L10 56H19L24.5 42H39.5L45 56H54L32 6ZM27.2 35L32 22.5L36.8 35H27.2Z" fill="currentColor" />
    <line x1="8" y1="58" x2="56" y2="58" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

export const BrandLogo = () => (
  <div className="flex items-center gap-2.5 text-espresso select-none">
    <MonogramA className="w-7 h-7 text-walnut" />
    <span className="font-serif text-2xl tracking-[0.22em] font-semibold">AURELIVING</span>
  </div>
);
