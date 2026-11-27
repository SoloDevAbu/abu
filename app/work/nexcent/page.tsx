import type { Metadata } from "next"
import { ArrowRight, Send } from "lucide-react"

import {
  DribbbleIcon,
  InstagramIcon,
  TwitterIcon,
  YoutubeIcon,
} from "@/components/brand-icons"
import { Img } from "@/components/work/img"
import { MenuToggle } from "@/components/work/menu-toggle"
import { WorkNav } from "@/components/work/work-nav"
import { inter } from "@/lib/fonts/inter"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

import { CountUp, HeroCarousel } from "./interactive"

export const metadata: Metadata = { title: "Nexcent — Membership SaaS" }

const GREEN = "#4CAF4F"
const nav = ["Home", "Service", "Feature", "Product", "Testimonial", "FAQ"]

function Logo({ light }: { light?: boolean }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 text-[26px] font-bold",
        light ? "text-white" : "text-[#263238]"
      )}
    >
      <svg viewBox="0 0 36 24" className="h-5 w-[30px]" aria-hidden>
        <path d="M0 0h11l-5.5 9z" fill={GREEN} />
        <path d="M12.5 0h11L18 9z" fill={GREEN} opacity=".75" />
        <path d="M25 0h11l-5.5 9z" fill={light ? "#fff" : "#263238"} />
        <path
          d="M6 11h11l-5.5 9z"
          fill={light ? "#fff" : "#263238"}
          opacity=".9"
        />
        <path d="M19 11h11l-5.5 9z" fill={GREEN} />
      </svg>
      Nexcent
    </span>
  )
}

function SectionTitle({
  title,
  sub,
  className,
}: {
  title: React.ReactNode
  sub: string
  className?: string
}) {
  return (
    <div className={cn("mx-auto max-w-[640px] text-center", className)}>
      <h2 className="text-[28px] leading-tight font-semibold text-[#4D4D4D] sm:text-4xl sm:leading-[44px]">
        {title}
      </h2>
      <p className="mt-2 text-sm text-[#717171] sm:text-base">{sub}</p>
    </div>
  )
}

const clients: WorkAsset[] = [1, 2, 3, 4, 5, 6, 7].map(
  (n) => `/work/nexcent/client-${n}.webp` as WorkAsset
)

const features: { title: string; icon: WorkAsset }[] = [
  {
    title: "Membership Organisations",
    icon: "/work/nexcent/icon-membership.webp",
  },
  { title: "National Associations", icon: "/work/nexcent/icon-national.webp" },
  { title: "Clubs And Groups", icon: "/work/nexcent/icon-clubs.webp" },
]

const stats: { value: number; label: string; icon: WorkAsset }[] = [
  { value: 2245341, label: "Members", icon: "/work/nexcent/stat-members.webp" },
  { value: 46328, label: "Clubs", icon: "/work/nexcent/stat-clubs.webp" },
  {
    value: 828867,
    label: "Event Bookings",
    icon: "/work/nexcent/stat-events.webp",
  },
  {
    value: 1926436,
    label: "Payments",
    icon: "/work/nexcent/stat-payments.webp",
  },
]

const posts: { title: string; src: WorkAsset }[] = [
  {
    title: "Creating Streamlined Safeguarding Processes with OneRen",
    src: "/work/nexcent/blog-1.webp",
  },
  {
    title:
      "What are your safeguarding responsibilities and how can you manage them?",
    src: "/work/nexcent/blog-2.webp",
  },
  {
    title: "Revamping the Membership Model with Triathlon Australia",
    src: "/work/nexcent/blog-3.webp",
  },
]

