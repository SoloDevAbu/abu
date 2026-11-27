import type { Metadata } from "next"
import { useId } from "react"
import {
  ChevronDown,
  CircleCheck,
  CircleUserRound,
  Mail,
  Search,
  ShoppingCart,
} from "lucide-react"

import {
  FacebookIcon,
  GithubIcon,
  InstagramIcon,
  TwitterIcon,
} from "@/components/brand-icons"
import { Img } from "@/components/work/img"
import { MenuToggle } from "@/components/work/menu-toggle"
import { WorkNav } from "@/components/work/work-nav"
import { archivo, jakarta } from "@/lib/fonts/shopco"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

import { PromoBar, ReviewRail } from "./interactive"

export const metadata: Metadata = { title: "Shop.co — Fashion e-commerce" }

/** The design's display face is an extra-wide heavy grotesk; Archivo at 125% width stands in. */
const display =
  "font-archivo font-extrabold [font-stretch:125%] uppercase tracking-[-0.01em]"

type Product = {
  name: string
  rating: number
  price: number
  was?: number
  src: WorkAsset
}

const newArrivals: Product[] = [
  {
    name: "T-shirt with Tape Details",
    rating: 4.5,
    price: 120,
    src: "/work/shopco/new-1.webp",
  },
  {
    name: "Skinny Fit Jeans",
    rating: 3.5,
    price: 240,
    was: 260,
    src: "/work/shopco/new-2.webp",
  },
  {
    name: "Checkered Shirt",
    rating: 4.5,
    price: 180,
    src: "/work/shopco/new-3.webp",
  },
  {
    name: "Sleeve Striped T-shirt",
    rating: 4.5,
    price: 130,
    was: 160,
    src: "/work/shopco/new-4.webp",
  },
]

const topSelling: Product[] = [
  {
    name: "Vertical Striped Shirt",
    rating: 5,
    price: 212,
    was: 232,
    src: "/work/shopco/top-1.webp",
  },
  {
    name: "Courage Graphic T-shirt",
    rating: 4,
    price: 145,
    src: "/work/shopco/top-2.webp",
  },
  {
    name: "Loose Fit Bermuda Shorts",
    rating: 3,
    price: 80,
    src: "/work/shopco/top-3.webp",
  },
  {
    name: "Faded Skinny Jeans",
    rating: 4.5,
    price: 210,
    src: "/work/shopco/top-4.webp",
  },
]

const reviews = [
  {
    name: "Sarah M.",
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    name: "Alex K.",
    text: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    name: "James L.",
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
  },
  {
    name: "Mooen",
    text: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
  },
  {
    name: "Priya R.",
    text: "Ordering was effortless and the fit guide was spot on. Everything arrived quickly and looked even better than the photos.",
  },
]

function Stars({ rating, className }: { rating: number; className?: string }) {
  const id = useId()
  return (
    <span
      className={cn("flex gap-1", className)}
      role="img"
      aria-label={`Rated ${rating} out of 5`}
    >
      {[0, 1, 2, 3, 4].map((i) => {
        const fill = Math.max(0, Math.min(1, rating - i))
        if (fill === 0) return null
        return (
          <svg
            key={i}
            viewBox="0 0 20 19"
            className="h-[1em] w-[1.05em]"
            aria-hidden
          >
            <defs>
              <clipPath id={`${id}-${i}`}>
                <rect width={20 * fill} height="19" />
              </clipPath>
            </defs>
            <path
              clipPath={`url(#${id}-${i})`}
              fill="#FFC633"
              d="M10 0l2.94 5.96 6.57.95-4.76 4.64 1.12 6.55L10 15.01l-5.87 3.09 1.12-6.55L.49 6.91l6.57-.95L10 0Z"
            />
          </svg>
        )
      })}
    </span>
  )
}

