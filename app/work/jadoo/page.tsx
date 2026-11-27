import type { Metadata } from "next"
import {
  Building2,
  ChevronDown,
  Heart,
  Leaf,
  Mail,
  Map,
  Navigation,
  Play,
  Send,
} from "lucide-react"

import {
  FacebookIcon,
  InstagramIcon,
  TwitterIcon,
} from "@/components/brand-icons"
import { Img } from "@/components/work/img"
import { MenuToggle } from "@/components/work/menu-toggle"
import { WorkNav } from "@/components/work/work-nav"
import { poppins } from "@/lib/fonts/poppins"
import { volkhov } from "@/lib/fonts/volkhov"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

import { Testimonials } from "./testimonials"

export const metadata: Metadata = { title: "Jadoo — Travel agency" }

const nav = ["Desitnations", "Hotels", "Flights", "Bookings"]
const serif = "font-volkhov font-bold text-[#14183E]"
const kicker = "text-lg font-semibold text-[#5E6282]"

function PlusGrid({ className }: { className?: string }) {
  // The scatter of small crosses used as decoration in the file
  const cells = Array.from({ length: 25 }, (_, n) => n)
  return (
    <div
      className={cn(
        "pointer-events-none grid grid-cols-5 gap-x-[19px] gap-y-[19px]",
        className
      )}
      aria-hidden
    >
      {cells.map((n) => (
        <span
          key={n}
          className={cn(
            "relative size-4 before:absolute before:inset-x-0 before:top-1/2 before:h-[1.5px] before:-translate-y-1/2 before:bg-current after:absolute after:inset-y-0 after:left-1/2 after:w-[1.5px] after:-translate-x-1/2 after:bg-current",
            n === 0
              ? "text-[#DF6951]"
              : n === 12
                ? "text-[#5D50C6]"
                : "text-[#DFD7F9]",
            (n === 15 || n === 20 || n === 21) && "invisible"
          )}
        />
      ))}
    </div>
  )
}

function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "text-[34px] font-bold tracking-tight text-[#181E4B]",
        className
      )}
    >
      Jad<span className="text-[#F1A501]">oo</span>
    </span>
  )
}

const services: { title: string; text: string; src: WorkAsset }[] = [
  {
    title: "Calculated Weather",
    text: "Built Wicket longer admire do barton vanity itself do in it.",
    src: "/work/jadoo/svc-weather.webp",
  },
  {
    title: "Best Flights",
    text: "Engrossed listening. Park gate sell they west hard for the.",
    src: "/work/jadoo/svc-flights.webp",
  },
  {
    title: "Local Events",
    text: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
    src: "/work/jadoo/svc-events.webp",
  },
  {
    title: "Customization",
    text: "We deliver outsourced aviation services for military customers",
    src: "/work/jadoo/svc-custom.webp",
  },
]

const destinations: {
  place: string
  price: string
  days: string
  src: WorkAsset
}[] = [
  {
    place: "Rome, Italty",
    price: "$5,42k",
    days: "10 Days Trip",
    src: "/work/jadoo/dest-rome.webp",
  },
  {
    place: "London, UK",
    price: "$4.2k",
    days: "12 Days Trip",
    src: "/work/jadoo/dest-london.webp",
  },
  {
    place: "Full Europe",
    price: "$15k",
    days: "28 Days Trip",
    src: "/work/jadoo/dest-europe.webp",
  },
]

const steps: { title: string; src: WorkAsset }[] = [
  { title: "Choose Destination", src: "/work/jadoo/step-1.webp" },
  { title: "Make Payment", src: "/work/jadoo/step-2.webp" },
  { title: "Reach Airport on Selected Date", src: "/work/jadoo/step-3.webp" },
]

const partners: { src: WorkAsset; alt: string }[] = [
  { src: "/work/jadoo/logo-axon.webp", alt: "Axon Airlines" },
  { src: "/work/jadoo/logo-jetstar.webp", alt: "Jetstar" },
  { src: "/work/jadoo/logo-expedia.webp", alt: "Expedia" },
  { src: "/work/jadoo/logo-qantas.webp", alt: "Qantas" },
  { src: "/work/jadoo/logo-alitalia.webp", alt: "Alitalia" },
]

