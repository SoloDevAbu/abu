"use client"

import { useEffect, useRef, useState } from "react"

import { Img } from "@/components/work/img"
import { cn } from "@/lib/utils"

const slides = [
  {
    lead: "Lessons and insights",
    accent: "from 8 years",
    text: "Where to grow your business as a photographer: site or social media?",
  },
  {
    lead: "Run your community",
    accent: "without the admin",
    text: "Renewals, payments and events handled automatically, so you can focus on members.",
  },
  {
    lead: "One system for",
    accent: "clubs and groups",
    text: "From five members to fifty thousand — Nexcent scales with the way you organise.",
  },
]

export function HeroCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [paused])

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <div className="grid">
        {slides.map((s, i) => (
          <div
            key={s.lead}
            aria-hidden={i !== index}
            className={cn(
              "col-start-1 row-start-1 grid items-center gap-10 transition-all duration-700 md:grid-cols-[1fr_auto]",
              i === index
                ? "visible translate-y-0 opacity-100"
                : "invisible translate-y-3 opacity-0"
            )}
          >
            <div className="text-center md:text-left">
              {i === 0 ? (
                <h1 className="text-[34px] leading-tight font-semibold text-[#4D4D4D] sm:text-5xl lg:text-[64px] lg:leading-[76px]">
                  {s.lead}
                  <br />
                  <span className="text-[#4CAF4F]">{s.accent}</span>
                </h1>
              ) : (
                <p className="text-[34px] leading-tight font-semibold text-[#4D4D4D] sm:text-5xl lg:text-[64px] lg:leading-[76px]">
                  {s.lead}
                  <br />
                  <span className="text-[#4CAF4F]">{s.accent}</span>
                </p>
              )}
              <p className="mt-4 text-sm text-[#717171] sm:text-base">
                {s.text}
              </p>
              <a
                href="#"
                tabIndex={i === index ? 0 : -1}
                className="mt-8 inline-flex h-[52px] items-center rounded bg-[#4CAF4F] px-8 text-base font-medium text-white transition-colors hover:bg-[#43A046]"
              >
                Register
              </a>
            </div>
            <Img
              src="/work/nexcent/hero.webp"
              alt=""
              preload={i === 0}
              className="mx-auto h-auto w-full max-w-[300px] md:max-w-[340px] lg:max-w-[415px]"
            />
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center gap-2 lg:mt-[70px]">
        {slides.map((s, i) => (
          <button
            key={s.lead}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={i === index}
            className={cn(
              "size-2.5 rounded-full transition-colors",
              i === index ? "bg-[#4CAF4F]" : "bg-[#C8E6C9]"
            )}
          />
        ))}
      </div>
    </div>
  )
}

/** Animates from 0 to `value` the first time it scrolls into view. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [shown, setShown] = useState(value)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return
    setShown(0)
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1400)
          const eased = 1 - Math.pow(1 - p, 3)
          setShown(Math.round(value * eased))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <span ref={ref} className="tabular-nums">
      {shown.toLocaleString("en-US")}
    </span>
  )
}
