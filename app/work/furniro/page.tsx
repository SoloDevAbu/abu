import type { Metadata } from "next"
import {
  ArrowLeftRight,
  Heart,
  Search,
  Share2,
  ShoppingCart,
  UserRound,
} from "lucide-react"

import { Img } from "@/components/work/img"
import { MenuToggle } from "@/components/work/menu-toggle"
import { WorkNav } from "@/components/work/work-nav"
import { poppins } from "@/lib/fonts/poppins"
import type { WorkAsset } from "@/lib/work-assets"
import { cn } from "@/lib/utils"

import { RoomsCarousel } from "./rooms-carousel"

export const metadata: Metadata = { title: "Furniro — Furniture storefront" }

const GOLD = "#B88E2F"
const links = ["Home", "Shop", "About", "Contact"]

type Product = {
  name: string
  note: string
  price: string
  was?: string
  badge?: { text: string; tone: "sale" | "new" }
  src: WorkAsset
}

const products: Product[] = [
  {
    name: "Syltherine",
    note: "Stylish cafe chair",
    price: "Rp 2.500.000",
    was: "Rp 3.500.000",
    badge: { text: "-30%", tone: "sale" },
    src: "/work/furniro/p-syltherine.webp",
  },
  {
    name: "Leviosa",
    note: "Stylish cafe chair",
    price: "Rp 2.500.000",
    src: "/work/furniro/g3.webp",
  },
  {
    name: "Lolito",
    note: "Luxury big sofa",
    price: "Rp 7.000.000",
    was: "Rp 14.000.000",
    badge: { text: "-50%", tone: "sale" },
    src: "/work/furniro/p-lolito.webp",
  },
  {
    name: "Respira",
    note: "Outdoor bar table and stool",
    price: "Rp 500.000",
    badge: { text: "New", tone: "new" },
    src: "/work/furniro/p-respira.webp",
  },
  {
    name: "Grifo",
    note: "Night lamp",
    price: "Rp 1.500.000",
    src: "/work/furniro/p-grifo.webp",
  },
  {
    name: "Muggo",
    note: "Small mug",
    price: "Rp 150.000",
    badge: { text: "New", tone: "new" },
    src: "/work/furniro/p-muggo.webp",
  },
  {
    name: "Pingky",
    note: "Cute bed set",
    price: "Rp 7.000.000",
    was: "Rp 14.000.000",
    badge: { text: "-50%", tone: "sale" },
    src: "/work/furniro/p-pingky.webp",
  },
  {
    name: "Potty",
    note: "Minimalist flower pot",
    price: "Rp 500.000",
    badge: { text: "New", tone: "new" },
    src: "/work/furniro/p-potty.webp",
  },
]

// Collage positions measured from the 1440 × 721 desktop frame.
const collage: {
  src: WorkAsset
  l: number
  t: number
  w: number
  h: number
  mobile?: boolean
}[] = [
  { src: "/work/furniro/g1.webp", l: 0, t: 0, w: 5.42, h: 52.8 },
  {
    src: "/work/furniro/g2.webp",
    l: 6.53,
    t: 9.7,
    w: 31.32,
    h: 43.1,
    mobile: true,
  },
  {
    src: "/work/furniro/g3.webp",
    l: 0,
    t: 55.2,
    w: 12.85,
    h: 44.8,
    mobile: true,
  },
  {
    src: "/work/furniro/g4.webp",
    l: 13.96,
    t: 55.2,
    w: 23.89,
    h: 33.4,
    mobile: true,
  },
  {
    src: "/work/furniro/g5.webp",
    l: 38.96,
    t: 21.6,
    w: 20.49,
    h: 54.2,
    mobile: true,
  },
  {
    src: "/work/furniro/g6.webp",
    l: 60.56,
    t: 13.7,
    w: 20.14,
    h: 48.1,
    mobile: true,
  },
  {
    src: "/work/furniro/g7.webp",
    l: 81.81,
    t: 1.9,
    w: 18.19,
    h: 59.9,
    mobile: true,
  },
  {
    src: "/work/furniro/g8.webp",
    l: 60.56,
    t: 64.2,
    w: 12.36,
    h: 33.4,
    mobile: true,
  },
  {
    src: "/work/furniro/g9.webp",
    l: 74.03,
    t: 64.2,
    w: 17.92,
    h: 27,
    mobile: true,
  },
]