function ProductCard({ p }: { p: Product }) {
  const off = p.was ? Math.round(((p.was - p.price) / p.was) * 100) : 0
  return (
    <li className="w-[198px] shrink-0 snap-start sm:w-auto">
      <a href="#" className="group block">
        <div className="overflow-hidden rounded-[13px] bg-[#F0EEED] sm:rounded-[20px]">
          <Img
            src={p.src}
            alt={p.name}
            className="aspect-[295/298] w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <h3 className="mt-3 text-base font-bold sm:mt-4 sm:text-xl">
          {p.name}
        </h3>
        <div className="mt-1 flex items-center gap-3 text-sm sm:mt-2 sm:text-[18px]">
          <Stars rating={p.rating} />
          <span className="text-xs text-black sm:text-sm">
            {p.rating.toFixed(1)}/<span className="text-black/60">5</span>
          </span>
        </div>
        <p className="mt-1 flex items-center gap-2.5 text-xl font-bold sm:mt-2 sm:text-2xl">
          ${p.price}
          {p.was && (
            <>
              <s className="text-black/40">${p.was}</s>
              <span className="rounded-full bg-[#FF3333]/10 px-3.5 py-1.5 text-[10px] font-medium text-[#FF3333] sm:text-xs">
                -{off}%
              </span>
            </>
          )}
        </p>
      </a>
    </li>
  )
}

function ProductRow({ title, items }: { title: string; items: Product[] }) {
  return (
    <section className="pt-12 pb-10 sm:pt-[72px] sm:pb-16">
      <h2 className={cn(display, "text-center text-[32px] sm:text-5xl")}>
        {title}
      </h2>
      <ul className="mt-8 no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 sm:mx-auto sm:mt-14 sm:grid sm:max-w-[1272px] sm:grid-cols-2 sm:gap-5 sm:overflow-visible lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.name} p={p} />
        ))}
      </ul>
      <div className="mt-6 px-4 text-center sm:mt-9">
        <a
          href="#"
          className="inline-flex h-[52px] w-full items-center justify-center rounded-full border border-black/10 text-base font-medium transition-colors hover:bg-black hover:text-white sm:w-[218px]"
        >
          View All
        </a>
      </div>
    </section>
  )
}

const styles: { label: string; src: WorkAsset; span: string }[] = [
  {
    label: "Casual",
    src: "/work/shopco/style-casual.webp",
    span: "md:col-span-2",
  },
  {
    label: "Formal",
    src: "/work/shopco/style-formal.webp",
    span: "md:col-span-3",
  },
  {
    label: "Party",
    src: "/work/shopco/style-party.webp",
    span: "md:col-span-3",
  },
  { label: "Gym", src: "/work/shopco/style-gym.webp", span: "md:col-span-2" },
]

const brands: { src: WorkAsset; alt: string }[] = [
  { src: "/work/shopco/brand-versace.webp", alt: "Versace" },
  { src: "/work/shopco/brand-zara.webp", alt: "Zara" },
  { src: "/work/shopco/brand-gucci.webp", alt: "Gucci" },
  { src: "/work/shopco/brand-prada.webp", alt: "Prada" },
  { src: "/work/shopco/brand-ck.webp", alt: "Calvin Klein" },
]