function FeatureRow({
  src,
  title,
  children,
}: {
  src: WorkAsset
  title: string
  children: React.ReactNode
}) {
  return (
    <section className="mx-auto grid max-w-[1150px] items-center gap-10 px-5 py-14 md:grid-cols-[minmax(0,441px)_1fr] md:gap-[70px] lg:py-[60px]">
      <Img
        src={src}
        alt=""
        className="mx-auto h-auto w-full max-w-[340px] md:max-w-none"
      />
      <div className="text-center md:text-left">
        <h2 className="text-[28px] leading-tight font-semibold text-[#4D4D4D] sm:text-4xl sm:leading-[44px]">
          {title}
        </h2>
        <p className="mt-4 text-sm leading-5 text-[#717171]">{children}</p>
        <a
          href="#"
          className="mt-8 inline-flex h-[52px] items-center rounded bg-[#4CAF4F] px-8 text-base font-medium text-white transition-colors hover:bg-[#43A046]"
        >
          Learn More
        </a>
      </div>
    </section>
  )
}

export default function NexcentPage() {
  return (
    <div
      className={cn(
        inter.variable,
        "min-h-svh bg-white font-inter text-[#18191F]"
      )}
    >
      <div className="bg-[#F5F7FA]">
        <header className="relative mx-auto flex h-[84px] max-w-[1230px] items-center justify-between px-5">
          <Logo />
          <nav className="hidden items-center gap-[50px] text-base lg:flex">
            {nav.map((n, i) => (
              <a
                key={n}
                href="#"
                className={cn(
                  "transition-colors hover:text-[#4CAF4F]",
                  i === 0 && "font-medium"
                )}
              >
                {n}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3.5">
            <a
              href="#"
              className="hidden px-5 py-2.5 text-sm font-medium text-[#4CAF4F] sm:block"
            >
              Login
            </a>
            <a
              href="#"
              className="hidden rounded-md bg-[#4CAF4F] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43A046] sm:block"
            >
              Sign up
            </a>
            <MenuToggle
              className="lg:hidden"
              panelClassName="bg-white px-5 py-4"
            >
              <nav className="flex flex-col text-base">
                {nav.map((n) => (
                  <a
                    key={n}
                    href="#"
                    className="border-b border-[#F5F7FA] py-3"
                  >
                    {n}
                  </a>
                ))}
                <div className="mt-4 flex gap-3 sm:hidden">
                  <a
                    href="#"
                    className="flex-1 rounded-md border border-[#4CAF4F] py-2.5 text-center text-sm font-medium text-[#4CAF4F]"
                  >
                    Login
                  </a>
                  <a
                    href="#"
                    className="flex-1 rounded-md bg-[#4CAF4F] py-2.5 text-center text-sm font-medium text-white"
                  >
                    Sign up
                  </a>
                </div>
              </nav>
            </MenuToggle>
          </div>
        </header>
        <section className="mx-auto max-w-[1150px] px-5 pt-10 pb-6 lg:pt-[85px]">
          <HeroCarousel />
        </section>
      </div>

      <main>
        {/* Clients */}
        <section className="mx-auto max-w-[1160px] px-5 pt-10">
          <SectionTitle
            title="Our Clients"
            sub="We have been working with some Fortune 500+ clients"
          />
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:justify-between sm:gap-x-6">
            {clients.map((src, i) => (
              <li key={i}>
                <Img
                  src={src}
                  alt="Client logo"
                  className="h-10 w-auto sm:h-12"
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Community */}
        <section className="mx-auto max-w-[1160px] px-5 pt-16 pb-6">
          <SectionTitle
            title={
              <>
                Manage your entire community
                <br className="hidden sm:block" /> in a single system
              </>
            }
            sub="Who is Nextcent suitable for?"
          />
          <ul className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8 lg:gap-[127px]">
            {features.map((f) => (
              <li
                key={f.title}
                className="rounded-lg bg-white px-8 py-6 text-center shadow-[0_2px_4px_rgba(171,190,209,0.2)] transition-shadow hover:shadow-[0_8px_24px_rgba(171,190,209,0.4)]"
              >
                <Img src={f.icon} alt="" className="mx-auto h-14 w-auto" />
                <h3 className="mx-auto mt-4 max-w-[220px] text-[28px] leading-9 font-bold text-[#4D4D4D]">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm text-[#717171]">
                  Our membership management software provides full automation of
                  membership renewals and payments
                </p>
              </li>
            ))}
          </ul>
        </section>

        <FeatureRow
          src="/work/nexcent/illus-1.webp"
          title="The unseen of spending three years at Pixelgrade"
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet
          justo ipsum. Sed accumsan quam vitae est varius fringilla.
          Pellentesque placerat vestibulum lorem sed porta. Nullam mattis
          tristique iaculis. Nullam pulvinar sit amet risus pretium auctor.
          Etiam quis massa pulvinar, aliquam quam vitae, tempus sem. Donec
          elementum pulvinar odio.
        </FeatureRow>

        {/* Stats */}
        <section className="bg-[#F5F7FA]">
          <div className="mx-auto grid max-w-[1150px] items-center gap-10 px-5 py-14 md:grid-cols-2 lg:py-[64px]">
            <div className="text-center md:text-left">
              <h2 className="text-[28px] leading-tight font-semibold text-[#4D4D4D] sm:text-4xl sm:leading-[44px]">
                Helping a local
                <br />
                <span className="text-[#4CAF4F]">business reinvent itself</span>
              </h2>
              <p className="mt-2 text-base">
                We reached here with our hard work and dedication
              </p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-[30px] sm:gap-y-10">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-3 sm:gap-4">
                  <Img
                    src={s.icon}
                    alt=""
                    className="size-10 shrink-0 object-contain sm:size-12"
                  />
                  <div>
                    <dd className="text-lg font-bold text-[#4D4D4D] sm:text-[28px] sm:leading-9">
                      <CountUp value={s.value} />
                    </dd>
                    <dt className="text-sm text-[#717171] sm:text-base">
                      {s.label}
                    </dt>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <FeatureRow
          src="/work/nexcent/illus-2.webp"
          title="How to design your site footer like we did"
        >
          Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor,
          augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque
          elit erat a magna. Donec quis erat at libero ultrices mollis. In hac
          habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi
          facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet
          urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur
          quis massa. Praesent felis est, finibus et nisi ac, hendrerit
          venenatis libero. Donec consectetur faucibus ipsum id gravida.
        </FeatureRow>

        {/* Testimonial */}
        <section className="bg-[#F5F7FA]">
          <div className="mx-auto grid max-w-[1150px] gap-10 px-5 py-10 md:grid-cols-[326px_1fr] md:gap-[72px] lg:py-8">
            <Img
              src="/work/nexcent/tesla.webp"
              alt="Tesla logo on a dark tile"
              className="mx-auto aspect-square w-full max-w-[326px] rounded-lg object-cover"
            />
            <div className="self-center">
              <blockquote className="text-sm leading-6 text-[#717171] sm:text-base">
                Maecenas dignissim justo eget nulla rutrum molestie. Maecenas
                lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin
                eu enim metus. Vivamus sed libero ornare, tristique quam in,
                gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi
                laoreet elit at ligula molestie, nec molestie mi blandit.
                Suspendisse cursus tellus sed augue ultrices, quis tristique
                nulla sodales. Suspendisse eget lorem eu turpis vestibulum
                pretium. Suspendisse potenti. Quisque malesuada enim sapien,
                vitae placerat ante feugiat eget. Quisque vulputate odio neque,
                eget efficitur libero condimentum id. Curabitur id nibh id sem
                dignissim finibus ac sit amet magna.
              </blockquote>
              <p className="mt-4 text-xl font-semibold text-[#4CAF4F]">
                Tim Smith
              </p>
              <p className="mt-2 text-base text-[#89939E]">
                British Dragon Boat Racing Association
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5 md:justify-between">
                {clients.slice(0, 6).map((src, i) => (
                  <Img
                    key={i}
                    src={src}
                    alt="Customer logo"
                    className="h-10 w-auto"
                  />
                ))}
                <a
                  href="#"
                  className="flex items-center gap-4 text-xl font-semibold text-[#4CAF4F] hover:underline"
                >
                  Meet all customers <ArrowRight className="size-5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Blog */}
        <section className="mx-auto max-w-[1160px] px-5 pt-8 pb-16">
          <SectionTitle
            className="max-w-[640px]"
            title="Caring is the new marketing"
            sub="The Nexcent blog is the best place to read about the latest membership insights, trends and more. See who's joining the community, read about how our community are increasing their membership income and lot's more."
          />
          <ul className="mt-4 grid gap-12 md:grid-cols-3 md:gap-6">
            {posts.map((p) => (
              <li key={p.title}>
                <a href="#" className="group block">
                  <Img
                    src={p.src}
                    alt=""
                    className="aspect-[368/286] w-full rounded-lg object-cover"
                  />
                  <div className="relative mx-[7%] -mt-[26%] rounded-lg bg-[#F5F7FA] p-4 text-center shadow-[0_8px_16px_rgba(171,190,209,0.4)] transition-transform duration-300 group-hover:-translate-y-1">
                    <h3 className="text-lg leading-[28px] font-semibold text-[#717171] sm:text-xl">
                      {p.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-3 text-xl font-semibold text-[#4CAF4F]">
                      Readmore <ArrowRight className="size-5" />
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* CTA */}
        <section className="bg-[#F5F7FA] px-5 py-14 text-center lg:py-8">
          <h2 className="mx-auto max-w-[887px] text-[36px] leading-tight font-semibold text-[#263238] sm:text-[64px] sm:leading-[76px]">
            Pellentesque suscipit fringilla libero eu.
          </h2>
          <a
            href="#"
            className="mt-8 inline-flex h-[52px] items-center gap-2.5 rounded bg-[#4CAF4F] px-8 text-base font-medium text-white transition-colors hover:bg-[#43A046]"
          >
            Get a Demo <ArrowRight className="size-4" />
          </a>
        </section>
      </main>

      <footer className="bg-[#263238] text-[#F5F7FA]">
        <div className="mx-auto grid max-w-[1150px] gap-10 px-5 pt-16 pb-28 md:grid-cols-[1.4fr_1fr] lg:grid-cols-[1fr_1fr_1fr_1.1fr] lg:gap-[30px]">
          <div className="lg:col-span-1">
            <Logo light />
            <p className="mt-10 text-sm leading-6">
              Copyright © 2020 Nexcent ltd.
              <br />
              All rights reserved
            </p>
            <div className="mt-10 flex gap-4">
              {[InstagramIcon, DribbbleIcon, TwitterIcon, YoutubeIcon].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="grid size-8 place-items-center rounded-full bg-white/10 transition-colors hover:bg-[#4CAF4F]"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-[30px] lg:col-span-2 lg:gap-[60px] lg:justify-self-end">
            {[
              {
                t: "Company",
                items: [
                  "About us",
                  "Blog",
                  "Contact us",
                  "Pricing",
                  "Testimonials",
                ],
              },
              {
                t: "Support",
                items: [
                  "Help center",
                  "Terms of service",
                  "Legal",
                  "Privacy policy",
                  "Status",
                ],
              },
            ].map((c) => (
              <div key={c.t}>
                <p className="text-xl font-semibold text-white">{c.t}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-[#4CAF4F]">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div>
            <p className="text-xl font-semibold text-white">Stay up to date</p>
            <form className="mt-6 flex h-10 items-center rounded-lg bg-white/20 px-3">
              <label className="flex-1">
                <span className="sr-only">Your email address</span>
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#D9DBE1]"
                />
              </label>
              <button aria-label="Subscribe">
                <Send className="size-[18px]" />
              </button>
            </form>
          </div>
        </div>
      </footer>
      <WorkNav slug="nexcent" />
    </div>
  )
}
