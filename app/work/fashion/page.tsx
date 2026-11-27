import type { Metadata } from "next"
import {
  ArrowRight,
  Grip,
  House,
  List,
  Search,
  ShoppingCart,
  User,
} from "lucide-react"

import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/brand-icons"
import { Img } from "@/components/work/img"
import { MenuToggle } from "@/components/work/menu-toggle"
import { WorkNav } from "@/components/work/work-nav"
import { poppins } from "@/lib/fonts/poppins"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Fashion — Streetwear shop" }

const YELLOW = "#EBD96B"
const nav = ["Catalogue", "Fashion", "Favourite", "Lifestyle"]

/** Hand-drawn marker stroke used under section titles. */
function Swoosh({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 22"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute", className)}
      aria-hidden
    >
      <path
        d="M4 18C40 6 120 2 196 4c-30 6-100 10-150 16-20 2-34 1-42-2Z"
        fill={YELLOW}
      />
    </svg>
  )
}

function Title({
  children,
  swoosh = "right-[2%] bottom-[-14%] w-[44%] h-[34%]",
}: {
  children: React.ReactNode
  swoosh?: string
}) {
  return (
    <h2 className="relative isolate w-fit text-[clamp(26px,2.5vw,48px)] font-extrabold tracking-[0.06em] uppercase">
      <Swoosh className={cn("-z-10", swoosh)} />
      {children}
    </h2>
  )
}

function Logo({ light }: { light?: boolean }) {
  return (
    <span
      className={cn(
        "flex items-center gap-2 text-[clamp(22px,1.9vw,36px)] font-extrabold tracking-wide",
        light ? "text-white" : "text-black"
      )}
    >
      <svg
        viewBox="0 0 32 26"
        className="h-[0.75em] w-[0.95em]"
        fill="currentColor"
        aria-hidden
      >
        <path d="M0 6C10-2 22-2 32 6l-3 5C21 5 11 5 3 11Z" />
        <path d="M6 13c6-4 14-4 20 0l-3 5c-4-3-10-3-14 0Z" />
        <path d="M12 20c2.5-1.5 5.5-1.5 8 0l-4 6Z" />
      </svg>
      FASHION
    </span>
  )
}

const brands: { src: WorkAsset; alt: string }[] = [
  { src: "/work/fashion/brand-hm.webp", alt: "H&M" },
  { src: "/work/fashion/brand-obey.webp", alt: "Obey" },
  { src: "/work/fashion/brand-shopify.webp", alt: "Shopify" },
  { src: "/work/fashion/brand-lacoste.webp", alt: "Lacoste" },
  { src: "/work/fashion/brand-levis.webp", alt: "Levi's" },
  { src: "/work/fashion/brand-amazon.webp", alt: "Amazon" },
]

const arrivals: { title: string; src: WorkAsset }[] = [
  { title: "Hoodies & Sweetshirt", src: "/work/fashion/arrival-1.webp" },
  { title: "Coats & Parkas", src: "/work/fashion/arrival-2.webp" },
  { title: "Tees & T-Shirt", src: "/work/fashion/arrival-3.webp" },
]

function ExploreCard({
  title,
  src,
  aspect,
  big,
}: {
  title: string
  src: WorkAsset
  aspect: string
  big?: boolean
}) {
  return (
    <a href="#" className="group block">
      <div className="overflow-hidden rounded-[20px]">
        <Img
          src={src}
          alt={title}
          className={cn(
            "w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]",
            aspect
          )}
        />
      </div>
      <div className="mt-[clamp(16px,2vw,40px)] flex items-start justify-between gap-4">
        <div>
          <h3
            className={cn(
              "font-medium",
              big
                ? "text-[clamp(20px,1.7vw,32px)]"
                : "text-[clamp(18px,1.5vw,28px)]"
            )}
          >
            {title}
          </h3>
          <p
            className={cn(
              "text-[#7F7F7F]",
              big
                ? "text-[clamp(14px,1.25vw,24px)]"
                : "text-[clamp(14px,1.05vw,20px)]"
            )}
          >
            Explore Now!
          </p>
        </div>
        <ArrowRight
          className="mt-2 size-[clamp(22px,1.8vw,34px)] text-[#7F7F7F] transition-transform group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      </div>
    </a>
  )
}

