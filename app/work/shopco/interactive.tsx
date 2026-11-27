"use client"

import { useRef, useState } from "react"
import { ArrowLeft, ArrowRight, X } from "lucide-react"

export function PromoBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className="relative bg-black px-10 py-2.5 text-center text-xs text-white sm:text-sm">
      Sign up and get 20% off to your first order.{" "}
      <a href="#" className="font-medium underline underline-offset-2">
        Sign Up Now
      </a>
      <button
        onClick={() => setOpen(false)}
        aria-label="Dismiss promotion"
        className="absolute top-1/2 right-4 hidden -translate-y-1/2 sm:right-[100px] sm:block"
      >
        <X className="size-5" />
      </button>
    </div>
  )
}

/** Horizontal rail whose arrow buttons live in the section heading. */
export function ReviewRail({
  title,
  children,
}: {
  title: React.ReactNode
  children: React.ReactNode
}) {
  const ref = useRef<HTMLUListElement>(null)
  const scroll = (dir: number) => {
    const el = ref.current
    if (!el) return
    const card = el.querySelector("li")
    el.scrollBy({
      left: dir * ((card?.clientWidth ?? 400) + 20),
      behavior: "smooth",
    })
  }
  return (
    <>
      <div className="mx-auto flex max-w-[1240px] items-end justify-between gap-6 px-4">
        {title}
        <div className="flex gap-4">
          <button onClick={() => scroll(-1)} aria-label="Previous review">
            <ArrowLeft className="size-6" />
          </button>
          <button onClick={() => scroll(1)} aria-label="Next review">
            <ArrowRight className="size-6" />
          </button>
        </div>
      </div>
      <ul
        ref={ref}
        className="mt-6 no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-4 sm:mt-10 sm:scroll-px-[max(16px,calc((100vw-1240px)/2))] sm:px-[max(16px,calc((100vw-1240px)/2))]"
      >
        {children}
      </ul>
    </>
  )
}
