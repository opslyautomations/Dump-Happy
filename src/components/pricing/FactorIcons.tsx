// Icons for the four pricing factors. Server-safe (no client code), shared by
// the static "how pricing works" visual and the interactive quote builder.
type P = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function WeightIcon({ size = 24, className }: P) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M9 7a3 3 0 1 1 6 0" />
      <path d="M6.5 8h11l2 12h-15z" />
      <path d="M10 14h4" />
    </svg>
  );
}

export function CrewIcon({ size = 24, className }: P) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="9" cy="7" r="3" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <circle cx="17" cy="8" r="2.5" />
      <path d="M16 14.2c2.8.4 5 2.8 5 5.8" />
    </svg>
  );
}

export function AccessIcon({ size = 24, className }: P) {
  return (
    <svg {...base(size)} className={className}>
      <path d="M3 20h4v-4h4v-4h4V8h4V4h2" />
      <path d="M3 20h18" />
    </svg>
  );
}

export function TimeIcon({ size = 24, className }: P) {
  return (
    <svg {...base(size)} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