function PhoneMockup() {
  const items: { name: string; price: string; src: WorkAsset }[] = [
    {
      name: "Polkadot Red Dress",
      price: "Rs. 1,499.00",
      src: "/work/fashion/app-1.webp",
    },
    {
      name: "Striped Pink Dress",
      price: "Rs. 1,299.00",
      src: "/work/fashion/app-2.webp",
    },
    {
      name: "Ruffle Blue Dress",
      price: "Rs. 1,199.00",
      src: "/work/fashion/app-3.webp",
    },
    {
      name: "Sage Pleated Skirt",
      price: "Rs. 999.00",
      src: "/work/fashion/app-4.webp",
    },
  ]
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[640px]">
      {/* orbit rings + floating dots */}
      {[100, 84, 70].map((s) => (
        <span
          key={s}
          className="absolute top-1/2 left-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6E6E6]"
          style={{ width: `${s}%` }}
          aria-hidden
        />
      ))}
      <span
        className="absolute top-[8%] left-[1%] size-[3.5%] rounded-full bg-[#7F7777]"
        aria-hidden
      />
      <span
        className="absolute top-[6%] right-[3%] size-[8%] rounded-full bg-[#EBD96B]"
        aria-hidden
      />
      <span
        className="absolute right-[1%] bottom-[22%] size-[2.6%] rounded-full bg-[#7F7777]"
        aria-hidden
      />
      <span
        className="absolute bottom-[8%] left-[-2%] size-[5.4%] rounded-full bg-[#EBD96B]"
        aria-hidden
      />

      <div className="absolute top-1/2 left-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[clamp(22px,3.4vw,46px)] bg-[#C9CEE6] p-[3.4%] shadow-[0_30px_60px_-20px_rgba(60,60,100,0.35)]">
        <div className="@container overflow-hidden rounded-[clamp(16px,2.6vw,34px)] bg-white">
          <div className="px-[8cqw] pt-[9cqw] pb-[5cqw]">
            <div className="flex items-center justify-between">
              <Grip className="size-[7cqw] text-[#EBD96B]" strokeWidth={3} />
              <Img
                src="/work/fashion/app-avatar.webp"
                alt=""
                className="size-[12cqw] rounded-full"
              />
            </div>
            <p className="relative isolate mt-[6cqw] w-fit text-[6.6cqw] font-semibold">
              Match your{" "}
              <span className="relative">
                style
                <Swoosh className="right-[-12%] bottom-[-10%] -z-10 h-[40%] w-[110%]" />
              </span>
            </p>
            <div className="mt-[5cqw] flex items-center gap-[2cqw] rounded-full bg-[#F2F2F2] px-[4cqw] py-[2.6cqw] text-[3.8cqw] text-[#7F7F7F]">
              <Search className="size-[4.4cqw]" /> Search
            </div>
            <div className="mt-[4.5cqw] flex gap-[3cqw] text-[2.8cqw] font-medium">
              <span className="rounded-full bg-[#EBD96B] px-[6cqw] py-[1.8cqw]">
                Trending Now
              </span>
              <span className="rounded-full bg-[#ECECEC] px-[5cqw] py-[1.8cqw] text-[#7F7F7F]">
                All
              </span>
              <span className="rounded-full bg-[#ECECEC] px-[5cqw] py-[1.8cqw] text-[#7F7F7F]">
                New
              </span>
            </div>
            <ul className="mt-[5cqw] grid grid-cols-2 gap-x-[5cqw] gap-y-[3.5cqw]">
              {items.map((it, i) => (
                <li key={it.name}>
                  <Img
                    src={it.src}
                    alt=""
                    className={cn(
                      "w-full rounded-[3.5cqw] object-cover",
                      i < 2 ? "aspect-[129/180]" : "aspect-[129/110] object-top"
                    )}
                  />
                  {i < 2 && (
                    <>
                      <p className="mt-[2cqw] text-[3.3cqw] font-medium">
                        {it.name}
                      </p>
                      <p className="text-[3cqw] text-[#7F7F7F]">{it.price}</p>
                    </>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-[4cqw] flex items-center justify-between px-[2cqw] text-[#7F7F7F]">
              <House className="size-[6cqw] fill-[#EBD96B] text-[#EBD96B]" />
              <List className="size-[6cqw]" />
              <span className="relative">
                <ShoppingCart className="size-[6cqw]" />
                <span className="absolute -top-[1.5cqw] -right-[1.5cqw] grid size-[3.6cqw] place-items-center rounded-full bg-[#E10000] text-[2.4cqw] text-white">
                  1
                </span>
              </span>
              <User className="size-[6cqw] fill-[#7F7F7F]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FashionPage() {
  const pad = "px-5 sm:px-8 lg:px-[5.2vw]"
  return (
    <div
      className={cn(
        poppins.variable,
        "min-h-svh overflow-x-clip bg-white font-poppins text-black"
      )}
    >
      <header
        className={cn(
          "relative mx-auto flex max-w-[1920px] items-center justify-between py-6 lg:py-[2.4vw]",
          pad
        )}
      >
        <Logo />
        <nav className="hidden items-center gap-[3.5vw] text-[clamp(14px,1.05vw,20px)] font-medium tracking-wide uppercase lg:flex">
          {nav.map((n) => (
            <a
              key={n}
              href="#"
              className="hover:underline hover:decoration-[#EBD96B] hover:decoration-4 hover:underline-offset-8"
            >
              {n}
            </a>
          ))}
          <a
            href="#"
            className="rounded-md bg-black px-[1.1em] py-[0.7em] text-white hover:bg-black/80"
          >
            Sign Up
          </a>
        </nav>
        <MenuToggle
          className="lg:hidden"
          panelClassName="bg-white px-5 pb-6 pt-2"
        >
          <nav className="flex flex-col text-base font-medium uppercase">
            {nav.map((n) => (
              <a key={n} href="#" className="border-b border-black/10 py-3">
                {n}
              </a>
            ))}
            <a
              href="#"
              className="mt-4 rounded-md bg-black py-3 text-center text-white"
            >
              Sign Up
            </a>
          </nav>
        </MenuToggle>
      </header>

      <main>
        {/* Hero */}
        <section className={cn("mx-auto max-w-[1920px]", pad)}>
          <div className="relative grid overflow-hidden rounded-[clamp(24px,2.6vw,50px)] bg-[#F4F6F5] md:grid-cols-[1fr_1.15fr]">
            <div className="relative z-10 px-6 pt-10 pb-6 sm:px-[6vw] md:pt-[3.6vw] md:pr-0 md:pb-[4.5vw] md:pl-[6.3vw]">
              <h1 className="text-[clamp(44px,5.6vw,108px)] leading-[1.12] font-extrabold uppercase">
                <span className="relative isolate block w-fit">
                  <span
                    className="absolute -inset-x-[0.35em] -inset-y-[0.08em] -z-10 -rotate-1 bg-white"
                    aria-hidden
                  />
                  Let&rsquo;s
                </span>
                <span className="block">Explore</span>
                <span className="relative isolate block w-fit">
                  <span
                    className="absolute -inset-x-[0.25em] -inset-y-[0.08em] -z-10 -rotate-2 bg-[#EBD96B]"
                    aria-hidden
                  />
                  Unique
                </span>
                <span className="block">Clothes.</span>
              </h1>
              <p className="mt-[clamp(20px,3.6vw,68px)] text-[clamp(16px,1.65vw,32px)] tracking-[-0.03em]">
                Live for Influential and Innovative fashion!
              </p>
              <a
                href="#"
                className="mt-[clamp(20px,2.5vw,48px)] inline-flex rounded-md bg-black px-[1.4em] py-[0.6em] text-[clamp(16px,1.45vw,28px)] font-medium text-white hover:bg-black/80"
              >
                Shop Now
              </a>
            </div>
            <Img
              src="/work/fashion/hero.webp"
              alt="Laughing woman in a fluffy pink coat"
              preload
              className="h-full max-h-[480px] w-full object-cover object-top md:max-h-none md:self-end"
            />
          </div>
        </section>

        {/* Brands */}
        <div className="mt-10 bg-[#EBD96B] lg:mt-[3.3vw]">
          <ul className="mx-auto flex max-w-[1920px] flex-wrap items-center justify-center gap-x-10 gap-y-6 px-5 py-8 sm:justify-between lg:h-[9.6vw] lg:max-h-[185px] lg:px-[9.4vw] lg:py-0">
            {brands.map((b) => (
              <li key={b.alt}>
                <Img
                  src={b.src}
                  alt={b.alt}
                  className="h-[clamp(36px,3.9vw,75px)] w-auto"
                />
              </li>
            ))}
          </ul>
        </div>

        {/* New arrivals */}
        <section
          className={cn("mx-auto max-w-[1920px] pt-14 lg:pt-[3.8vw]", pad)}
        >
          <Title>New Arrivals</Title>
          <ul className="mt-8 grid gap-10 sm:grid-cols-3 sm:gap-[4.7vw] lg:mt-[5.4vw]">
            {arrivals.map((a) => (
              <li key={a.title}>
                <ExploreCard
                  title={a.title}
                  src={a.src}
                  aspect="aspect-[484/703]"
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Payday */}
        <section className="mt-16 bg-[linear-gradient(90deg,#FFEC63_0%,#FAE157_55%,#E8CB46_100%)] lg:mt-[9.9vw]">
          <div className="mx-auto grid max-w-[1920px] items-center md:grid-cols-[1fr_0.92fr]">
            <Img
              src="/work/fashion/payday.webp"
              alt="Smiling woman in a yellow top and denim shorts"
              className="order-2 h-auto w-full md:order-1"
            />
            <div className="order-1 px-6 pt-12 pb-4 md:order-2 md:py-10 md:pr-[5vw]">
              <h2 className="text-[clamp(44px,5.2vw,100px)] leading-[1.25] font-extrabold uppercase">
                <span className="relative isolate block w-fit">
                  <span
                    className="absolute -inset-x-[0.25em] -inset-y-[0.05em] -z-10 -rotate-[1.5deg] bg-white"
                    aria-hidden
                  />
                  Payday
                </span>
                <span className="block">Sale now</span>
              </h2>
              <p className="mt-[clamp(16px,2vw,40px)] max-w-[620px] text-[clamp(16px,1.65vw,32px)] leading-snug">
                Spend minimal $100 get 30% off voucher code for your next
                purchase
              </p>
              <p className="mt-[clamp(12px,1.3vw,24px)] text-[clamp(16px,1.65vw,32px)] leading-snug">
                <strong className="font-bold">1 June - 10 June 2021</strong>
                <br />
                *Terms &amp; Conditions apply
              </p>
              <a
                href="#"
                className="mt-[clamp(20px,2.4vw,46px)] inline-flex rounded-md bg-black px-[1.8em] py-[1em] text-[clamp(14px,1.45vw,28px)] font-medium text-white uppercase hover:bg-black/80"
              >
                Shop Now
              </a>
            </div>
          </div>
        </section>

        {/* Young's favourite */}
        <section
          className={cn("mx-auto max-w-[1920px] pt-16 lg:pt-[9.3vw]", pad)}
        >
          <Title swoosh="right-[0%] bottom-[-12%] w-[40%] h-[34%]">
            <span className="normal-case">Young&rsquo;s Favourite</span>
          </Title>
          <ul className="mt-8 grid gap-10 md:grid-cols-2 md:gap-[2.5vw] lg:mt-[5.5vw]">
            <li>
              <ExploreCard
                title="Trending on instagram"
                src="/work/fashion/fav-1.webp"
                aspect="aspect-[834/575]"
                big
              />
            </li>
            <li>
              <ExploreCard
                title="All Under $40"
                src="/work/fashion/fav-2.webp"
                aspect="aspect-[834/575]"
                big
              />
            </li>
          </ul>
        </section>

        {/* App */}
        <section className="mx-auto grid max-w-[1920px] items-center gap-10 px-5 pt-16 pb-16 sm:px-8 md:grid-cols-2 lg:px-[11.4vw] lg:pt-[8vw] lg:pb-[8vw]">
          <div>
            <h2 className="text-[clamp(26px,2.5vw,48px)] leading-[1.5] font-extrabold tracking-[0.1em] uppercase">
              Download app &amp;
              <br />
              get the voucher!
            </h2>
            <p className="mt-6 max-w-[420px] text-[clamp(16px,1.45vw,28px)] leading-snug text-[#7F7F7F] lg:mt-[3vw]">
              Get 30% off for first transaction using Rondovision mobile app for
              now.
            </p>
            <div className="mt-8 flex gap-[1.2vw] lg:mt-[3vw]">
              <a href="#" aria-label="Download on the App Store">
                <Img
                  src="/work/fashion/store-apple.webp"
                  alt=""
                  className="h-[clamp(44px,3.8vw,74px)] w-auto"
                />
              </a>
              <a href="#" aria-label="Get it on Google Play">
                <Img
                  src="/work/fashion/store-google.webp"
                  alt=""
                  className="h-[clamp(44px,3.8vw,74px)] w-auto"
                />
              </a>
            </div>
          </div>
          <PhoneMockup />
        </section>

        {/* Newsletter */}
        <section className="bg-[#E5C643] px-5 py-16 text-center text-white lg:py-[7.7vw]">
          <h2 className="mx-auto max-w-[1000px] text-[clamp(26px,3.3vw,64px)] leading-[1.1] font-extrabold uppercase">
            Join shopping community to get monthly promo
          </h2>
          <p className="mt-4 text-[clamp(16px,1.65vw,32px)] tracking-wide">
            Type your email down below and be young wild generation
          </p>
          <form className="mx-auto mt-8 flex max-w-[570px] items-center gap-2 rounded bg-white p-1.5 lg:mt-[2.5vw]">
            <label className="flex-1">
              <span className="sr-only">Email address</span>
              <input
                type="email"
                required
                placeholder="Add your email here"
                className="w-full bg-transparent px-3 text-[clamp(14px,1.05vw,20px)] text-black outline-none placeholder:text-[#7F7F7F]"
              />
            </label>
            <button className="rounded bg-black px-[1.6em] py-[0.6em] text-[clamp(14px,1.25vw,24px)] font-semibold hover:bg-black/80">
              SEND
            </button>
          </form>
        </section>
      </main>

      <footer className="bg-black pb-24 text-white">
        <div
          className={cn(
            "mx-auto grid max-w-[1920px] gap-10 pt-14 md:grid-cols-[1.8fr_1fr_1fr_1fr] lg:pt-[3.6vw]",
            pad
          )}
        >
          <div>
            <p className="text-[clamp(22px,1.9vw,36px)] font-extrabold">
              FASHION
            </p>
            <p className="mt-4 max-w-[400px] text-[clamp(14px,1.05vw,20px)] text-[#BFBFBF]">
              Complete your style with awesome clothes from us.
            </p>
            <div className="mt-8 flex gap-3">
              {[FacebookIcon, InstagramIcon, TwitterIcon, LinkedinIcon].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social link"
                    className="grid size-10 place-items-center rounded-lg bg-[#EBD96B] text-black hover:bg-white"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              )}
            </div>
          </div>
          {[
            {
              t: "Company",
              items: ["About", "Contact us", "Support", "Careers"],
            },
            {
              t: "Quick Link",
              items: [
                "Share Location",
                "Orders Tracking",
                "Size Guide",
                "FAQs",
              ],
            },
            { t: "Legal", items: ["Terms & conditions", "Privacy Policy"] },
          ].map((c) => (
            <div key={c.t}>
              <p className="text-[clamp(16px,1.05vw,20px)] font-medium">
                {c.t}
              </p>
              <ul className="mt-5 space-y-4 text-[clamp(14px,1.05vw,20px)] text-[#BFBFBF]">
                {c.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-[#EBD96B]">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
      <WorkNav slug="fashion" />
    </div>
  )
}