const footerCols = [
  { title: "Company", items: ["About", "Features", "Works", "Career"] },
  {
    title: "Help",
    items: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    items: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "Resources",
    items: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
]

export default function ShopcoPage() {
  return (
    <div
      className={cn(
        archivo.variable,
        jakarta.variable,
        "min-h-svh bg-white font-jakarta text-black"
      )}
    >
      <PromoBar />

      {/* Nav */}
      <header className="relative">
        <div className="mx-auto flex h-16 max-w-[1272px] items-center gap-4 px-4 sm:h-24 lg:gap-10">
          <MenuToggle
            className="lg:hidden"
            panelClassName="bg-white px-4 pb-4 pt-2"
          >
            <nav className="flex flex-col text-base">
              {["Shop", "On Sale", "New Arrivals", "Brands"].map((l) => (
                <a key={l} href="#" className="border-b border-black/10 py-3">
                  {l}
                </a>
              ))}
            </nav>
          </MenuToggle>
          <a
            href="#"
            className={cn(
              display,
              "-ml-1 text-[25px] leading-none sm:text-[32px] lg:ml-0"
            )}
          >
            Shop.co
          </a>
          <nav className="hidden items-center gap-6 text-base lg:flex">
            <a href="#" className="flex items-center gap-1 hover:underline">
              Shop <ChevronDown className="size-4" />
            </a>
            <a href="#" className="hover:underline">
              On Sale
            </a>
            <a href="#" className="hover:underline">
              New Arrivals
            </a>
            <a href="#" className="hover:underline">
              Brands
            </a>
          </nav>
          <label className="hidden h-12 flex-1 items-center gap-3 rounded-full bg-[#F0F0F0] px-4 md:flex">
            <Search className="size-5 text-black/40" />
            <input
              type="search"
              placeholder="Search for products..."
              className="w-full bg-transparent text-base outline-none placeholder:text-black/40"
            />
          </label>
          <div className="ml-auto flex items-center gap-3.5 md:ml-0">
            <button aria-label="Search" className="md:hidden">
              <Search className="size-6" />
            </button>
            <button aria-label="Cart">
              <ShoppingCart className="size-6" />
            </button>
            <button aria-label="Account">
              <CircleUserRound className="size-6" />
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-[#F2F0F1]">
          <div className="mx-auto grid max-w-[1440px] lg:min-h-[663px] lg:grid-cols-[1fr_440px] xl:grid-cols-[1fr_620px]">
            <div className="px-4 pt-10 lg:pt-[103px] lg:pl-[100px]">
              <h1
                className={cn(
                  display,
                  "text-4xl leading-[34px] sm:text-[56px] sm:leading-[58px] lg:text-[46px] lg:leading-[48px] xl:text-[64px] xl:leading-[64px]"
                )}
              >
                Find clothes that matches your style
              </h1>
              <p className="mt-5 max-w-[545px] text-sm leading-5 text-black/60 sm:mt-8 sm:text-base sm:leading-[22px]">
                Browse through our diverse range of meticulously crafted
                garments, designed to bring out your individuality and cater to
                your sense of style.
              </p>
              <a
                href="#"
                className="mt-6 inline-flex h-[52px] w-full items-center justify-center rounded-full bg-black text-base font-medium text-white transition-colors hover:bg-black/80 sm:mt-8 sm:w-[210px]"
              >
                Shop Now
              </a>
              <dl className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3 sm:mt-12 sm:justify-start sm:gap-0">
                {[
                  ["200+", "International Brands"],
                  ["2,000+", "High-Quality Products"],
                  ["30,000+", "Happy Customers"],
                ].map(([n, l], i) => (
                  <div
                    key={l}
                    className={cn(
                      "flex flex-col-reverse text-center sm:text-left",
                      i > 0 && "sm:ml-8 sm:border-l sm:border-black/10 sm:pl-8"
                    )}
                  >
                    <dt className="text-xs text-black/60 sm:text-base">{l}</dt>
                    <dd className="text-2xl font-bold sm:text-[40px]">{n}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Img
              src="/work/shopco/hero.webp"
              alt="A couple in denim jackets and hoodies"
              preload
              className="mt-6 h-[448px] w-full object-cover object-top lg:mt-0 lg:h-full"
            />
          </div>
        </section>

        {/* Brands */}
        <div className="bg-black">
          <ul className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-8 gap-y-5 px-4 py-10 sm:justify-between sm:px-[100px] lg:h-[122px] lg:py-0">
            {brands.map((b) => (
              <li key={b.alt}>
                <Img
                  src={b.src}
                  alt={b.alt}
                  className="h-6 w-auto sm:h-[34px] lg:h-[55px]"
                />
              </li>
            ))}
          </ul>
        </div>

        <ProductRow title="New Arrivals" items={newArrivals} />
        <hr className="mx-4 max-w-[1240px] border-black/10 sm:mx-auto" />
        <ProductRow title="Top Selling" items={topSelling} />

        {/* Dress styles */}
        <section className="px-4 pt-4 sm:pt-10">
          <div className="mx-auto max-w-[1240px] rounded-[20px] bg-[#F0F0F0] px-6 py-10 sm:rounded-[40px] sm:px-16 sm:py-[70px]">
            <h2
              className={cn(
                display,
                "text-center text-[32px] leading-9 sm:text-5xl"
              )}
            >
              Browse by dress style
            </h2>
            <ul className="mt-7 grid gap-4 sm:mt-16 sm:gap-5 md:grid-cols-5">
              {styles.map((s) => (
                <li key={s.label} className={s.span}>
                  <a
                    href="#"
                    className="group relative block h-[190px] overflow-hidden rounded-[20px] bg-white sm:h-[289px]"
                  >
                    <Img
                      src={s.src}
                      alt=""
                      className="absolute inset-0 size-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-4 left-6 text-2xl font-bold sm:top-[25px] sm:left-9 sm:text-4xl">
                      {s.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Reviews */}
        <section className="pt-12 pb-10 sm:pt-20 sm:pb-20">
          <ReviewRail
            title={
              <h2 className={cn(display, "text-[32px] leading-9 sm:text-5xl")}>
                Our happy customers
              </h2>
            }
          >
            {reviews.map((r) => (
              <li
                key={r.name}
                className="w-[85vw] max-w-[400px] shrink-0 snap-start rounded-[20px] border border-black/10 px-6 py-6 sm:px-8 sm:py-7"
              >
                <Stars rating={5} className="text-[22px]" />
                <p className="mt-4 flex items-center gap-1 text-xl font-bold">
                  {r.name}{" "}
                  <CircleCheck className="size-6 fill-[#01AB31] text-white" />
                </p>
                <p className="mt-3 text-base leading-[22px] text-black/60">
                  &ldquo;{r.text}&rdquo;
                </p>
              </li>
            ))}
          </ReviewRail>
        </section>
      </main>

      {/* Newsletter + footer */}
      <footer className="relative">
        <div
          className="absolute inset-x-0 top-1/2 bottom-0 bg-[#F0F0F0]"
          aria-hidden
        />
        <div className="relative mx-4 max-w-[1240px] rounded-[20px] bg-black px-6 py-8 text-white sm:mx-auto sm:px-16 sm:py-9 lg:mx-auto lg:flex lg:items-center lg:justify-between">
          <h2
            className={cn(
              display,
              "max-w-[551px] text-[32px] leading-[35px] sm:text-[40px] sm:leading-[45px]"
            )}
          >
            Stay upto date about our latest offers
          </h2>
          <form className="mt-8 flex w-full flex-col gap-3.5 lg:mt-0 lg:w-[349px]">
            <label className="flex h-12 items-center gap-3 rounded-full bg-white px-4 text-black">
              <Mail className="size-5 text-black/40" />
              <span className="sr-only">Email address</span>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                className="w-full bg-transparent text-base outline-none placeholder:text-black/40"
              />
            </label>
            <button className="h-12 rounded-full bg-white text-base font-medium text-black transition-colors hover:bg-white/85">
              Subscribe to Newsletter
            </button>
          </form>
        </div>
      </footer>
      <div className="bg-[#F0F0F0] pb-24">
        <div className="mx-auto max-w-[1272px] px-4 pt-12 sm:pt-[50px]">
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-b border-black/10 pb-10 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] lg:pb-[50px]">
            <div className="col-span-2 lg:col-span-1">
              <p className={cn(display, "text-[28px] sm:text-[33px]")}>
                Shop.co
              </p>
              <p className="mt-4 max-w-[248px] text-sm leading-[22px] text-black/60 sm:mt-6">
                We have clothes that suits your style and which you&apos;re
                proud to wear. From women to men.
              </p>
              <div className="mt-6 flex gap-3 sm:mt-9">
                {[TwitterIcon, FacebookIcon, InstagramIcon, GithubIcon].map(
                  (Icon, i) => (
                    <a
                      key={i}
                      href="#"
                      aria-label="Social link"
                      className={cn(
                        "grid size-7 place-items-center rounded-full border border-black/20 transition-colors hover:bg-black hover:text-white",
                        i === 1 ? "bg-black text-white" : "bg-white"
                      )}
                    >
                      <Icon className="size-3.5" />
                    </a>
                  )
                )}
              </div>
            </div>
            {footerCols.map((c) => (
              <div key={c.title}>
                <p className="text-sm font-medium tracking-[3px] uppercase sm:text-base">
                  {c.title}
                </p>
                <ul className="mt-4 space-y-4 text-sm text-black/60 sm:mt-[26px] sm:text-base">
                  {c.items.map((i) => (
                    <li key={i}>
                      <a href="#" className="hover:text-black">
                        {i}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center gap-4 py-5 sm:flex-row sm:justify-between">
            <p className="text-sm text-black/60">
              Shop.co © 2000-2023, All Rights Reserved
            </p>
            <Img
              src="/work/shopco/payments.webp"
              alt="Visa, Mastercard, PayPal, Apple Pay and Google Pay accepted"
              className="h-[30px] w-auto sm:h-[37px]"
            />
          </div>
        </div>
      </div>
      <WorkNav slug="shopco" />
    </div>
  )
}
