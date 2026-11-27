"use client"

import { useId, useState } from "react"
import { ArrowLeft, ArrowRight, Minus, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

/* --------------------------------- Accordion -------------------------------- */

const steps = [
  {
    title: "Consultation",
    body: "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
  },
  {
    title: "Research and Strategy Development",
    body: "We dig into your market, competitors and audience, then turn what we learn into a channel-by-channel plan with clear goals, budgets and timelines.",
  },
  {
    title: "Implementation",
    body: "Our team launches the campaigns, builds the content and sets up tracking so every action can be measured from day one.",
  },
  {
    title: "Monitoring and Optimization",
    body: "We watch performance daily, run experiments and shift budget toward what works, so results keep improving after launch.",
  },
  {
    title: "Reporting and Communication",
    body: "You get transparent monthly reports and a standing call with your account lead — no jargon, just what changed and why.",
  },
  {
    title: "Continual Improvement",
    body: "Markets move. We revisit the strategy every quarter, retire what has plateaued and test new opportunities to keep you ahead.",
  },
]

export function ProcessAccordion() {
  const [open, setOpen] = useState(0)
  const base = useId()

  return (
    <ul className="space-y-5 lg:space-y-[30px]">
      {steps.map((s, i) => {
        const isOpen = open === i
        const panelId = `${base}-panel-${i}`
        const btnId = `${base}-btn-${i}`
        return (
          <li
            key={s.title}
            className={cn(
              "rounded-[45px] border border-[#191A23] shadow-[0_5px_0_#191A23] transition-colors duration-300",
              isOpen ? "bg-[#B9FF66]" : "bg-[#F3F3F3]"
            )}
          >
            <h3>
              <button
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full items-center gap-4 px-6 py-7 text-left sm:gap-6 sm:px-[60px] sm:py-[41px]"
              >
                <span className="text-3xl font-medium sm:text-6xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-lg font-medium sm:text-3xl">
                  {s.title}
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#191A23] bg-[#F3F3F3] sm:size-[58px]">
                  {isOpen ? (
                    <Minus className="size-5 sm:size-7" strokeWidth={3} />
                  ) : (
                    <Plus className="size-5 sm:size-7" strokeWidth={3} />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={cn(
                "grid transition-[grid-template-rows] duration-300",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <div className="mx-6 border-t border-[#191A23] pt-6 pb-8 text-base sm:mx-[60px] sm:pt-[30px] sm:pb-[41px] sm:text-lg">
                  {s.body}
                </div>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/* ------------------------------- Testimonials ------------------------------- */

const quotes = [
  { name: "John Smith", role: "Marketing Director at XYZ Corp" },
  { name: "Ava Patel", role: "Founder at Bloom & Co" },
  { name: "Marcus Lee", role: "Head of Growth at Northwind" },
  { name: "Sofia Garcia", role: "CMO at Brightline" },
  { name: "Daniel Kim", role: "COO at Fieldwork" },
].map((q) => ({
  ...q,
  text: "”We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.”",
}))

function StarBullet({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 14 14" className="size-3.5" aria-hidden>
      <path
        d="M0 0Q7 4 14 0Q10 7 14 14Q7 10 0 14Q4 7 0 0Z"
        fill={active ? "#B9FF66" : "#fff"}
      />
    </svg>
  )
}

export function TestimonialSlider() {
  const [index, setIndex] = useState(0)
  const go = (i: number) =>
    setIndex(Math.max(0, Math.min(quotes.length - 1, i)))

  return (
    <div
      className="overflow-hidden rounded-[45px] bg-[#191A23] py-12 sm:py-[84px]"
      aria-roledescription="carousel"
    >
      <div className="relative">
        <ul
          className="flex transition-transform duration-500 ease-out"
          style={{
            paddingLeft: "calc(50% - min(606px, 84vw) / 2)",
            transform: `translateX(calc(-${index} * (min(606px, 84vw) + 50px)))`,
          }}
        >
          {quotes.map((q, i) => (
            <li
              key={q.name}
              aria-hidden={i !== index}
              className={cn(
                "mr-[50px] w-[min(606px,84vw)] shrink-0 transition-opacity duration-500",
                i === index ? "opacity-100" : "opacity-60"
              )}
            >
              <div className="relative rounded-[45px] border border-[#B9FF66] px-7 py-8 text-base text-white sm:px-[52px] sm:py-12 sm:text-lg">
                {q.text}
                <svg
                  viewBox="0 0 54 28"
                  className="absolute top-full left-14 -mt-px h-7 w-[54px] sm:left-20"
                  aria-hidden
                >
                  <path d="M0 0 27 27 54 0" fill="#191A23" stroke="#B9FF66" />
                  <path d="M1 0h52" stroke="#191A23" strokeWidth="2" />
                </svg>
              </div>
              <p className="mt-12 pl-14 sm:pl-20">
                <span className="block text-xl font-medium text-[#B9FF66]">
                  {q.name}
                </span>
                <span className="block text-base text-white sm:text-lg">
                  {q.role}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto mt-12 flex max-w-[564px] items-center justify-between px-6 sm:mt-[124px]">
        <button
          onClick={() => go(index - 1)}
          disabled={index === 0}
          aria-label="Previous testimonial"
          className="text-white disabled:text-white/40"
        >
          <ArrowLeft className="size-6" />
        </button>
        <div className="flex gap-5">
          {quotes.map((q, i) => (
            <button
              key={q.name}
              onClick={() => go(i)}
              aria-label={`Testimonial ${i + 1}`}
              aria-current={i === index}
            >
              <StarBullet active={i === index} />
            </button>
          ))}
        </div>
        <button
          onClick={() => go(index + 1)}
          disabled={index === quotes.length - 1}
          aria-label="Next testimonial"
          className="text-white disabled:text-white/40"
        >
          <ArrowRight className="size-6" />
        </button>
      </div>
    </div>
  )
}

/* -------------------------------- Contact form ------------------------------ */

export function ContactForm() {
  const [sent, setSent] = useState(false)
  return (
    <form
      className="w-full max-w-[556px]"
      onSubmit={(e) => {
        e.preventDefault()
        setSent(true)
      }}
    >
      <fieldset className="flex gap-9">
        <legend className="sr-only">Reason for contact</legend>
        {["Say Hi", "Get a Quote"].map((label, i) => (
          <label
            key={label}
            className="flex cursor-pointer items-center gap-3.5 text-lg"
          >
            <input
              type="radio"
              name="reason"
              defaultChecked={i === 0}
              className="peer sr-only"
            />
            <span className="grid size-7 place-items-center rounded-full border border-black bg-white peer-focus-visible:outline-2 peer-checked:[&>span]:scale-100">
              <span className="size-4 scale-0 rounded-full bg-[#B9FF66] transition-transform" />
            </span>
            {label}
          </label>
        ))}
      </fieldset>
      <div className="mt-10 space-y-6">
        {[
          { label: "Name", type: "text", required: false },
          { label: "Email", type: "email", required: true },
        ].map((f) => (
          <label key={f.label} className="block">
            <span className="text-base">
              {f.label}
              {f.required && "*"}
            </span>
            <input
              type={f.type}
              required={f.required}
              placeholder={f.label}
              className="mt-1 h-[59px] w-full rounded-[14px] border border-black bg-white px-[30px] text-lg outline-none placeholder:text-[#898989] focus:shadow-[0_0_0_3px_#B9FF66]"
            />
          </label>
        ))}
        <label className="block">
          <span className="text-base">Message*</span>
          <textarea
            required
            placeholder="Message"
            rows={6}
            className="mt-1 block w-full resize-none rounded-[14px] border border-black bg-white px-[30px] py-[18px] text-lg outline-none placeholder:text-[#898989] focus:shadow-[0_0_0_3px_#B9FF66]"
          />
        </label>
      </div>
      <button className="mt-10 h-[68px] w-full rounded-[14px] bg-[#191A23] text-xl text-white transition-colors hover:bg-black">
        {sent ? "Thanks — we'll be in touch" : "Send Message"}
      </button>
    </form>
  )
}
