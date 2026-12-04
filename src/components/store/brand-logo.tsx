export function BrandMark({ className = "h-9 w-9" }: { className?: string }) {
  // Healthy Living — green heart with sprouting leaf (brand-inspired mark)
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" role="img">
      <defs>
        <linearGradient id="hl-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#37E5A1" />
          <stop offset="100%" stopColor="#18B77A" />
        </linearGradient>
      </defs>
      <path
        d="M24 42C24 42 6 30.6 6 18.2C6 12.6 10.4 8.4 15.7 8.4C19.1 8.4 22.1 10.3 24 13.1C25.9 10.3 28.9 8.4 32.3 8.4C37.6 8.4 42 12.6 42 18.2C42 30.6 24 42 24 42Z"
        fill="url(#hl-g)"
        opacity="0.92"
      />
      <path
        d="M24 20C24 14 27 10.5 32.5 9.6C33.3 15.4 30.2 19.6 24 20Z"
        fill="#0A3D2A"
        opacity="0.55"
      />
      <path
        d="M24 20C24 14 21 10.5 15.5 9.6C14.7 15.4 17.8 19.6 24 20Z"
        fill="#0A3D2A"
        opacity="0.4"
      />
    </svg>
  );
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3 select-none">
      <BrandMark className={compact ? "h-8 w-8" : "h-9 w-9 drop-shadow-[0_0_18px_rgba(24,183,122,0.45)]"} />
      <span className="flex flex-col leading-none">
        <span className="font-display font-bold tracking-tight text-[1.05rem] text-foreground">
          Healthy<span className="text-primary">Living</span>
        </span>
        {!compact && (
          <span className="text-[0.6rem] tracking-[0.22em] uppercase text-muted-foreground mt-1">
            Your Health Is Your Wealth
          </span>
        )}
      </span>
    </span>
  );
}
