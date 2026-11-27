import type { Metadata } from "next"
import {
  ChartColumn,
  FileText,
  ShoppingBag,
  Tag,
  Upload,
  UserPlus,
} from "lucide-react"

import { Img } from "@/components/work/img"
import { WorkNav } from "@/components/work/work-nav"
import { poppins } from "@/lib/fonts/poppins"
import { cn } from "@/lib/utils"

import {
  CustomerSatisfaction,
  TargetVsReality,
  TotalRevenue,
  VisitorInsights,
  VolumeVsService,
} from "./charts"
import { DashboardShell } from "./shell"

export const metadata: Metadata = { title: "Dabang — Sales dashboard" }

const stats = [
  {
    value: "$1k",
    label: "Total Sales",
    delta: "+8% from yesterday",
    bg: "#FFE2E5",
    icon: "#FA5A7D",
    Icon: ChartColumn,
  },
  {
    value: "300",
    label: "Total Order",
    delta: "+5% from yesterday",
    bg: "#FFF4DE",
    icon: "#FF947A",
    Icon: FileText,
  },
  {
    value: "5",
    label: "Product Sold",
    delta: "+1.2% from yesterday",
    bg: "#DCFCE7",
    icon: "#3CD856",
    Icon: Tag,
  },
  {
    value: "8",
    label: "New Customers",
    delta: "+0.5% from yesterday",
    bg: "#F3E8FF",
    icon: "#BF83FF",
    Icon: UserPlus,
  },
]

const products = [
  {
    name: "Home Decor Range",
    popularity: 78,
    sales: 45,
    color: "#0095FF",
    track: "#CDE7FF",
    badge: "#F0F9FF",
  },
  {
    name: "Disney Princess Pink Bag 18'",
    popularity: 62,
    sales: 29,
    color: "#00E096",
    track: "#8CFAC7",
    badge: "#F0FDF4",
  },
  {
    name: "Bathroom Essentials",
    popularity: 51,
    sales: 18,
    color: "#884DFF",
    track: "#C5A8FF",
    badge: "#FBF1FF",
  },
  {
    name: "Apple Smartwatches",
    popularity: 29,
    sales: 25,
    color: "#FF8F0D",
    track: "#FFD5A4",
    badge: "#FEF6E6",
  },
]

