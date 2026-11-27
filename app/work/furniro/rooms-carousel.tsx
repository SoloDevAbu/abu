"use client"

import { useState } from "react"
import { ArrowRight, ChevronRight } from "lucide-react"

import { Img } from "@/components/work/img"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

const rooms: { src: WorkAsset; type: string; name: string }[] = [
  { src: "/work/furniro/room-1.webp", type: "Bed Room", name: "Inner Peace" },
  {
    src: "/work/furniro/room-2.webp",
    type: "Dining Room",
    name: "Morning Light",
  },
  { src: "/work/furniro/g5.webp", type: "Dining Room", name: "Quiet Supper" },
  { src: "/work/furniro/g7.webp", type: "Kitchen", name: "Warm Brick" },
]

/**
 * The active slide sits first and largest; the rest queue to its right and
 * bleed off the edge. Captions are sized in container units so they scale
 * with the slide.
 */
export function RoomsCarousel() {
  const [active, setActive] = useState(0)
  const ordered = rooms.map((_, i) => (active + i) % rooms.length)
  const go = (i: number) => setActive((i + rooms.length) % rooms.length)

  return (
    <div
      className="relative min-w-0"
      aria-roledescription="carousel"
      aria-label="Room inspiration"
    >
      <div
        className="flex items-start gap-4 overflow-hidden sm:gap-6"
        aria-live="polite"
      >
        {ordered.map((index, i) => {
          const room = rooms[index]
          return (
            <figure
              key={room.src}
              aria-hidden={i !== 0}
              className={cn(
                "@container relative shrink-0 overflow-hidden",
                i === 0 ? "w-[80%] sm:w-[404px]" : "w-[64%] sm:w-[372px]",
                i === 0 && "animate-in duration-500 fade-in"
              )}
            >
              <Img
                src={room.src}
                alt={`${room.type}: ${room.name}`}
                className="aspect-[404/582] w-full object-cover"
              />
              <figcaption
                className={cn(
                  "absolute bottom-[5.7cqw] left-[5.9cqw] transition-opacity duration-300",
                  i !== 0 && "opacity-90"
                )}
              >
                <span className="flex h-[32.2cqw] w-[53.7cqw] flex-col justify-center bg-white/95 pl-[7.9cqw] backdrop-blur-sm">
                  <span className="flex items-center gap-[2cqw] text-[3.96cqw] font-medium text-[#616161]">
                    {String(index + 1).padStart(2, "0")}
                    <span className="h-px w-[6.7cqw] bg-[#616161]" />
                    {room.type}
                  </span>
                  <span className="mt-[1.5cqw] block text-[6.9cqw] leading-tight font-semibold whitespace-nowrap text-[#3A3A3A]">
                    {room.name}
                  </span>
                </span>
                <span className="absolute bottom-0 left-full grid size-[11.9cqw] place-items-center bg-[#B88E2F] text-white">
                  <ArrowRight className="size-[5.5cqw]" />
                </span>
              </figcaption>
            </figure>
          )
        })}
      </div>

      <button
        onClick={() => go(active + 1)}
        aria-label="Next room"
        className="absolute top-[34%] right-4 grid size-12 place-items-center rounded-full bg-white text-[#B88E2F] shadow-[0_4px_14px_rgba(0,0,0,0.15)] transition-transform hover:scale-105"
      >
        <ChevronRight className="size-6" />
      </button>

      <div className="mt-6 flex h-7 items-center gap-5 sm:absolute sm:top-[556px] sm:left-[428px] sm:mt-0">
        {rooms.map((room, i) => (
          <button
            key={room.src}
            onClick={() => go(i)}
            aria-label={`Show ${room.name}`}
            aria-current={i === active}
            className={cn(
              "grid place-items-center rounded-full transition-all",
              i === active ? "size-7 ring-1 ring-[#B88E2F]" : "size-3"
            )}
          >
            <span
              className={cn(
                "size-3 rounded-full",
                i === active ? "bg-[#B88E2F]" : "bg-[#D8D8D8]"
              )}
            />
          </button>
        ))}
      </div>
    </div>
  )
}
