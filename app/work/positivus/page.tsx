import type { Metadata } from "next"
import { ArrowUpRight } from "lucide-react"

import {
  FacebookIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/brand-icons"
import { Img } from "@/components/work/img"
import { MenuToggle } from "@/components/work/menu-toggle"
import { WorkNav } from "@/components/work/work-nav"
import { spaceGrotesk } from "@/lib/fonts/space-grotesk"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

import { ContactForm, ProcessAccordion, TestimonialSlider } from "./interactive"

export const metadata: Metadata = {
  title: "Positivus — Digital marketing agency",
}

const nav = ["About us", "Services", "Use Cases", "Pricing", "Blog"]

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden>
      <path
        d="M0 0Q18 8 36 0Q28 18 36 36Q18 28 0 36Q8 18 0 0Z"
        fill="currentColor"
      />
    </svg>
  )
}

function Logo({ invert }: { invert?: boolean }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 text-[28px] font-medium sm:text-4xl",
        invert ? "text-white" : "text-black"
      )}
    >
      <Mark className="size-7 sm:size-9" />
      Positivus
    </span>
  )
}

function Heading({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col items-center gap-7 text-center md:flex-row md:items-center md:gap-10 md:text-left">
      <h2 className="shrink-0 rounded-[7px] bg-[#B9FF66] px-[7px] text-4xl font-medium md:text-[40px]">
        {title}
      </h2>
      <p className="max-w-[580px] text-base md:text-lg">{children}</p>
    </div>
  )
}

const services: {
  title: string[]
  tone: "gray" | "green" | "dark"
  src: WorkAsset
}[] = [
  {
    title: ["Search engine", "optimization"],
    tone: "gray",
    src: "/work/positivus/svc-seo.webp",
  },
  {
    title: ["Pay-per-click", "advertising"],
    tone: "green",
    src: "/work/positivus/svc-ppc.webp",
  },
  {
    title: ["Social Media", "Marketing"],
    tone: "dark",
    src: "/work/positivus/svc-social.webp",
  },
  {
    title: ["Email", "Marketing"],
    tone: "gray",
    src: "/work/positivus/svc-email.webp",
  },
  {
    title: ["Content", "Creation"],
    tone: "green",
    src: "/work/positivus/svc-content.webp",
  },
  {
    title: ["Analytics and", "Tracking"],
    tone: "dark",
    src: "/work/positivus/svc-analytics.webp",
  },
]

function ServiceCard({
  title,
  tone,
  src,
  index,
}: (typeof services)[number] & { index: number }) {
  const bg = {
    gray: "bg-[#F3F3F3]",
    green: "bg-[#B9FF66]",
    dark: "bg-[#191A23]",
  }[tone]
  // Title highlight alternates the way it does in the file
  const titleBg =
    tone === "green" || (tone === "dark" && index === 2)
      ? "bg-white"
      : "bg-[#B9FF66]"
  return (
    <article
      className={cn(
        "flex min-h-[310px] items-stretch justify-between gap-4 rounded-[45px] border border-[#191A23] p-8 shadow-[0_5px_0_#191A23] sm:p-[50px]",
        bg
      )}
    >
      <div className="flex flex-col justify-between gap-8">
        <h3 className="text-[26px] leading-[1.25] font-medium sm:text-3xl">
          {title.map((line) => (
            <span key={line} className="block w-fit">
              <span className={cn("rounded-[7px] px-[7px]", titleBg)}>
                {line}
              </span>
            </span>
          ))}
        </h3>
        <a
          href="#"
          className={cn(
            "group flex items-center gap-4 text-xl",
            tone === "dark" ? "text-white" : "text-black"
          )}
        >
          <span
            className={cn(
              "grid size-[41px] place-items-center rounded-full transition-transform group-hover:rotate-45",
              tone === "dark"
                ? "bg-white text-black"
                : "bg-[#191A23] text-[#B9FF66]"
            )}
          >
            <ArrowUpRight className="size-6" strokeWidth={2.4} />
          </span>
          <span className="hidden sm:inline">Learn more</span>
          <span className="sr-only sm:hidden">
            Learn more about {title.join(" ")}
          </span>
        </a>
      </div>
      <Img
        src={src}
        alt=""
        className="h-auto w-[44%] max-w-[210px] self-center object-contain"
      />
    </article>
  )
}

