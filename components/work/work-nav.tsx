import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"

import { designProjects, getProject } from "@/lib/projects"
import { cn } from "@/lib/utils"

/**
 * Small floating control shown on every design build so a reviewer can get
 * back to the portfolio (or step to the next build) without hunting for it.
 * `align="right"` keeps it clear of a left sidebar.
 */
export function WorkNav({
  slug,
  align = "left",
}: {
  slug: string
  align?: "left" | "right"
}) {
  const { project, index, next } = getProject(slug)
  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <nav
      aria-label="Portfolio navigation"
      className={cn(
        "fixed bottom-4 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#141413]/92 p-1 font-sans text-[13px] text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/10 backdrop-blur-md sm:translate-x-0",
        align === "left" ? "sm:left-5" : "sm:right-5 sm:left-auto"
      )}
    >
      <Link
        href="/#work"
        className="flex items-center gap-1.5 rounded-full py-2 pr-3 pl-2.5 transition-colors hover:bg-white/10"
      >
        <ArrowLeft className="size-3.5" />
        Portfolio
      </Link>
      <span className="hidden px-2 text-white/55 tabular-nums sm:inline">
        {pad(index + 1)}/{pad(designProjects.length)} ·{" "}
        <span className="text-white">{project.title}</span>
      </span>
      <Link
        href={`/work/${next.slug}`}
        className="flex items-center gap-1.5 rounded-full bg-white/10 py-2 pr-2.5 pl-3 transition-colors hover:bg-white/20"
      >
        <span className="text-white/60">Next</span> {next.title}
        <ArrowRight className="size-3.5" />
      </Link>
    </nav>
  )
}
