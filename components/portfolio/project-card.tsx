import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"
import type { DesignProject } from "@/lib/projects"
import { workAssets } from "@/lib/work-assets"

type Props = {
  project: DesignProject
  index: number
  featured?: boolean
  className?: string
}

export function ProjectCard({ project, index, featured, className }: Props) {
  const thumb = `/work/thumbs/${project.slug}.webp` as const
  const [w, h] = workAssets[thumb as keyof typeof workAssets]
  // Longer pages pan for longer so the hover preview reads at a similar speed.
  const panSeconds = Math.max(0, (h / w - 0.6) * 1.6)

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn("group block rounded-xl outline-offset-4", className)}
    >
      <div className="overflow-hidden rounded-xl bg-white ring-1 ring-ink/10 transition-shadow duration-500 group-hover:shadow-[0_24px_48px_-24px_rgba(20,20,19,0.35)]">
        <div className="flex items-center gap-3 border-b border-ink/8 bg-paper-deep/60 px-3.5 py-2">
          <div className="flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-ink/15" />
            <span className="size-2 rounded-full bg-ink/15" />
            <span className="size-2 rounded-full bg-ink/15" />
          </div>
          <span className="truncate font-mono text-[11px] text-ink-muted">
            /work/{project.slug}
          </span>
        </div>
        <div
          className={cn(
            "relative overflow-hidden",
            featured ? "aspect-[16/9]" : "aspect-[4/3]"
          )}
        >
          <Image
            src={thumb}
            alt={`${project.title} — ${project.client}, preview of the coded page`}
            fill
            sizes={
              featured
                ? "(min-width: 1024px) 66vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            }
            className="object-cover object-top transition-[object-position] ease-in-out group-hover:object-bottom"
            style={{ transitionDuration: `${panSeconds}s` }}
            preload={index === 0}
          />
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-3">
            <p className="font-mono text-[11px] tracking-wide text-ink-muted uppercase">
              {String(index + 1).padStart(2, "0")} · {project.kind}
            </p>
            <span className="flex" aria-hidden>
              {project.palette.map((c) => (
                <span
                  key={c}
                  className="-ml-0.5 size-2.5 rounded-full ring-1 ring-paper first:ml-0"
                  style={{ backgroundColor: c }}
                />
              ))}
            </span>
          </div>
          <h3 className="mt-1.5 text-lg font-medium tracking-tight text-ink">
            {project.title}
            <span className="font-normal text-ink-muted">
              {" "}
              — {project.client}
            </span>
          </h3>
          {featured && (
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              {project.summary}
            </p>
          )}
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="rounded-full border border-rule px-2.5 py-0.5 text-xs text-ink-soft"
              >
                {h}
              </li>
            ))}
          </ul>
        </div>
        <span className="mt-5 grid size-9 shrink-0 place-items-center rounded-full border border-rule text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  )
}
