"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { SITE } from "@/lib/data/site";
import { AccessIcon, CrewIcon, TimeIcon, WeightIcon } from "./FactorIcons";

/**
 * Interactive explainer for weight / crew / access / time pricing. It shows
 * how each factor moves a job's size, never a dollar figure: the real number
 * comes from a call. All option text is in the server HTML (range inputs with
 * aria-valuetext), so it stays readable without JavaScript.
 */

type Option = { label: string; example: string };
type FactorKey = "weight" | "crew" | "access" | "time";

const FACTORS: {
  key: FactorKey;
  title: string;
  icon: (p: { size?: number; className?: string }) => ReactNode;
  // Share of the overall job size this factor can drive.
  impact: number;
  color: string;
  options: Option[];
}[] = [
  {
    key: "weight",
    title: "Weight",
    icon: WeightIcon,
    impact: 1.3,
    color: "#f26a21",
    options: [
      { label: "Light", example: "A few bags, boxes, or one small piece of furniture" },
      { label: "Moderate", example: "A couch, a mattress set, or a room's worth of stuff" },
      { label: "Heavy", example: "Appliances, solid wood furniture, or a packed garage" },
      { label: "Very heavy", example: "Dirt, concrete, tile, roofing, or wet yard debris" },
    ],
  },
  {
    key: "crew",
    title: "Crew",
    icon: CrewIcon,
    impact: 1,
    color: "#ffb347",
    options: [
      { label: "1–2 people", example: "Single items and smaller clean-outs" },
      { label: "3 people", example: "Bigger clean-outs and heavy, awkward pieces" },
      { label: "4+ people", example: "Whole homes, hoarder homes, and commercial jobs" },
    ],
  },
  {
    key: "access",
    title: "Accessibility",
    icon: AccessIcon,
    impact: 1,
    color: "#e2483d",
    options: [
      { label: "Easy", example: "Curbside, driveway, or garage with the truck close by" },
      { label: "Inside", example: "Ground floor, carried out through the house" },
      { label: "Stairs", example: "Upstairs with no elevator, or down in a basement" },
      { label: "Tough", example: "Long carry, tight halls, several flights, or no parking nearby" },
    ],
  },
  {
    key: "time",
    title: "Time",
    icon: TimeIcon,
    impact: 1.2,
    color: "#8fd3c1",
    options: [
      { label: "Under an hour", example: "In and out" },
      { label: "1–2 hours", example: "A solid clean-out" },
      { label: "Half a day", example: "A big garage or several rooms" },
      { label: "Full day+", example: "Whole-property or multi-room jobs" },
    ],
  },
];

const MAX_SCORE = FACTORS.reduce((sum, f) => sum + (f.options.length - 1) * f.impact, 0);

const SIZES = [
  { label: "Quick job", note: "One visit, in and out." },
  { label: "Standard job", note: "The kind of clean-out we do every day." },
  { label: "Big job", note: "More hands, more trips, more time." },
  { label: "Major project", note: "We'll plan this one with you step by step." },
];

