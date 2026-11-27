import { smoothPath, toPoints } from "@/lib/smooth-path"
import { cn } from "@/lib/utils"

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]

/* ------------------------------ Visitor insights ----------------------------- */

const visitorSeries = [
  {
    name: "Loyal Customers",
    color: "#A700FF",
    values: [300, 340, 300, 240, 195, 215, 280, 315, 305, 260, 200, 140],
  },
  {
    name: "New Customers",
    color: "#EF4444",
    values: [260, 220, 170, 135, 160, 260, 355, 350, 300, 240, 190, 145],
  },
  {
    name: "Unique Customers",
    color: "#3CD856",
    values: [280, 360, 340, 290, 240, 212, 250, 300, 320, 290, 235, 205],
  },
]

export function VisitorInsights() {
  const max = 400
  const highlight = 6 // July
  return (
    <div>
      <div className="flex gap-3">
        <div className="flex h-44 flex-col justify-between pb-0.5 text-right text-xs text-[#7B91B0] sm:h-48">
          {[400, 300, 200, 100, 0].map((v) => (
            <span key={v} className="leading-none">
              {v}
            </span>
          ))}
        </div>
        <div className="relative h-44 flex-1 sm:h-48">
          {/* grid */}
          <div
            className="absolute inset-0 flex flex-col justify-between"
            aria-hidden
          >
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-px bg-[#F0F0F0]" />
            ))}
          </div>
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible"
          >
            <line
              x1={(highlight / 11) * 100}
              x2={(highlight / 11) * 100}
              y1="0"
              y2="100"
              stroke="#F64E60"
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
            {visitorSeries.map((s) => (
              <path
                key={s.name}
                d={smoothPath(toPoints(s.values, max), 0.6)}
                fill="none"
                stroke={s.color}
                strokeWidth="4"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <span
            className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#EF4444] shadow"
            style={{
              left: `${(highlight / 11) * 100}%`,
              top: `${100 - (visitorSeries[1].values[highlight] / max) * 100}%`,
            }}
            aria-hidden
          />
        </div>
      </div>
      <div className="mt-3 ml-9 flex justify-between text-[11px] text-[#464E5F] sm:text-xs xl:text-[11px] 2xl:text-xs">
        {MONTHS.map((m, i) => (
          <span
            key={m}
            className={cn(
              i % 2 === 1 && "hidden sm:inline xl:hidden 2xl:inline"
            )}
          >
            {m}
          </span>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-[#464E5F]">
        {visitorSeries.map((s) => (
          <li key={s.name} className="flex items-center gap-1.5">
            <span
              className="size-3 rounded-[3px]"
              style={{ backgroundColor: s.color }}
            />
            {s.name}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* -------------------------------- Total revenue ------------------------------- */

const revenue = [
  { day: "Monday", online: 14, offline: 12.5 },
  { day: "Tuesday", online: 17, offline: 12 },
  { day: "Wednesday", online: 6, offline: 22.5 },
  { day: "Thursday", online: 15.5, offline: 6.5 },
  { day: "Friday", online: 12, offline: 11 },
  { day: "Saturday", online: 16.5, offline: 13.5 },
  { day: "Sunday", online: 21, offline: 11.5 },
]

export function TotalRevenue() {
  const max = 25
  return (
    <div>
      <div className="flex gap-3">
        <div className="flex h-44 flex-col justify-between text-right text-xs text-[#7B91B0]">
          {["25k", "20k", "15k", "10k", "5k", "0"].map((v) => (
            <span key={v} className="leading-none">
              {v}
            </span>
          ))}
        </div>
        <div className="relative h-44 flex-1">
          <div
            className="absolute inset-0 flex flex-col justify-between"
            aria-hidden
          >
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span key={i} className="h-px bg-[#F0F0F0]" />
            ))}
          </div>
          <div className="relative flex h-full items-end justify-around">
            {revenue.map((d) => (
              <div
                key={d.day}
                className="flex h-full items-end gap-1"
                title={`${d.day}: $${d.online}k online, $${d.offline}k offline`}
              >
                <span
                  className="w-2 rounded-t-[2px] bg-[#0095FF] sm:w-3"
                  style={{ height: `${(d.online / max) * 100}%` }}
                />
                <span
                  className="w-2 rounded-t-[2px] bg-[#00E096] sm:w-3"
                  style={{ height: `${(d.offline / max) * 100}%` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 ml-9 flex justify-around text-[11px] text-[#7B91B0] sm:text-xs">
        {revenue.map((d) => (
          <span key={d.day}>
            <span className="3xl:hidden">{d.day.slice(0, 3)}</span>
            <span className="hidden 3xl:inline">{d.day}</span>
          </span>
        ))}
      </div>
      <ul className="mt-5 flex justify-center gap-8 text-xs text-[#222B45]">
        <li className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#0095FF]" /> Online Sales
        </li>
        <li className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#00E096]" /> Offline Sales
        </li>
      </ul>
    </div>
  )
}

/* ---------------------------- Customer satisfaction --------------------------- */

const lastMonth = [93, 116, 61, 61, 78, 78, 111]
const thisMonth = [171, 144, 158, 130, 163, 111, 188]

function AreaSeries({
  values,
  color,
  id,
}: {
  values: number[]
  color: string
  id: string
}) {
  const max = 200
  const pts = toPoints(values, max)
  const line = smoothPath(pts, 0.55)
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L100,100 L0,100 Z`} fill={`url(#${id})`} />
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </>
  )
}

export function CustomerSatisfaction() {
  const max = 200
  return (
    <div>
      <div className="relative h-40 border-b border-[#EDF2F6]">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
        >
          <AreaSeries values={thisMonth} color="#07E098" id="sat-this" />
          <AreaSeries values={lastMonth} color="#0095FF" id="sat-last" />
        </svg>
        {[
          { values: thisMonth, color: "#07E098" },
          { values: lastMonth, color: "#0095FF" },
        ].map((s) =>
          s.values.map((v, i) => (
            <span
              key={`${s.color}-${i}`}
              className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
              style={{
                left: `${(i / (s.values.length - 1)) * 100}%`,
                top: `${100 - (v / max) * 100}%`,
                backgroundColor: s.color,
              }}
              aria-hidden
            />
          ))
        )}
      </div>
      <div className="mt-5 flex items-start justify-center gap-6 text-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-[#96A5B8]">
            <LegendLine color="#0095FF" /> Last Month
          </p>
          <p className="mt-1 text-sm font-medium text-[#222B45]">$3,004</p>
        </div>
        <span className="h-10 w-px bg-[#BDC9D3]" aria-hidden />
        <div>
          <p className="flex items-center gap-2 text-sm text-[#96A5B8]">
            <LegendLine color="#07E098" /> This Month
          </p>
          <p className="mt-1 text-sm font-medium text-[#222B45]">$4,504</p>
        </div>
      </div>
    </div>
  )
}

function LegendLine({ color }: { color: string }) {
  return (
    <span className="relative inline-flex h-2 w-5 items-center" aria-hidden>
      <span
        className="h-[3px] w-full rounded"
        style={{ backgroundColor: color }}
      />
      <span
        className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full"
        style={{ backgroundColor: color }}
      />
    </span>
  )
}

/* ------------------------------ Target vs reality ----------------------------- */

const targetReality = [
  { m: "Jan", reality: 77, target: 101 },
  { m: "Feb", reality: 67, target: 92 },
  { m: "Mar", reality: 57, target: 115 },
  { m: "Apr", reality: 77, target: 92 },
  { m: "May", reality: 95, target: 132 },
  { m: "June", reality: 95, target: 132 },
  { m: "July", reality: 95, target: 132 },
]

export function TargetVsReality() {
  const max = 135
  return (
    <div>
      <div className="flex h-36 items-end justify-between gap-1">
        {targetReality.map((d) => (
          <div
            key={d.m}
            className="flex h-full flex-1 items-end justify-center gap-[3px]"
          >
            <span
              className="w-[38%] max-w-4 rounded-[4px] bg-[#4AB58E]"
              style={{ height: `${(d.reality / max) * 100}%` }}
            />
            <span
              className="w-[38%] max-w-4 rounded-[4px] bg-[#FFCF00]"
              style={{ height: `${(d.target / max) * 100}%` }}
            />
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-[10px] text-[#7B91B0]">
        {targetReality.map((d) => (
          <span key={d.m} className="flex-1 text-center">
            {d.m}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------- Volume vs service level -------------------------- */

const volumeService = [
  { volume: 60, services: 78 },
  { volume: 79, services: 88 },
  { volume: 103, services: 35 },
  { volume: 84, services: 40 },
  { volume: 60, services: 35 },
  { volume: 43, services: 61 },
]

export function VolumeVsService() {
  const max = 170
  return (
    <div className="flex h-44 items-end justify-around px-2">
      {volumeService.map((d, i) => (
        <div key={i} className="flex h-full w-3 flex-col justify-end gap-[3px]">
          <span
            className="rounded-t-[2px] bg-[#0095FF]"
            style={{ height: `${(d.volume / max) * 100}%` }}
          />
          <span
            className="rounded-b-[2px] bg-[#00E096]"
            style={{ height: `${(d.services / max) * 100}%` }}
          />
        </div>
      ))}
    </div>
  )
}
