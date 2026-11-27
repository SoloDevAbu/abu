import { cn } from "@/lib/utils"

type Props = {
  id: string
  index: string
  title: string
  children: React.ReactNode
  className?: string
}

/** Two-column resume section: a sticky label on the left, content on the right. */
export function Section({ id, index, title, children, className }: Props) {
  return (
    <section
      id={id}
      className={cn("scroll-mt-20 border-t border-rule", className)}
    >
      <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-14 sm:px-8 md:grid-cols-[200px_1fr] md:gap-12 md:py-20 lg:grid-cols-[260px_1fr]">
        <div>
          <div className="md:sticky md:top-24">
            <p className="font-mono text-[11px] tracking-wide text-ink-muted uppercase">
              {index}
            </p>
            <h2 className="mt-2 text-2xl font-medium tracking-tight text-ink">
              {title}
            </h2>
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