export function QuoteBuilder() {
  const uid = useId();
  const [values, setValues] = useState<Record<FactorKey, number>>({
    weight: 1,
    crew: 0,
    access: 1,
    time: 1,
  });

  const contributions = FACTORS.map((f) => ({ f, pts: values[f.key] * f.impact }));
  const score = contributions.reduce((s, c) => s + c.pts, 0) / MAX_SCORE; // 0..1
  const size = SIZES[Math.min(SIZES.length - 1, Math.floor(score * SIZES.length))];

  const w = values.weight;
  const crewCount = [2, 3, 4][values.crew];
  const steps = [0, 2, 5, 8][values.access];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
      {/* ── controls ── */}
      <div className="space-y-4">
        {FACTORS.map((f) => {
          const v = values[f.key];
          const opt = f.options[v];
          const id = `${uid}-${f.key}`;
          const Icon = f.icon;
          return (
            <div key={f.key} className="rounded-3xl border border-black/5 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: f.color }}
                >
                  <Icon size={20} />
                </span>
                <label htmlFor={id} className="font-display text-lg font-bold text-brand-black">
                  {f.title}
                </label>
                <span className="ml-auto rounded-full bg-brand-offwhite px-3 py-1 text-sm font-semibold text-brand-ink">
                  {opt.label}
                </span>
              </div>
              <input
                id={id}
                type="range"
                min={0}
                max={f.options.length - 1}
                step={1}
                value={v}
                onChange={(e) => setValues((cur) => ({ ...cur, [f.key]: Number(e.target.value) }))}
                aria-valuetext={`${opt.label}: ${opt.example}`}
                className="mt-5 h-2 w-full cursor-pointer accent-brand-orange"
              />
              <div className="mt-2 flex justify-between text-[11px] font-medium uppercase tracking-wide text-brand-slate">
                {f.options.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    onClick={() => setValues((cur) => ({ ...cur, [f.key]: i }))}
                    className={`rounded px-1 py-1 transition hover:text-brand-ink ${i === v ? "text-brand-orange-dark" : ""}`}
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {o.label}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-brand-slate">{opt.example}</p>
            </div>
          );
        })}
      </div>

      {/* ── visual ── */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="grain relative overflow-hidden rounded-[2rem] bg-brand-night p-6 text-white shadow-2xl shadow-black/30 sm:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-orange/30 blur-3xl" />
          <p className="relative text-xs font-semibold uppercase tracking-[0.2em] text-brand-orange-light">Your job, visualized</p>

          <JobScene weight={w} crewCount={crewCount} steps={steps} time={values.time} />

          {/* job-size meter */}
          <div className="relative mt-6" aria-live="polite">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-white/50">Job size</p>
                <p className="font-display text-3xl font-extrabold tracking-tight">{size.label}</p>
              </div>
              <p className="max-w-[12rem] text-right text-sm text-white/60">{size.note}</p>
            </div>
            <div className="relative mt-4 h-3 rounded-full bg-gradient-to-r from-[#8fd3c1] via-brand-sun to-brand-orange">
              <span
                className="absolute top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-brand-night bg-white shadow-lg transition-[left] duration-500 ease-out"
                style={{ left: `${Math.max(3, Math.min(97, score * 100))}%` }}
              />
            </div>
            <div className="mt-2 grid grid-cols-4 text-[10px] uppercase tracking-wide text-white/40">
              {SIZES.map((s, i) => (
                <span key={s.label} className={i === 0 ? "" : i === SIZES.length - 1 ? "text-right" : "text-center"}>
                  {s.label.split(" ")[0]}
                </span>
              ))}
            </div>
          </div>

          {/* what's driving it */}
          <div className="relative mt-6">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">What&apos;s driving it</p>
            <div className="mt-3 flex h-4 overflow-hidden rounded-full bg-white/10">
              {contributions.map(({ f, pts }) => (
                <span
                  key={f.key}
                  className="h-full transition-[width] duration-500 ease-out"
                  style={{ width: `${(pts / MAX_SCORE) * 100}%`, backgroundColor: f.color }}
                />
              ))}
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm text-white/75">
              {FACTORS.map((f) => (
                <li key={f.key} className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: f.color }} />
                  {f.title}: <span className="font-semibold text-white">{f.options[values[f.key]].label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full bg-brand-orange px-6 font-semibold text-white shadow-lg shadow-brand-orange/30 transition-colors hover:bg-brand-orange-dark"
            >
              Call for your quote
            </a>
            <a
              href={`sms:${SITE.phoneRaw}`}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-white/20 px-6 font-semibold text-white transition hover:bg-white hover:text-brand-ink"
            >
              Text us photos
            </a>
          </div>
          <p className="relative mt-3 text-center text-xs text-white/45">
            This shows how pricing works, not a price. Every quote comes from a quick call.
          </p>
        </div>
      </div>
    </div>
  );
}

/** Truck, crew, stairs, and clock. Each part reacts to one factor. */
function JobScene({ weight, crewCount, steps, time }: { weight: number; crewCount: number; steps: number; time: number }) {
  const loadScale = [0.3, 0.55, 0.8, 1][weight];
  const loadColor = ["#ffc07a", "#f59a3c", "#d8652a", "#8a4a2b"][weight];
  const stepH = 9;
  const doorLift = steps * stepH;
  const clockFrac = (time + 1) / 4;
  const R = 16;
  const C = 2 * Math.PI * R;
  const t: CSSProperties = { transition: "all 500ms cubic-bezier(0.16,1,0.3,1)" };

  return (
    <svg viewBox="0 0 400 220" className="relative mt-4 w-full" role="img" aria-label="Illustration of the job: truck load, crew size, stairs, and time">
      {/* ground */}
      <line x1="0" y1="196" x2="400" y2="196" stroke="rgba(255,255,255,0.15)" strokeWidth="2" />

      {/* truck */}
      <g>
        {/* load (scales up from the bed) */}
        <g style={{ ...t, transform: `scaleY(${loadScale})`, transformOrigin: "95px 150px", transformBox: "view-box" }}>
          <path d="M30 150 Q45 92 70 100 Q88 70 108 92 Q132 78 150 104 Q160 120 162 150 Z" fill={loadColor} style={t} />
        </g>
        {/* bed */}
        <rect x="24" y="148" width="144" height="26" rx="4" fill="#2a2a33" stroke="rgba(255,255,255,0.25)" />
        {/* cab */}
        <path d="M168 174 V128 H200 L222 150 V174 Z" fill="#f26a21" />
        <rect x="176" y="134" width="20" height="14" rx="2" fill="#1b1b22" opacity="0.8" />
        <circle cx="56" cy="180" r="13" fill="#111" stroke="#555" strokeWidth="3" />
        <circle cx="196" cy="180" r="13" fill="#111" stroke="#555" strokeWidth="3" />
        <text x="96" y="166" textAnchor="middle" fontSize="10" fontWeight="700" fill="rgba(255,255,255,0.6)" letterSpacing="1">
          {["LIGHT", "MODERATE", "HEAVY", "VERY HEAVY"][weight]}
        </text>
      </g>

      {/* crew */}
      <g>
        {[0, 1, 2, 3].map((i) => {
          const on = i < crewCount;
          const x = 230 + i * 14;
          return (
            <g key={i} style={{ ...t, opacity: on ? 1 : 0.12, transform: `translateY(${on ? 0 : 6}px)` }}>
              <circle cx={x} cy="160" r="5.5" fill="#ffb347" />
              <rect x={x - 6} y="167" width="12" height="20" rx="5" fill="#ffb347" />
              <rect x={x - 5} y="187" width="4" height="9" rx="2" fill="#ffb347" />
              <rect x={x + 1} y="187" width="4" height="9" rx="2" fill="#ffb347" />
            </g>
          );
        })}
      </g>

      {/* house + stairs */}
      <g>
        {/* staircase climbing right, up to the door; the top step meets the door sill */}
        {Array.from({ length: 8 }).map((_, i) => {
          const width = Math.max(0, steps - i) * 6 + 4;
          return (
            <rect
              key={i}
              x={336 - width}
              y={196 - (i + 1) * stepH}
              width={width}
              height={stepH}
              fill="#e2483d"
              opacity={i < steps ? 0.95 - i * 0.06 : 0}
              style={t}
            />
          );
        })}
        <rect x="334" y="96" width="62" height="100" fill="#26262e" stroke="rgba(255,255,255,0.2)" />
        <path d="M328 98 L365 66 L402 98 Z" fill="#33333d" />
        {/* door rises with the stairs */}
        <g style={{ ...t, transform: `translateY(${-doorLift}px)` }}>
          <rect x="338" y="168" width="16" height="28" rx="2" fill="#e2483d" />
          <circle cx="350" cy="183" r="1.5" fill="#fff" />
        </g>
        <rect x="364" y="110" width="20" height="16" rx="2" fill="#ffc07a" opacity="0.5" />
      </g>

      {/* clock */}
      <g transform="translate(372 30)">
        <circle r={R} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="5" />
        <circle
          r={R}
          fill="none"
          stroke="#8fd3c1"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={C * (1 - clockFrac)}
          transform="rotate(-90)"
          style={t}
        />
        <line x1="0" y1="0" x2="0" y2="-8" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        <line
          x1="0"
          y1="0"
          x2="6"
          y2="0"
          stroke="#fff"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ ...t, transform: `rotate(${clockFrac * 360 - 90}deg)` }}
        />
      </g>
    </svg>
  );
}
