"use client"

import { useEffect, useId, useRef, useState } from "react"
import { Menu, X } from "lucide-react"

import { cn } from "@/lib/utils"

type Props = {
  children: React.ReactNode
  /** Classes for the toggle button (colour, size, visibility breakpoint). */
  className?: string
  /** Classes for the dropdown panel (background, padding, text style). */
  panelClassName?: string
  label?: string
}

/**
 * Mobile navigation disclosure shared by the design builds. The panel drops
 * below the nearest positioned ancestor (the header), closes on Escape, on
 * outside click and when any link inside it is followed.
 */
export function MenuToggle({
  children,
  className,
  panelClassName,
  label = "Menu",
}: Props) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("click", onClick)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("click", onClick)
    }
  }, [open])

  return (
    <div ref={ref} className={cn("contents", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={
          open ? `Close ${label.toLowerCase()}` : `Open ${label.toLowerCase()}`
        }
        onClick={() => setOpen((o) => !o)}
        className="grid size-10 place-items-center rounded-md"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
      </button>
      <div
        id={id}
        hidden={!open}
        onClick={(e) =>
          (e.target as HTMLElement).closest("a") && setOpen(false)
        }
        className={cn(
          "absolute inset-x-0 top-full z-50 shadow-lg",
          panelClassName
        )}
      >
        {children}
      </div>
    </div>
  )
}