const cases = [
  "For a local restaurant, we implemented a targeted PPC campaign that resulted in a 50% increase in website traffic and a 25% increase in sales.",
  "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
]

const team: { name: string; role: string; bio: string; src: WorkAsset }[] = [
  {
    name: "John Smith",
    role: "CEO and Founder",
    bio: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
    src: "/work/positivus/team-1.webp",
  },
  {
    name: "Jane Doe",
    role: "Director of Operations",
    bio: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
    src: "/work/positivus/team-2.webp",
  },
  {
    name: "Michael Brown",
    role: "Senior SEO Specialist",
    bio: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
    src: "/work/positivus/team-3.webp",
  },
  {
    name: "Emily Johnson",
    role: "PPC Manager",
    bio: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
    src: "/work/positivus/team-4.webp",
  },
  {
    name: "Brian Williams",
    role: "Social Media Specialist",
    bio: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
    src: "/work/positivus/team-5.webp",
  },
  {
    name: "Sarah Kim",
    role: "Content Creator",
    bio: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
    src: "/work/positivus/team-6.webp",
  },
]

const logos: { src: WorkAsset; alt: string }[] = [
  { src: "/work/positivus/logo-amazon.webp", alt: "Amazon" },
  { src: "/work/positivus/logo-dribbble.webp", alt: "Dribbble" },
  { src: "/work/positivus/logo-hubspot.webp", alt: "HubSpot" },
  { src: "/work/positivus/logo-notion.webp", alt: "Notion" },
  { src: "/work/positivus/logo-netflix.webp", alt: "Netflix" },
  { src: "/work/positivus/logo-zoom.webp", alt: "Zoom" },
]

