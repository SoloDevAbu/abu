"use client"

import { useEffect, useState } from "react"
import {
  Bell,
  ChartColumn,
  ChartLine,
  ChartPie,
  ChevronDown,
  LogOut,
  Menu,
  MessageSquareMore,
  Search,
  Settings,
  ShoppingBag,
  ShoppingCart,
  X,
} from "lucide-react"

import { Img } from "@/components/work/img"
import { cn } from "@/lib/utils"

const nav = [
  { label: "Dashboard", Icon: ChartPie },
  { label: "Leaderboard", Icon: ChartColumn },
  { label: "Order", Icon: ShoppingCart },
  { label: "Products", Icon: ShoppingBag },
  { label: "Sales Report", Icon: ChartLine },
  { label: "Messages", Icon: MessageSquareMore },
  { label: "Settings", Icon: Settings },
  { label: "Sign Out", Icon: LogOut },
]

function Logo() {
  return (
    <div className="flex items-center gap-4">
      <span className="grid size-12 place-items-center rounded-lg bg-[#5D5FEF] text-white 2xl:size-14">
        <svg
          viewBox="0 0 24 24"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M9 7.5 6.2 10.3a3 3 0 0 0 4.2 4.2" />
          <path d="M15 16.5l2.8-2.8a3 3 0 0 0-4.2-4.2" />
          <path d="M9.5 9.5 14.5 14.5" />
        </svg>
      </span>
      <span className="text-[26px] font-semibold text-[#151D48] 2xl:text-[30px]">
        Dabang
      </span>
    </div>
  )
}

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("Dashboard")

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  return (
    <>
      {/* Sidebar: fixed on xl, off-canvas drawer below */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-[#151D48]/30 backdrop-blur-[2px] transition-opacity xl:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={() => setOpen(false)}
        aria-hidden
      />
      <aside
        id="dabang-sidebar"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col overflow-y-auto bg-white px-6 py-8 transition-transform duration-300 xl:w-[260px] xl:translate-x-0 2xl:w-[345px] 2xl:px-11 2xl:py-12",
          open ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            className="grid size-9 place-items-center rounded-lg text-[#737791] hover:bg-[#F5F5F5] xl:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-12 space-y-2 2xl:mt-14 2xl:space-y-4">
          {nav.map(({ label, Icon }) => {
            const isActive = active === label
            return (
              <button
                key={label}
                onClick={() => {
                  setActive(label)
                  setOpen(false)
                }}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "flex h-14 w-full items-center gap-6 rounded-2xl px-6 text-left text-[17px] transition-colors 2xl:h-16 2xl:text-lg",
                  isActive
                    ? "bg-[#5D5FEF] font-semibold text-white shadow-[0_20px_50px_rgba(55,69,87,0.1)]"
                    : "text-[#737791] hover:bg-[#F5F5FF] hover:text-[#5D5FEF]"
                )}
              >
                <Icon
                  className="size-6 shrink-0"
                  strokeWidth={isActive ? 2.2 : 1.6}
                />
                {label}
              </button>
            )
          })}
        </nav>

        <div className="relative mt-auto overflow-hidden rounded-[20px] bg-[#5D5FEF] px-6 pt-8 pb-6 text-center text-white">
          <span
            className="absolute -top-16 -right-10 size-44 rounded-full bg-white/8"
            aria-hidden
          />
          <span
            className="absolute -bottom-20 -left-16 size-44 rounded-full bg-white/8"
            aria-hidden
          />
          <span className="relative mx-auto grid size-12 place-items-center rounded-xl bg-white text-[#5D5FEF]">
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M9 7.5 6.2 10.3a3 3 0 0 0 4.2 4.2" />
              <path d="M15 16.5l2.8-2.8a3 3 0 0 0-4.2-4.2" />
            </svg>
          </span>
          <p className="relative mt-4 text-xl font-semibold">Dabang Pro</p>
          <p className="relative mt-2 text-xs leading-5 text-white/90">
            Get access to all
            <br />
            features on tetumbas
          </p>
          <button className="relative mt-5 h-10 w-full max-w-[136px] rounded-lg bg-white text-base font-semibold text-[#5D5FEF] transition-transform hover:scale-[1.03]">
            Get Pro
          </button>
        </div>
      </aside>

      <div className="xl:pl-[260px] 2xl:pl-[345px]">
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-4 sm:px-6 2xl:gap-8 2xl:px-10 2xl:py-7">
            <button
              className="-ml-1 grid size-10 place-items-center rounded-lg text-[#151D48] hover:bg-[#F5F5F5] xl:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="dabang-sidebar"
            >
              <Menu className="size-6" />
            </button>
            <h1 className="text-2xl font-semibold text-[#151D48] 2xl:text-4xl">
              Dashboard
            </h1>

            <label className="ml-auto hidden h-12 flex-1 items-center gap-3 rounded-2xl bg-[#F9FAFB] px-5 md:flex md:max-w-[420px] 2xl:ml-24 2xl:h-[60px] 2xl:max-w-[513px] 2xl:gap-4 2xl:px-6">
              <Search
                className="size-5 text-[#5D5FEF] 2xl:size-6"
                strokeWidth={2.4}
              />
              <input
                type="search"
                placeholder="Search here..."
                className="w-full bg-transparent text-base text-[#151D48] outline-none placeholder:text-[#737791] 2xl:text-lg"
              />
            </label>

            <button
              className="hidden items-center gap-3 px-2 text-[#374557] lg:flex 2xl:ml-auto"
              aria-label="Language: English (US)"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-6 overflow-hidden rounded-full"
                aria-hidden
              >
                <rect width="24" height="24" fill="#fff" />
                {[0, 2, 4, 6, 8, 10, 12].map((i) => (
                  <rect
                    key={i}
                    y={i * 1.85}
                    width="24"
                    height="0.95"
                    fill="#D80027"
                  />
                ))}
                <rect width="11" height="11" fill="#0052B4" />
              </svg>
              <span className="text-lg font-semibold">Eng (US)</span>
              <ChevronDown className="size-4 text-[#A0A0A0]" />
            </button>

            <button
              className="relative ml-auto grid size-10 place-items-center rounded-lg bg-[#FFFAF1] text-[#FFA412] md:ml-0 2xl:ml-4 2xl:size-12"
              aria-label="Notifications"
            >
              <Bell className="size-5 2xl:size-6" />
              <span className="absolute top-2 right-2.5 size-2 rounded-full bg-[#FF5B5B] ring-2 ring-[#FFFAF1]" />
            </button>

            <button className="flex items-center gap-4 2xl:ml-4">
              <Img
                src="/work/dabang/avatar.webp"
                alt="Musfiq"
                className="size-10 rounded-xl object-cover 2xl:size-[60px] 2xl:rounded-2xl"
              />
              <span className="hidden text-left sm:block">
                <span className="block text-base font-medium text-[#151D48]">
                  Musfiq
                </span>
                <span className="block text-sm text-[#737791]">Admin</span>
              </span>
              <ChevronDown className="hidden size-4 text-[#151D48] sm:block 2xl:ml-8" />
            </button>
          </div>
          <div className="px-4 pb-4 md:hidden">
            <label className="flex h-11 items-center gap-3 rounded-2xl bg-[#F9FAFB] px-4">
              <Search className="size-5 text-[#5D5FEF]" strokeWidth={2.4} />
              <input
                type="search"
                placeholder="Search here..."
                className="w-full bg-transparent text-[15px] text-[#151D48] outline-none placeholder:text-[#737791]"
              />
            </label>
          </div>
        </header>
        {children}
      </div>
    </>
  )
}
