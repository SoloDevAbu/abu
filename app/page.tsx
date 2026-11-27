import Link from "next/link"
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  GitPullRequest,
  Mail,
} from "lucide-react"

import { GithubIcon, LinkedinIcon, XIcon } from "@/components/brand-icons"
import { ProjectCard } from "@/components/portfolio/project-card"
import { Section } from "@/components/portfolio/section"
import { designProjects } from "@/lib/projects"
import {
  education,
  engineeringProjects,
  experience,
  openSource,
  profile,
  skills,
} from "@/lib/resume"
import { cn } from "@/lib/utils"

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

const socials = [
  { href: profile.links.github, label: "GitHub", Icon: GithubIcon },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
  { href: profile.links.x, label: "X", Icon: XIcon },
]

export default function Home() {
  return (
    <div className="min-h-svh bg-paper text-ink selection:bg-ink selection:text-paper">
      <Header />
      <main>
        <Hero />
        <Work />
        <Experience />
        <Projects />
        <OpenSource />
        <Skills />
        <Education />
      </main>
      <Footer />
    </div>
  )
}

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-rule/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[15px] font-medium tracking-tight"
        >
          <span className="grid size-7 place-items-center rounded-md bg-ink font-mono text-[11px] font-semibold text-paper">
            AB
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>
        <nav
          aria-label="Sections"
          className="hidden items-center gap-7 text-sm text-ink-soft md:flex"
        >
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={profile.resume}
          download
          className="inline-flex h-9 items-center gap-2 rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
        >
          Résumé
          <Download className="size-3.5" />
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-12 pb-12 sm:px-8 md:pt-16 md:pb-14">
      <p className="flex items-center gap-2 font-mono text-xs text-ink-muted">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60" />
          <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
        </span>
        Open to front-end roles · {profile.location}
      </p>

      <h1 className="mt-6 text-[clamp(2.75rem,7.4vw,6rem)] leading-[0.95] font-medium tracking-[-0.045em]">
        Abu Bakkar <br className="lg:hidden" />
        Siddique<span className="text-signal">.</span>
      </h1>

      <div className="mt-8 grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
        <p className="max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
          Front-end developer who turns design files into responsive,
          production-grade interfaces. A year of shipping full-stack product at
          Tayog means I care as much about the data behind a screen as the
          spacing on it.
        </p>
        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <a
            href="#work"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper transition-colors hover:bg-ink-soft"
          >
            See the work
            <ArrowDown className="size-4" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/20 px-5 text-sm font-medium transition-colors hover:border-ink"
          >
            Get in touch
          </a>
          <div className="flex items-center gap-1 pl-1">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-paper-deep hover:text-ink"
              >
                <Icon className="size-[18px]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Work() {
  return (
    <section id="work" className="scroll-mt-16 border-t border-rule">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 md:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] tracking-wide text-ink-muted uppercase">
              01 / Selected work
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight md:text-4xl">
              Seven designs, rebuilt in code.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-ink-muted">
            Each card opens a live, hand-coded page — not a screenshot. Every
            build is responsive from 360px phones to wide desktops.{" "}
            <span className="hidden pointer-fine:inline">
              Hover a card to scroll the page.
            </span>
          </p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {designProjects.map((project, i) => {
            const featured = i === 0 || i === designProjects.length - 1
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                index={i}
                featured={featured}
                className={cn(
                  featured && "lg:col-span-2",
                  i === 0 && "md:col-span-2"
                )}
              />
            )
          })}
        </div>

        <p className="mt-14 border-t border-rule pt-5 font-mono text-[11px] leading-relaxed text-ink-muted">
          Visual designs come from community UI files and belong to their
          original designers. The front-end — layout, components, interactions
          and responsive behaviour — is my own.
        </p>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <Section id="experience" index="02 / Experience" title="Where I've worked">
      <ol className="space-y-12">
        {experience.map((job) => (
          <li key={job.company}>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-xl font-medium tracking-tight">
                {job.role}{" "}
                <span className="text-ink-muted">· {job.company}</span>
              </h3>
              <p className="font-mono text-xs text-ink-muted">
                {job.period} · {job.location}
              </p>
            </div>
            <p className="mt-1 text-sm text-ink-muted">{job.companyNote}</p>
            <ul className="mt-6 space-y-4">
              {job.points.map((point) => (
                <li
                  key={point}
                  className="relative pl-6 text-[15px] leading-relaxed text-ink-soft"
                >
                  <span
                    className="absolute top-[0.7em] left-0 h-px w-3 bg-ink-muted"
                    aria-hidden
                  />
                  {point}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-1.5">
              {job.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-full bg-paper-deep px-2.5 py-1 text-xs text-ink-soft"
                >
                  {s}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Projects() {
  return (
    <Section id="projects" index="03 / Engineering" title="Things I've shipped">
      <ul className="divide-y divide-rule border-y border-rule">
        {engineeringProjects.map((p) => (
          <li key={p.name}>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-3 py-7 sm:grid-cols-[1fr_auto] sm:gap-8"
            >
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-lg font-medium tracking-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                    {p.name}
                  </h3>
                  <span className="font-mono text-xs text-ink-muted">
                    {p.period}
                  </span>
                </div>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                  {p.description}
                </p>
                <p className="mt-3 font-mono text-[11px] text-ink-muted">
                  {p.stack.join(" · ")}
                </p>
              </div>
              <span className="flex items-center gap-1 self-start text-sm text-ink-muted transition-colors group-hover:text-ink sm:pt-1">
                {p.linkLabel}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function OpenSource() {
  return (
    <Section id="open-source" index="04 / Open source" title="Contributions">
      <div className="rounded-xl border border-rule bg-white/60 p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-lg font-medium tracking-tight">
            <a
              href={openSource.href}
              target="_blank"
              rel="noreferrer"
              className="hover:underline hover:underline-offset-4"
            >
              {openSource.project}
            </a>
          </h3>
          <p className="text-sm text-ink-muted">{openSource.description}</p>
        </div>
        <ul className="mt-6 space-y-1">
          {openSource.prs.map((pr) => (
            <li key={pr.number}>
              <a
                href={`${openSource.href}/pull/${pr.number}`}
                target="_blank"
                rel="noreferrer"
                className="group -mx-3 flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-paper-deep"
              >
                <GitPullRequest className="mt-0.5 size-4 shrink-0 text-violet-600" />
                <span className="font-mono text-sm text-ink-muted">
                  #{pr.number}
                </span>
                <span className="text-[15px] text-ink-soft group-hover:text-ink">
                  {pr.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" index="05 / Toolkit" title="Skills">
      <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((s) => (
          <div key={s.group}>
            <dt className="font-mono text-[11px] tracking-wide text-ink-muted uppercase">
              {s.group}
            </dt>
            <dd className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
              {s.items.join(", ")}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" index="06 / Education" title="Education">
      {education.map((e) => (
        <div
          key={e.school}
          className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
        >
          <div>
            <h3 className="text-lg font-medium tracking-tight">{e.school}</h3>
            <p className="mt-1 text-[15px] text-ink-soft">{e.degree}</p>
          </div>
          <p className="font-mono text-xs text-ink-muted">
            {e.period} · {e.location}
          </p>
        </div>
      ))}
    </Section>
  )
}

function Footer() {
  return (
    <footer id="contact" className="scroll-mt-16 bg-ink text-paper">
      <div className="mx-auto max-w-[1240px] px-5 pt-16 pb-10 sm:px-8 md:pt-24">
        <p className="font-mono text-[11px] tracking-wide text-paper/50 uppercase">
          07 / Contact
        </p>
        <h2 className="mt-4 max-w-3xl text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] font-medium tracking-[-0.035em]">
          Building something that needs a careful front-end? Let&apos;s talk.
        </h2>
        <a
          href={`mailto:${profile.email}`}
          className="group mt-10 inline-flex items-center gap-3 border-b border-paper/30 pb-1 text-lg transition-colors hover:border-paper sm:text-2xl"
        >
          <Mail className="size-5 text-paper/60" />
          {profile.email}
          <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>

        <div className="mt-16 flex flex-col gap-6 border-t border-paper/15 pt-6 text-sm text-paper/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {socials.map(({ href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-paper"
              >
                {label}
              </a>
            ))}
            <a
              href={profile.resume}
              download
              className="transition-colors hover:text-paper"
            >
              Résumé (PDF)
            </a>
          </div>
          <p>
            © {new Date().getFullYear()} {profile.name}. Built with Next.js and
            Tailwind CSS.
          </p>
        </div>
      </div>
    </footer>
  )
}