export default function PositivusPage() {
  return (
    <div
      className={cn(
        spaceGrotesk.variable,
        "min-h-svh overflow-x-clip bg-white pb-20 font-space text-black"
      )}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-[100px]">
        {/* Header */}
        <header className="relative flex items-center justify-between py-8 lg:pt-[60px] lg:pb-0">
          <Logo />
          <nav className="hidden items-center gap-10 text-xl xl:flex">
            {nav.map((n) => (
              <a
                key={n}
                href="#"
                className="hover:underline hover:decoration-[#B9FF66] hover:decoration-4 hover:underline-offset-4"
              >
                {n}
              </a>
            ))}
            <a
              href="#contact"
              className="rounded-[14px] border border-[#191A23] px-[35px] py-5 transition-colors hover:bg-[#191A23] hover:text-white"
            >
              Request a quote
            </a>
          </nav>
          <MenuToggle
            className="xl:hidden"
            panelClassName="rounded-[24px] border border-[#191A23] bg-white p-6 shadow-[0_5px_0_#191A23]"
          >
            <nav className="flex flex-col gap-4 text-xl">
              {nav.map((n) => (
                <a key={n} href="#">
                  {n}
                </a>
              ))}
              <a
                href="#contact"
                className="mt-2 rounded-[14px] bg-[#191A23] px-6 py-4 text-center text-white"
              >
                Request a quote
              </a>
            </nav>
          </MenuToggle>
        </header>

        {/* Hero */}
        <section className="mt-6 grid items-center gap-8 lg:mt-[70px] lg:grid-cols-[531px_1fr] lg:gap-10">
          <div className="text-center lg:text-left">
            <h1 className="text-[43px] leading-[1.15] font-medium sm:text-6xl sm:leading-[1.28]">
              Navigating the digital landscape for success
            </h1>
            <Img
              src="/work/positivus/hero.webp"
              alt=""
              preload
              className="mx-auto mt-8 h-auto w-full max-w-[420px] lg:hidden"
            />
            <p className="mt-8 text-base leading-7 lg:mt-[35px] lg:max-w-[498px] lg:text-xl">
              Our digital marketing agency helps businesses grow and succeed
              online through a range of services including SEO, PPC, social
              media marketing, and content creation.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex h-[68px] w-full items-center justify-center rounded-[14px] bg-[#191A23] px-[35px] text-xl text-white transition-colors hover:bg-black sm:w-auto lg:mt-[35px]"
            >
              Book a consultation
            </a>
          </div>
          <Img
            src="/work/positivus/hero.webp"
            alt="Megaphone illustration surrounded by social icons"
            className="hidden h-auto w-full max-w-[600px] justify-self-end lg:block"
          />
        </section>

        {/* Logos */}
        <div className="mt-14 overflow-hidden lg:mt-[70px]">
          <ul className="flex w-max animate-marquee items-center gap-12 grayscale lg:w-full lg:animate-none lg:justify-between lg:gap-0 lg:[&>li:nth-child(n+7)]:hidden">
            {[...logos, ...logos].map((l, i) => (
              <li key={i} aria-hidden={i >= logos.length}>
                <Img src={l.src} alt={l.alt} className="h-9 w-auto lg:h-12" />
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <section className="mt-16 lg:mt-[70px]" id="services">
          <Heading title="Services">
            At our digital marketing agency, we offer a range of services to
            help businesses grow and succeed online. These services include:
          </Heading>
          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:mt-20 lg:gap-10">
            {services.map((s, i) => (
              <ServiceCard key={s.title.join()} {...s} index={i} />
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="relative mt-16 rounded-[45px] bg-[#F3F3F3] px-8 py-10 sm:px-[60px] sm:py-[60px] lg:mt-[100px]">
          <div className="max-w-[500px]">
            <h2 className="text-[26px] font-medium sm:text-3xl">
              Let&apos;s make things happen
            </h2>
            <p className="mt-6 text-base sm:text-lg">
              Contact us today to learn more about how our digital marketing
              services can help your business grow and succeed online.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex h-[68px] w-full items-center justify-center rounded-[14px] bg-[#191A23] px-[35px] text-xl text-white hover:bg-black sm:w-auto"
            >
              Get your free proposal
            </a>
          </div>
          <Img
            src="/work/positivus/cta.webp"
            alt=""
            className="absolute -top-[27px] right-[135px] hidden h-[402px] w-auto lg:block"
          />
        </section>

        {/* Case studies */}
        <section className="mt-16 lg:mt-[140px]">
          <Heading title="Case Studies">
            Explore Real-Life Examples of Our Proven Digital Marketing Success
            through Our Case Studies
          </Heading>
          <div className="-mx-5 mt-10 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:mt-20">
            <ul className="flex w-max gap-5 sm:w-full sm:gap-0 sm:rounded-[45px] sm:bg-[#191A23] sm:px-[60px] sm:py-[70px]">
              {cases.map((c, i) => (
                <li
                  key={i}
                  className={cn(
                    "w-[286px] shrink-0 rounded-[45px] bg-[#191A23] px-[50px] py-[42px] text-white sm:w-auto sm:flex-1 sm:rounded-none sm:bg-transparent sm:px-[64px] sm:py-0 sm:first:pl-0 sm:last:pr-0",
                    i > 0 && "sm:border-l sm:border-white"
                  )}
                >
                  <p className="text-base sm:text-lg">{c}</p>
                  <a
                    href="#"
                    className="mt-5 inline-flex items-center gap-4 text-xl text-[#B9FF66] hover:underline"
                  >
                    Learn more <ArrowUpRight className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Working process */}
        <section className="mt-16 lg:mt-[100px]">
          <Heading title="Our Working Process">
            Step-by-Step Guide to Achieving Your Business Goals
          </Heading>
          <div className="mt-10 lg:mt-20">
            <ProcessAccordion />
          </div>
        </section>

        {/* Team */}
        <section className="mt-16 lg:mt-[140px]">
          <Heading title="Team">
            Meet the skilled and experienced team behind our successful digital
            marketing strategies
          </Heading>
          <ul className="mt-10 grid gap-7 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-10">
            {team.map((m) => (
              <li
                key={m.name}
                className="rounded-[45px] border border-[#191A23] bg-white px-[35px] py-10 shadow-[0_5px_0_#191A23]"
              >
                <div className="flex items-end gap-5">
                  <Img
                    src={m.src}
                    alt={m.name}
                    className="size-[102px] shrink-0"
                  />
                  <div className="flex-1 pb-1">
                    <h3 className="text-xl font-medium">{m.name}</h3>
                    <p className="text-lg">{m.role}</p>
                  </div>
                  <a
                    href="#"
                    aria-label={`${m.name} on LinkedIn`}
                    className="mb-auto grid size-[34px] shrink-0 place-items-center rounded-full bg-black text-[#B9FF66]"
                  >
                    <LinkedinIcon className="size-4" />
                  </a>
                </div>
                <p className="mt-7 border-t border-black pt-7 text-lg">
                  {m.bio}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex justify-end">
            <a
              href="#"
              className="inline-flex h-[68px] w-full items-center justify-center rounded-[14px] bg-[#191A23] px-[76px] text-xl text-white hover:bg-black sm:w-auto"
            >
              See all team
            </a>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mt-16 lg:mt-[100px]">
          <Heading title="Testimonials">
            Hear from Our Satisfied Clients: Read Our Testimonials to Learn More
            about Our Digital Marketing Services
          </Heading>
          <div className="-mx-5 mt-10 sm:mx-0 lg:mt-20">
            <TestimonialSlider />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-16 scroll-mt-8 lg:mt-[140px]">
          <Heading title="Contact Us">
            Connect with Us: Let&apos;s Discuss Your Digital Marketing Needs
          </Heading>
          <div className="relative mt-10 overflow-hidden rounded-[45px] bg-[#F3F3F3] px-6 py-10 sm:px-[100px] sm:py-[60px] lg:mt-20">
            <ContactForm />
            <Img
              src="/work/positivus/contact.webp"
              alt=""
              className="absolute top-[60px] right-0 hidden h-[654px] w-auto xl:block"
            />
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="mx-auto mt-16 max-w-[1240px] rounded-t-[45px] bg-[#191A23] px-6 pt-14 pb-12 text-white sm:px-[60px] sm:pt-[55px] lg:mt-[140px]">
        <div className="flex flex-col items-center gap-10 lg:flex-row lg:justify-between">
          <Logo invert />
          <nav className="flex flex-col items-center gap-4 text-lg underline underline-offset-4 lg:flex-row lg:gap-10">
            {nav.map((n) => (
              <a key={n} href="#" className="hover:text-[#B9FF66]">
                {n}
              </a>
            ))}
          </nav>
          <div className="hidden gap-5 lg:flex">
            {[LinkedinIcon, FacebookIcon, TwitterIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid size-[30px] place-items-center rounded-full bg-white text-black hover:bg-[#B9FF66]"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center gap-12 lg:flex-row lg:items-start lg:justify-between">
          <div className="text-center lg:text-left">
            <h2 className="inline-block rounded-[7px] bg-[#B9FF66] px-[7px] text-xl font-medium text-black">
              Contact us:
            </h2>
            <ul className="mt-7 space-y-5 text-lg">
              <li>Email: info@positivus.com</li>
              <li>Phone: 555-567-8901</li>
              <li>
                Address: 1234 Main St
                <br />
                Moonstone City, Stardust State 12345
              </li>
            </ul>
          </div>
          <form className="flex w-full flex-col gap-5 rounded-[14px] bg-[#292A32] px-6 py-10 sm:px-10 sm:py-[58px] lg:w-[634px] lg:flex-row">
            <label className="flex-1">
              <span className="sr-only">Email</span>
              <input
                type="email"
                required
                placeholder="Email"
                className="h-[67px] w-full rounded-[14px] border border-white bg-transparent px-[35px] text-lg text-white outline-none placeholder:text-white focus:border-[#B9FF66]"
              />
            </label>
            <button className="h-[67px] rounded-[14px] bg-[#B9FF66] px-[35px] text-lg whitespace-nowrap text-black hover:bg-[#a8f04f]">
              Subscribe to news
            </button>
          </form>
          <div className="flex gap-5 lg:hidden">
            {[LinkedinIcon, FacebookIcon, TwitterIcon].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid size-[30px] place-items-center rounded-full bg-white text-black"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center gap-3 border-t border-white pt-12 text-lg lg:flex-row lg:gap-10">
          <p>© 2023 Positivus. All Rights Reserved.</p>
          <a href="#" className="underline underline-offset-4">
            Privacy Policy
          </a>
        </div>
      </footer>
      <WorkNav slug="positivus" />
    </div>
  )
}