function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "flex items-center gap-1.5 text-[28px] font-bold text-black sm:text-[34px]",
        className
      )}
    >
      <svg
        viewBox="0 0 50 32"
        className="h-6 w-9 sm:h-8 sm:w-12"
        fill="none"
        stroke={GOLD}
        strokeWidth="3"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M2 30 15 4l13 26" />
        <path d="M12 30 25 4l13 26" />
        <path d="M22 30l13-14 13 14" />
      </svg>
      Furniro
    </span>
  )
}

function Header() {
  const icons = [
    { label: "Account", Icon: UserRound },
    { label: "Search", Icon: Search },
    { label: "Wishlist", Icon: Heart },
    { label: "Cart", Icon: ShoppingCart },
  ]
  return (
    <header className="relative z-20 bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 md:h-[100px] lg:px-[54px]">
        <Logo />
        <nav className="hidden items-center gap-10 text-base font-medium lg:flex xl:gap-[75px]">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              className="transition-colors hover:text-[#B88E2F]"
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2 sm:gap-6 xl:gap-11">
          {icons.map(({ label, Icon }, i) => (
            <button
              key={label}
              aria-label={label}
              className={cn(
                "transition-colors hover:text-[#B88E2F]",
                i < 2 && "hidden sm:block"
              )}
            >
              <Icon className="size-6 sm:size-7" strokeWidth={1.8} />
            </button>
          ))}
          <MenuToggle
            className="lg:hidden"
            panelClassName="border-t border-[#E8E8E8] bg-white px-5 py-3"
          >
            <nav className="flex flex-col text-base font-medium">
              {links.map((l) => (
                <a
                  key={l}
                  href="#"
                  className="border-b border-[#F4F5F7] py-3 last:border-0"
                >
                  {l}
                </a>
              ))}
            </nav>
          </MenuToggle>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative bg-[#EFEFEF]">
      {/* xl+: full-bleed photo with the card laid exactly over its place in the frame */}
      <div className="relative mx-auto hidden aspect-[1440/716] max-w-[1920px] xl:block">
        <Img
          src="/work/furniro/hero.webp"
          alt=""
          preload
          className="absolute inset-0 size-full object-cover"
        />
      </div>
      {/* below xl: the clean left half of the photo */}
      <Img
        src="/work/furniro/hero-left.webp"
        alt=""
        preload
        className="h-[340px] w-full object-cover object-[30%_50%] sm:h-[480px] xl:hidden"
      />

      <div className="relative -mt-24 px-5 pb-10 sm:-mt-40 xl:absolute xl:inset-0 xl:mx-auto xl:mt-0 xl:max-w-[1920px] xl:p-0">
        <div className="rounded-[10px] bg-[#FFF3E3] px-6 py-9 sm:ml-auto sm:max-w-[560px] sm:px-10 sm:py-12 xl:absolute xl:top-[21.9%] xl:left-[51.25%] xl:min-h-[62%] xl:w-[44.8%] xl:max-w-none xl:px-[2.9%] xl:py-0 xl:pt-[4.1%] xl:pb-[2.5%]">
          <p className="text-base font-semibold tracking-[3px] text-[#333]">
            New Arrival
          </p>
          <h1 className="mt-1 text-[38px] leading-[1.15] font-bold text-[#B88E2F] sm:text-[52px] sm:leading-[65px]">
            Discover Our
            <br />
            New Collection
          </h1>
          <p className="mt-4 max-w-[540px] text-base leading-6 font-medium text-[#333] sm:text-lg">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis.
          </p>
          <a
            href="#products"
            className="mt-8 inline-flex h-14 w-full items-center justify-center bg-[#B88E2F] text-base font-bold text-white uppercase transition-colors hover:bg-[#9c7726] sm:h-[74px] sm:w-[222px] xl:mt-[8.2%]"
          >
            Buy Now
          </a>
        </div>
      </div>
    </section>
  )
}

function Range() {
  const items: { label: string; src: WorkAsset }[] = [
    { label: "Dining", src: "/work/furniro/range-dining.webp" },
    { label: "Living", src: "/work/furniro/range-living.webp" },
    { label: "Bedroom", src: "/work/furniro/range-bedroom.webp" },
  ]
  return (
    <section className="mx-auto max-w-[1183px] px-5 pt-14 md:pt-16">
      <div className="text-center">
        <h2 className="text-[28px] font-bold text-[#333] md:text-[32px]">
          Browse The Range
        </h2>
        <p className="mt-1 text-base text-[#666] md:text-xl">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>
      <ul className="mt-10 grid gap-8 sm:grid-cols-3 sm:gap-5 md:mt-16">
        {items.map((it) => (
          <li key={it.label}>
            <a href="#" className="group block">
              <div className="overflow-hidden rounded-[10px]">
                <Img
                  src={it.src}
                  alt={`${it.label} room`}
                  className="aspect-[381/480] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-6 text-center text-2xl font-semibold text-[#333]">
                {it.label}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function ProductCard({ p }: { p: Product }) {
  return (
    <li className="group @container relative overflow-hidden bg-[#F4F5F7]">
      <div className="relative">
        <Img
          src={p.src}
          alt={`${p.name}, ${p.note.toLowerCase()}`}
          className="aspect-[285/301] w-full object-cover"
        />
        {p.badge && (
          <span
            className={cn(
              "absolute top-[8.4cqw] right-[8.4cqw] grid size-[16.8cqw] place-items-center rounded-full text-[clamp(11px,5.6cqw,16px)] font-medium text-white",
              p.badge.tone === "sale" ? "bg-[#E97171]" : "bg-[#2EC1AC]"
            )}
          >
            {p.badge.text}
          </span>
        )}
      </div>
      <div className="px-3 pt-4 pb-6 sm:px-4 sm:pb-[30px]">
        <h3 className="text-lg font-semibold text-[#3A3A3A] sm:text-2xl">
          {p.name}
        </h3>
        <p className="mt-2 text-sm font-medium text-[#898989] sm:text-base">
          {p.note}
        </p>
        <p className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <span className="text-base font-semibold text-[#3A3A3A] sm:text-xl">
            {p.price}
          </span>
          {p.was && (
            <s className="text-sm text-[#B0B0B0] sm:text-base">{p.was}</s>
          )}
        </p>
      </div>

      {/* Hover / keyboard-focus actions */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-[#3A3A3A]/72 px-3 opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100">
        <button className="h-12 w-full max-w-[202px] bg-white text-base font-semibold text-[#B88E2F] transition-colors hover:bg-[#B88E2F] hover:text-white">
          Add to cart
        </button>
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-semibold text-white sm:text-base">
          <button className="flex items-center gap-1 hover:text-[#FFF3E3]">
            <Share2 className="size-4" /> Share
          </button>
          <button className="flex items-center gap-1 hover:text-[#FFF3E3]">
            <ArrowLeftRight className="size-4" /> Compare
          </button>
          <button className="flex items-center gap-1 hover:text-[#FFF3E3]">
            <Heart className="size-4" /> Like
          </button>
        </div>
      </div>
    </li>
  )
}

function Products() {
  return (
    <section
      id="products"
      className="mx-auto max-w-[1236px] px-5 pt-14 pb-16 md:pt-[56px] md:pb-[69px]"
    >
      <h2 className="text-center text-[32px] font-bold text-[#3A3A3A] md:text-[40px]">
        Our Products
      </h2>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4">
        {products.map((p) => (
          <ProductCard key={p.name} p={p} />
        ))}
      </ul>
      <div className="mt-8 text-center">
        <button className="h-12 w-[245px] border border-[#B88E2F] text-base font-semibold text-[#B88E2F] transition-colors hover:bg-[#B88E2F] hover:text-white">
          Show More
        </button>
      </div>
    </section>
  )
}

function Inspiration() {
  return (
    <section className="overflow-hidden bg-[#FCF8F3]">
      <div className="mx-auto grid max-w-[1440px] items-center gap-10 py-12 pl-5 lg:grid-cols-[422px_1fr] lg:gap-[42px] lg:py-11 lg:pl-[100px]">
        <div className="pr-5 lg:pr-0">
          <h2 className="text-[32px] leading-tight font-bold text-[#3A3A3A] md:text-[40px]">
            50+ Beautiful rooms inspiration
          </h2>
          <p className="mt-2 max-w-[368px] text-base font-medium text-[#616161]">
            Our designer already made a lot of beautiful prototipe of rooms that
            inspire you
          </p>
          <a
            href="#"
            className="mt-6 inline-flex h-12 w-44 items-center justify-center bg-[#B88E2F] text-base font-semibold text-white transition-colors hover:bg-[#9c7726]"
          >
            Explore More
          </a>
        </div>
        <RoomsCarousel />
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="overflow-hidden pt-14 pb-12 lg:pt-[67px] lg:pb-[50px]">
      <div className="text-center">
        <p className="text-lg font-semibold text-[#616161] md:text-xl">
          Share your setup with
        </p>
        <h2 className="text-[32px] font-bold text-[#3A3A3A] md:text-[40px]">
          #FuniroFurniture
        </h2>
      </div>

      {/* Desktop: the staggered collage from the design, positioned proportionally */}
      <div className="relative mx-auto mt-4 hidden aspect-[1440/721] max-w-[1440px] lg:block">
        {collage.map((c) => (
          <Img
            key={c.src}
            src={c.src}
            alt="Customer room setup"
            className="absolute object-cover"
            style={{
              left: `${c.l}%`,
              top: `${c.t}%`,
              width: `${c.w}%`,
              height: `${c.h}%`,
            }}
          />
        ))}
      </div>

      {/* Mobile & tablet: simple masonry */}
      <div className="mt-8 columns-2 gap-3 px-5 sm:columns-3 lg:hidden">
        {collage
          .filter((c) => c.mobile)
          .map((c) => (
            <Img
              key={c.src}
              src={c.src}
              alt="Customer room setup"
              className="mb-3 w-full break-inside-avoid"
            />
          ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-[#D9D9D9]">
      <div className="mx-auto max-w-[1440px] px-5 pt-12 pb-9 lg:px-[100px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.75fr_1fr_1fr_1.4fr]">
          <div>
            <p className="text-2xl font-bold text-black">Funiro.</p>
            <address className="mt-10 max-w-[285px] text-base text-[#9F9F9F] not-italic lg:mt-[50px]">
              400 University Drive Suite 200 Coral Gables,
              <br />
              FL 33134 USA
            </address>
          </div>
          {[
            { title: "Links", items: ["Home", "Shop", "About", "Contact"] },
            {
              title: "Help",
              items: ["Payment Options", "Returns", "Privacy Policies"],
            },
          ].map((col) => (
            <div key={col.title}>
              <p className="text-base font-medium text-[#9F9F9F]">
                {col.title}
              </p>
              <ul className="mt-8 space-y-6 text-base font-medium text-black lg:mt-[55px] lg:space-y-[46px]">
                {col.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="hover:text-[#B88E2F]">
                      {i}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-base font-medium text-[#9F9F9F]">Newsletter</p>
            <form className="mt-8 flex items-end gap-3 lg:mt-[55px]">
              <label className="flex-1">
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  required
                  placeholder="Enter Your Email Address"
                  className="w-full border-b border-black pb-1 text-sm outline-none placeholder:text-[#9F9F9F] focus:border-[#B88E2F]"
                />
              </label>
              <button className="border-b border-black pb-1 text-sm font-medium uppercase hover:text-[#B88E2F]">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <p className="mt-12 border-t border-[#D9D9D9] pt-9 text-base text-black">
          2023 furino. All rights reverved
        </p>
      </div>
    </footer>
  )
}

export default function FurniroPage() {
  return (
    <div
      className={cn(
        poppins.variable,
        "min-h-svh bg-white pb-16 font-poppins text-black"
      )}
    >
      <Header />
      <main>
        <Hero />
        <Range />
        <Products />
        <Inspiration />
        <Gallery />
      </main>
      <Footer />
      <WorkNav slug="furniro" />
    </div>
  )
}
