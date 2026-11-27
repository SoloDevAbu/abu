"use client"

import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

import { Img } from "@/components/work/img"
import { cn } from "@/lib/utils"

const items = [
  {
    quote:
      "On the Windows talking painted pasture yet its express parties use. Sure last upon he same as knew next. Of believed or diverted no.",
    name: "Mike taylor",
    place: "Lahore, Pakistan",
  },
  {
    quote:
      "Booked a two-week loop through Portugal in an evening. Every transfer was where it said it would be and the hotels were better than the photos.",
    name: "Chris Thomas",
    place: "CEO of Red Button",
  },
  {
    quote:
      "The itinerary builder saved us hours. When our flight was delayed the team rebooked the first night before we had even landed.",
    name: "Lena Fischer",
    place: "Munich, Germany",
  },
]

const softShadow =
  "shadow-[0_1.85px_3.15px_rgba(0,0,0,0.0035),0_8.15px_6.52px_rgba(0,0,0,0.0056),0_20px_13px_rgba(0,0,0,0.007),0_38.5px_25.48px_rgba(0,0,0,0.0084),0_64.81px_46.85px_rgba(0,0,0,0.0105),0_100px_80px_rgba(0,0,0,0.014)]"

export function Testimonials({ heading }: { heading: React.ReactNode }) {
  const [i, setI] = useState(0)
  const go = (d: number) => setI((v) => (v + d + items.length) % items.length)
  const current = items[i]
  const behind = items[(i + 1) % items.length]

  return (
    <div className="grid gap-14 lg:grid-cols-[1fr_auto_auto] lg:gap-0">
      <div className="text-center lg:text-left">
        {heading}
        <div className="mt-8 flex justify-center gap-6 lg:mt-[94px] lg:justify-start">
          {items.map((it, n) => (
            <button
              key={it.name}
              onClick={() => setI(n)}
              aria-label={`Show testimonial from ${it.name}`}
              aria-current={n === i}
              className={cn(
                "size-2.5 rounded-full transition-colors",
                n === i ? "bg-[#39425D]" : "bg-[#E5E5E5]"
              )}
            />
          ))}
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[540px] pt-9 sm:pl-9 lg:mx-0 lg:mr-[48px] lg:w-[540px]">
        {/* the next card peeks out from behind */}
        <div
          className="absolute top-[150px] right-0 left-[30px] hidden h-[234px] rounded-[10px] border-2 border-[#F3F3F3] px-[35px] pt-[155px] sm:block lg:-right-[48px] lg:left-[84px]"
          aria-hidden
        >
          <p className="text-lg font-semibold text-[#5E6282]">{behind.name}</p>
          <p className="mt-1 text-sm text-[#5E6282]">{behind.place}</p>
        </div>
        <figure
          key={i}
          aria-live="polite"
          className={cn(
            "relative animate-in rounded-[10px] bg-white px-6 pt-12 pb-8 duration-500 fade-in slide-in-from-bottom-2 sm:px-[35px]",
            softShadow
          )}
        >
          <Img
            src="/work/jadoo/avatar-mike.webp"
            alt=""
            className="absolute -top-9 left-6 size-[68px] rounded-full sm:-left-9"
          />
          <blockquote className="text-base leading-8 text-[#5E6282]">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8">
            <p className="text-lg font-semibold text-[#5E6282]">
              {current.name}
            </p>
            <p className="mt-1 text-sm text-[#5E6282]">{current.place}</p>
          </figcaption>
        </figure>
      </div>

      <div className="flex items-center justify-center gap-12 lg:flex-col lg:gap-11 lg:pl-[72px]">
        <button
          onClick={() => go(-1)}
          aria-label="Previous testimonial"
          className="text-[#BCB7C2] transition-colors hover:text-[#39425D]"
        >
          <ChevronUp className="size-6" />
        </button>
        <button
          onClick={() => go(1)}
          aria-label="Next testimonial"
          className="text-[#39425D] transition-colors hover:text-[#DF6951]"
        >
          <ChevronDown className="size-6" />
        </button>
      </div>
    </div>
  )
}