const card =
  "shadow-[0_1.85px_3.15px_rgba(0,0,0,0.0035),0_8.15px_6.52px_rgba(0,0,0,0.0056),0_20px_13px_rgba(0,0,0,0.007),0_38.5px_25.48px_rgba(0,0,0,0.0084),0_64.81px_46.85px_rgba(0,0,0,0.0105),0_100px_80px_rgba(0,0,0,0.014)]"

export default function JadooPage() {
  return (
    <div
      className={cn(
        poppins.variable,
        volkhov.variable,
        "relative min-h-svh overflow-x-clip bg-white font-poppins text-[#212832]"
      )}
    >
      {/* soft violet glow in the top-left corner */}
      <span
        className="pointer-events-none absolute -top-32 -left-48 size-[360px] rounded-full bg-[#E7DEFF] opacity-60 blur-[90px]"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Hero artwork (includes the cream blob) sits under the header on desktop */}
        <Img
          src="/work/jadoo/hero.webp"
          alt="Smiling traveller with a backpack sitting on a suitcase, paper planes flying around"
          preload
          className="absolute top-0 right-0 hidden h-auto w-[51.4%] lg:block"
        />

        <header className="relative z-10 flex items-center justify-between px-5 pt-8 sm:px-10 lg:px-[140px] lg:pt-[45px]">
          <Logo />
          <nav className="hidden items-center gap-[56px] text-[17px] font-medium lg:flex">
            {nav.map((n) => (
              <a
                key={n}
                href="#"
                className="transition-colors hover:text-[#DF6951]"
              >
                {n}
              </a>
            ))}
            <a href="#" className="transition-colors hover:text-[#DF6951]">
              Login
            </a>
            <a
              href="#"
              className="rounded-[5px] border border-[#212832] px-5 py-2 transition-colors hover:bg-[#212832] hover:text-white"
            >
              Sign up
            </a>
            <button className="flex items-center gap-1">
              EN <ChevronDown className="size-3.5" />
            </button>
          </nav>
          <MenuToggle
            className="lg:hidden"
            panelClassName="mx-5 rounded-2xl bg-white p-5"
          >
            <nav className="flex flex-col text-[17px] font-medium">
              {[...nav, "Login"].map((n) => (
                <a key={n} href="#" className="border-b border-[#F7F7F7] py-3">
                  {n}
                </a>
              ))}
              <a
                href="#"
                className="mt-4 rounded-[5px] border border-[#212832] py-2.5 text-center"
              >
                Sign up
              </a>
            </nav>
          </MenuToggle>
        </header>

        {/* Hero */}
        <section className="relative px-5 pt-12 sm:px-10 lg:min-h-[790px] lg:px-[148px] lg:pt-[118px]">
          <div className="max-w-[560px]">
            <p className="text-base font-bold text-[#DF6951] uppercase sm:text-xl">
              Best destinations around the world
            </p>
            <h1 className="mt-5 font-volkhov text-[46px] leading-[1.06] font-bold tracking-[-0.04em] text-[#181E4B] sm:text-[66px] lg:mt-6 lg:text-[84px] lg:leading-[89px]">
              Travel,{" "}
              <span className="relative inline-block">
                enjoy
                <svg
                  viewBox="0 0 300 14"
                  preserveAspectRatio="none"
                  className="absolute -right-[18%] bottom-[0.02em] -z-10 h-[0.16em] w-[135%]"
                  aria-hidden
                >
                  <path
                    d="M2 9C80 3 200 2 298 6l-2 6C200 7 90 8 3 13Z"
                    fill="#DF6951"
                  />
                </svg>
              </span>{" "}
              and live a new and full life
            </h1>
            <p className="mt-6 max-w-[477px] text-base leading-[30px] text-[#5E6282]">
              Built Wicket longer admire do barton vanity itself do in it.
              Preferred to sportsmen it engrossed listening. Park gate sell they
              west hard for the.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-11 gap-y-6">
              <a
                href="#"
                className="rounded-[10px] bg-[#F1A501] px-[27px] py-[18px] text-lg font-medium text-white shadow-[0_20px_35px_rgba(241,165,1,0.15)] transition-colors hover:bg-[#df9800]"
              >
                Find out more
              </a>
              <button className="group flex items-center gap-6 text-lg font-medium text-[#686D77]">
                <span className="grid size-[52px] place-items-center rounded-full bg-[#DF6951] text-white shadow-[0_15px_30px_rgba(223,105,81,0.3)] transition-transform group-hover:scale-105">
                  <Play className="size-4 fill-white" />
                </span>
                Play Demo
              </button>
            </div>
          </div>
          <Img
            src="/work/jadoo/hero.webp"
            alt=""
            className="mt-10 -mr-5 ml-auto h-auto w-[115%] max-w-[620px] sm:-mr-10 lg:hidden"
          />
        </section>

        {/* Services */}
        <section className="relative px-5 pt-16 sm:px-10 lg:px-[140px] lg:pt-[60px]">
          <PlusGrid className="absolute top-[60px] right-[60px] hidden lg:grid" />
          <div className="text-center">
            <p className={cn(kicker, "uppercase")}>Category</p>
            <h2
              className={cn(
                serif,
                "mt-2 text-[36px] leading-tight sm:text-[50px]"
              )}
            >
              We Offer Best Services
            </h2>
          </div>
          <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-[60px] lg:grid-cols-4 lg:gap-6">
            {services.map((s, i) => (
              <li key={s.title} className="relative">
                {i === 1 && (
                  <span
                    className="absolute -bottom-[34px] -left-[34px] hidden size-[100px] rounded-tl-[30px] rounded-br-[10px] bg-[#DF6951] lg:block"
                    aria-hidden
                  />
                )}
                <div
                  className={cn(
                    "relative flex h-full flex-col items-center rounded-[36px] px-8 py-[34px] text-center transition-shadow duration-300 hover:bg-white",
                    i === 1
                      ? cn("bg-white", card)
                      : "hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.08)]"
                  )}
                >
                  <Img src={s.src} alt="" className="h-[88px] w-auto" />
                  <h3 className="mt-7 text-xl font-semibold text-[#1E1D4C]">
                    {s.title}
                  </h3>
                  <p className="mt-4 text-base leading-[26px] text-[#5E6282]">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Destinations */}
        <section className="relative px-5 pt-24 sm:px-10 lg:px-[174px] lg:pt-[110px]">
          <div className="text-center">
            <p className={kicker}>Top Selling</p>
            <h2
              className={cn(
                serif,
                "mt-2 text-[36px] leading-tight sm:text-[50px]"
              )}
            >
              Top Destinations
            </h2>
          </div>
          <div className="relative mt-12 lg:mt-[60px]">
            <Img
              src="/work/jadoo/spiral.webp"
              alt=""
              className="absolute top-[154px] right-[-74px] hidden h-[260px] w-auto lg:block"
            />
            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9">
              {destinations.map((d) => (
                <li
                  key={d.place}
                  className={cn(
                    "group overflow-hidden rounded-3xl bg-white transition-transform duration-300 hover:-translate-y-1.5",
                    card
                  )}
                >
                  <div className="overflow-hidden">
                    <Img
                      src={d.src}
                      alt={d.place}
                      className="aspect-[314/326] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="px-5 pt-6 pb-8">
                    <p className="flex justify-between text-lg font-medium text-[#5E6282]">
                      <span>{d.place}</span>
                      <span>{d.price}</span>
                    </p>
                    <p className="mt-5 flex items-center gap-3.5 text-base font-medium text-[#5E6282]">
                      <Navigation className="size-5 -rotate-0 fill-[#080809] text-[#080809]" />
                      {d.days}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Book a trip */}
        <section className="grid items-center gap-16 px-5 pt-24 sm:px-10 lg:grid-cols-[1fr_486px] lg:gap-10 lg:pt-[160px] lg:pr-[154px] lg:pl-[186px]">
          <div>
            <p className={kicker}>Easy and Fast</p>
            <h2
              className={cn(
                serif,
                "mt-2 max-w-[500px] text-[36px] leading-tight sm:text-5xl sm:leading-[62px]"
              )}
            >
              Book Your Next Trip In 3 Easy Steps
            </h2>
            <ol className="mt-8 space-y-12">
              {steps.map((s) => (
                <li key={s.title} className="flex gap-5">
                  <Img src={s.src} alt="" className="size-12 shrink-0" />
                  <div>
                    <h3 className="text-base font-bold text-[#5E6282]">
                      {s.title}
                    </h3>
                    <p className="max-w-[322px] text-base text-[#5E6282]">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Urna, tortor tempus.
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative mx-auto w-full max-w-[370px] lg:mx-0">
            <span
              className="absolute top-[-30px] right-[-60px] size-[300px] rounded-full bg-[#59B1E6]/40 blur-[90px]"
              aria-hidden
            />
            <article
              className={cn(
                "relative rounded-[26px] bg-white px-6 pt-6 pb-8",
                card
              )}
            >
              <Img
                src="/work/jadoo/greece.webp"
                alt="Woman in a red dress on a Santorini terrace"
                className="aspect-[321/161] w-full rounded-3xl object-cover"
              />
              <h3 className="mt-6 text-lg font-medium text-[#080809]">
                Trip To Greece
              </h3>
              <p className="mt-3 text-base text-[#84829A]">
                14-29 June | by Robbin joseph
              </p>
              <div className="mt-5 flex gap-4">
                {[Leaf, Map, Send].map((Icon, i) => (
                  <span
                    key={i}
                    className="grid size-9 place-items-center rounded-full bg-[#F5F5F5] text-[#84829A]"
                  >
                    <Icon className="size-4" />
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between text-base text-[#84829A]">
                <span className="flex items-center gap-3">
                  <Building2 className="size-5" /> 24 people going
                </span>
                <button
                  aria-label="Save trip"
                  className="text-[#4152CA] transition-transform hover:scale-110"
                >
                  <Heart className="size-5" />
                </button>
              </div>
            </article>
            <div
              className={cn(
                "relative mt-4 ml-auto flex w-[263px] gap-3.5 rounded-[18px] bg-white p-4 sm:absolute sm:right-[-100px] sm:bottom-[92px] sm:mt-0",
                card
              )}
            >
              <Img
                src="/work/jadoo/rome-avatar.webp"
                alt=""
                className="size-[50px] shrink-0 rounded-full"
              />
              <div className="flex-1">
                <p className="text-sm text-[#84829A]">Ongoing</p>
                <p className="text-lg font-medium text-[#080809]">
                  Trip to rome
                </p>
                <p className="mt-2 text-sm text-[#080809]">
                  <span className="text-[#8A79DF]">40%</span> completed
                </p>
                <div className="mt-2 h-[5px] rounded-full bg-[#F5F5F5]">
                  <div className="h-full w-[40%] rounded-full bg-[#8A79DF]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="px-5 pt-24 sm:px-10 lg:pt-[134px] lg:pr-[88px] lg:pl-[186px]">
          <Testimonials
            heading={
              <>
                <p className={cn(kicker, "uppercase")}>Testimonials</p>
                <h2
                  className={cn(
                    serif,
                    "mt-2 text-[36px] leading-tight sm:text-5xl sm:leading-[62px]"
                  )}
                >
                  What People Say
                  <br className="hidden lg:block" /> About Us.
                </h2>
              </>
            }
          />
        </section>

        {/* Partners */}
        <section className="px-5 pt-24 sm:px-10 lg:px-[186px] lg:pt-[130px]">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:flex-nowrap lg:justify-between lg:gap-x-3">
            {partners.map((p, i) => (
              <li key={p.alt}>
                <span
                  className={cn(
                    "flex h-[86px] items-center rounded-[10px] px-6 grayscale transition-all duration-300 hover:bg-white hover:grayscale-0 lg:h-[106px] lg:w-[190px] lg:justify-center",
                    i === 2
                      ? cn("bg-white grayscale-0", card)
                      : "hover:shadow-[0_40px_60px_-24px_rgba(0,0,0,0.12)]"
                  )}
                >
                  <Img src={p.src} alt={p.alt} className="h-9 w-auto lg:h-12" />
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Subscribe */}
        <section className="relative px-5 pt-24 sm:px-10 lg:px-[136px] lg:pt-[160px]">
          <PlusGrid className="absolute right-[20px] bottom-[-80px] hidden lg:grid" />
          <div className="relative overflow-hidden rounded-[20px] rounded-tl-[80px] bg-[#DFD7F9]/20 px-6 pt-20 pb-14 text-center sm:px-16 lg:rounded-tl-[129px] lg:pt-[74px] lg:pb-[78px]">
            <svg
              className="pointer-events-none absolute -bottom-24 -left-24 size-[360px] text-[#C4BAEC]/40"
              viewBox="0 0 360 360"
              fill="none"
              stroke="currentColor"
              aria-hidden
            >
              <circle cx="180" cy="180" r="170" />
              <circle cx="200" cy="190" r="150" />
              <circle cx="215" cy="200" r="130" />
            </svg>
            <svg
              className="pointer-events-none absolute -top-16 -right-20 size-[320px] text-[#C4BAEC]/40"
              viewBox="0 0 360 360"
              fill="none"
              stroke="currentColor"
              aria-hidden
            >
              <circle cx="180" cy="180" r="170" />
              <circle cx="165" cy="170" r="150" />
              <circle cx="150" cy="165" r="130" />
            </svg>
            <h2 className="relative mx-auto max-w-[880px] text-[22px] leading-[1.6] font-semibold text-[#5E6282] sm:text-[33px] sm:leading-[54px]">
              Subscribe to get information, latest news and other interesting
              offers about Jadoo
            </h2>
            <form className="relative mx-auto mt-10 flex max-w-[625px] flex-col gap-5 sm:flex-row lg:mt-[68px]">
              <label className="flex h-[68px] flex-1 items-center gap-3 rounded-[10px] bg-white px-7">
                <Mail className="size-5 text-[#39425D]" />
                <span className="sr-only">Your email</span>
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  className="w-full bg-transparent text-[13px] text-[#39425D] outline-none placeholder:text-[#39425D]"
                />
              </label>
              <button className="h-[68px] rounded-[10px] bg-gradient-to-b from-[#FF946D] to-[#FF7D68] px-[50px] text-[17px] font-medium text-white transition-opacity hover:opacity-90">
                Subscribe
              </button>
            </form>
          </div>
          <span
            className="absolute top-[70px] right-[100px] grid size-[70px] place-items-center rounded-full bg-gradient-to-b from-[#747DEF] to-[#5E3BE1] text-white sm:right-[40px] lg:top-[125px] lg:right-[100px]"
            aria-hidden
          >
            <Send className="size-7 -rotate-12 fill-white" />
          </span>
        </section>

        {/* Footer */}
        <footer className="px-5 pt-24 pb-24 sm:px-10 lg:px-[186px] lg:pt-[140px]">
          <div className="grid gap-10 sm:grid-cols-3 lg:grid-cols-[1.3fr_0.75fr_0.75fr_0.9fr_1.3fr] lg:gap-6">
            <div className="sm:col-span-3 lg:col-span-1">
              <p className="font-volkhov text-[52px] leading-none text-[#181E4B]">
                Jadoo.
              </p>
              <p className="mt-6 max-w-[210px] text-[13px] text-[#5E6282]">
                Book your trip in minute, get full Control for much longer.
              </p>
            </div>
            {[
              { t: "Company", items: ["About", "Careers", "Mobile"] },
              { t: "Contact", items: ["Help/FAQ", "Press", "Affilates"] },
              { t: "More", items: ["Airlinefees", "Airline", "Low fare tips"] },
            ].map((c) => (
              <div key={c.t}>
                <p className="text-[21px] font-bold text-[#080809]">{c.t}</p>
                <ul className="mt-6 space-y-3 text-lg font-medium text-[#5E6282]">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-[#DF6951]">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="sm:col-span-3 lg:col-span-1">
              <div className="flex gap-6">
                {[FacebookIcon, InstagramIcon, TwitterIcon].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className={cn(
                      "grid size-[46px] place-items-center rounded-full",
                      i === 1
                        ? "bg-[linear-gradient(135deg,#FD7A7A,#C063F0,#7E82F5)] text-white"
                        : cn("bg-white text-black", card)
                    )}
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
              <p className="mt-6 text-xl text-[#5E6282]">Discover our app</p>
              <div className="mt-4 flex gap-2">
                <a href="#" aria-label="Get it on Google Play">
                  <Img
                    src="/work/jadoo/store-google.webp"
                    alt=""
                    className="h-[38px] w-auto"
                  />
                </a>
                <a href="#" aria-label="Download on the App Store">
                  <Img
                    src="/work/jadoo/store-apple.webp"
                    alt=""
                    className="h-[38px] w-auto"
                  />
                </a>
              </div>
            </div>
          </div>
          <p className="mt-16 text-center text-sm text-[#5E6282]">
            All rights reserved@jadoo.co
          </p>
        </footer>
      </div>
      <WorkNav slug="jadoo" />
    </div>
  )
}