function Card({
  title,
  className,
  children,
  action,
}: {
  title: string
  className?: string
  children: React.ReactNode
  action?: React.ReactNode
}) {
  return (
    <section
      className={cn(
        "rounded-[20px] bg-white p-5 shadow-[0_4px_20px_rgba(238,238,238,0.5)] sm:p-6 3xl:p-8",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold text-[#05004E] 3xl:text-xl">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  )
}

export default function DabangPage() {
  return (
    <div
      className={cn(
        poppins.variable,
        "min-h-svh bg-[#FAFBFC] pb-24 font-poppins"
      )}
    >
      <DashboardShell>
        <main className="grid grid-cols-12 gap-4 p-4 sm:gap-6 sm:p-6 3xl:gap-8 3xl:p-8">
          <Card
            title="Today's Sales"
            className="col-span-12 xl:col-span-7"
            action={
              <button className="flex h-10 items-center gap-2 rounded-lg border border-[#C3D3E2] px-4 text-sm text-[#0F3659] transition-colors hover:bg-[#F5F8FB]">
                <Upload className="size-4" /> Export
              </button>
            }
          >
            <p className="-mt-2 text-sm text-[#737791] 3xl:text-base">
              Sales Summary
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 xl:gap-2.5 2xl:gap-3 3xl:mt-10 3xl:gap-8">
              {stats.map(({ value, label, delta, bg, icon, Icon }) => (
                <li
                  key={label}
                  className="rounded-2xl p-4 xl:px-3 2xl:px-4 3xl:p-5"
                  style={{ backgroundColor: bg }}
                >
                  <span
                    className="grid size-10 place-items-center rounded-full text-white"
                    style={{ backgroundColor: icon }}
                  >
                    <Icon className="size-5" />
                  </span>
                  <p className="mt-4 text-2xl font-semibold text-[#151D48]">
                    {value}
                  </p>
                  <p className="mt-1 text-sm font-medium whitespace-nowrap text-[#425166] xl:text-[13px] 2xl:text-sm 3xl:text-base">
                    {label}
                  </p>
                  <p className="mt-2 text-[11px] font-medium text-[#4079ED] 3xl:text-xs">
                    {delta}
                  </p>
                </li>
              ))}
            </ul>
          </Card>

          <Card
            title="Visitor Insights"
            className="col-span-12 md:col-span-6 xl:col-span-5"
          >
            <div className="mt-6">
              <VisitorInsights />
            </div>
          </Card>

          <Card
            title="Total Revenue"
            className="col-span-12 md:col-span-6 xl:col-span-5"
          >
            <div className="mt-6">
              <TotalRevenue />
            </div>
          </Card>

          <Card
            title="Customer Satisfaction"
            className="col-span-12 md:col-span-6 xl:col-span-4"
          >
            <div className="mt-6">
              <CustomerSatisfaction />
            </div>
          </Card>

          <Card
            title="Target vs Reality"
            className="col-span-12 md:col-span-6 xl:col-span-3"
          >
            <div className="mt-6">
              <TargetVsReality />
            </div>
            <ul className="mt-5 space-y-4">
              {[
                {
                  label: "Reality Sales",
                  sub: "Global",
                  value: "8,823",
                  color: "#27AE60",
                  bg: "#E2FFF3",
                  Icon: ShoppingBag,
                },
                {
                  label: "Target Sales",
                  sub: "Commercial",
                  value: "12,122",
                  color: "#FFA412",
                  bg: "#FFF4DE",
                  Icon: Tag,
                },
              ].map(({ label, sub, value, color, bg, Icon }) => (
                <li key={label} className="flex items-center gap-3">
                  <span
                    className="grid size-9 place-items-center rounded-lg"
                    style={{ backgroundColor: bg, color }}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-xs font-semibold text-[#151D48]">
                      {label}
                    </span>
                    <span className="block text-[10px] text-[#737791]">
                      {sub}
                    </span>
                  </span>
                  <span className="text-sm font-medium" style={{ color }}>
                    {value}
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <Card title="Top Products" className="col-span-12 xl:col-span-5">
            <div className="-mx-5 mt-4 overflow-x-auto sm:-mx-6 3xl:-mx-8">
              <table className="w-full min-w-[480px] text-left">
                <thead>
                  <tr className="border-b border-[#EDF2F6] text-[13px] text-[#96A5B8]">
                    <th className="py-3 pl-5 font-normal sm:pl-6 3xl:pl-8">
                      #
                    </th>
                    <th className="py-3 font-normal">Name</th>
                    <th className="py-3 font-normal">Popularity</th>
                    <th className="py-3 pr-5 text-right font-normal sm:pr-6 3xl:pr-8">
                      Sales
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p, i) => (
                    <tr
                      key={p.name}
                      className="border-b border-[#EDF2F6] text-sm text-[#444A6D] last:border-0"
                    >
                      <td className="py-4 pl-5 sm:pl-6 3xl:pl-8">
                        {String(i + 1).padStart(2, "0")}
                      </td>
                      <td className="py-4 pr-4">{p.name}</td>
                      <td className="w-[32%] py-4 pr-6">
                        <div
                          className="h-1 rounded-full"
                          style={{ backgroundColor: p.track }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${p.popularity}%`,
                              backgroundColor: p.color,
                            }}
                          />
                        </div>
                      </td>
                      <td className="py-4 pr-5 text-right sm:pr-6 3xl:pr-8">
                        <span
                          className="inline-block rounded-lg border px-2.5 py-0.5 text-xs"
                          style={{
                            color: p.color,
                            borderColor: p.color,
                            backgroundColor: p.badge,
                          }}
                        >
                          {p.sales}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card
            title="Sales Mapping by Country"
            className="col-span-12 md:col-span-6 xl:col-span-4"
          >
            <Img
              src="/work/dabang/world-map.webp"
              alt="World map highlighting sales in the US, Brazil, Saudi Arabia, the DR Congo, China and Indonesia"
              className="mx-auto mt-6 h-auto w-full max-w-[400px]"
            />
          </Card>

          <Card
            title="Volume vs Service Level"
            className="col-span-12 md:col-span-6 xl:col-span-3"
          >
            <div className="mt-6">
              <VolumeVsService />
            </div>
            <div className="mt-4 flex justify-center gap-5 border-t border-[#EDF2F6] pt-4 text-center">
              <div>
                <p className="flex items-center gap-2 text-sm text-[#96A5B8]">
                  <span className="size-2.5 rounded-full bg-[#0095FF]" /> Volume
                </p>
                <p className="mt-1 text-sm font-medium text-[#222B45]">1,135</p>
              </div>
              <span className="w-px bg-[#BDC9D3]" aria-hidden />
              <div>
                <p className="flex items-center gap-2 text-sm text-[#96A5B8]">
                  <span className="size-2.5 rounded-full bg-[#00E096]" />{" "}
                  Services
                </p>
                <p className="mt-1 text-sm font-medium text-[#222B45]">635</p>
              </div>
            </div>
          </Card>
        </main>
      </DashboardShell>
      <WorkNav slug="dabang" align="right" />
    </div>
  )
}
