export type DesignProject = {
  slug: string
  title: string
  client: string
  kind: string
  summary: string
  highlights: string[]
  palette: string[]
}

export const designProjects: DesignProject[] = [
  {
    slug: "dabang",
    title: "Dabang",
    client: "Sales analytics dashboard",
    kind: "Dashboard",
    summary:
      "A dense admin dashboard with seven hand-drawn SVG charts, a collapsible sidebar and a layout that reflows from a 12-column desktop grid to a single mobile column.",
    highlights: [
      "SVG charts, no chart library",
      "Off-canvas sidebar",
      "Data-driven tables",
    ],
    palette: ["#5D5FEF", "#FA5A7D", "#3CD856", "#FFCF00"],
  },
  {
    slug: "furniro",
    title: "Furniro",
    client: "Furniture storefront",
    kind: "E-commerce",
    summary:
      "Storefront with product hover actions, a snap-scrolling room carousel and a photo collage that keeps its staggered composition on desktop.",
    highlights: [
      "Hover action overlay",
      "Scroll-snap carousel",
      "Collage grid",
    ],
    palette: ["#B88E2F", "#FFF3E3", "#3A3A3A", "#E97171"],
  },
  {
    slug: "positivus",
    title: "Positivus",
    client: "Digital marketing agency",
    kind: "Landing page",
    summary:
      "High-contrast agency site with an accessible accordion for the working process, a testimonial slider and a validated contact form.",
    highlights: ["Accessible accordion", "Testimonial slider", "Form states"],
    palette: ["#B9FF66", "#191A23", "#F3F3F3", "#FFFFFF"],
  },
  {
    slug: "shopco",
    title: "Shop.co",
    client: "Fashion e-commerce",
    kind: "E-commerce",
    summary:
      "Bold, type-led clothing store with rating components, a dismissible promo bar, a bento style grid and a horizontally scrolling review rail.",
    highlights: ["Star rating component", "Bento grid", "Review rail"],
    palette: ["#000000", "#F2F0F1", "#FF3333", "#FFC633"],
  },
  {
    slug: "nexcent",
    title: "Nexcent",
    client: "Membership SaaS",
    kind: "Landing page",
    summary:
      "SaaS marketing page with an auto-advancing hero, alternating feature rows, live-counting stats and overlapping blog cards.",
    highlights: ["Hero carousel", "Count-up stats", "Overlapping cards"],
    palette: ["#4CAF4F", "#263238", "#F5F7FA", "#4D4D4D"],
  },
  {
    slug: "fashion",
    title: "Fashion",
    client: "Streetwear shop",
    kind: "E-commerce",
    summary:
      "Loud, poster-like shop page: marker-highlight headlines, a full-bleed sale banner and an app promo with a phone mock-up built in HTML.",
    highlights: [
      "Marker highlight type",
      "HTML phone mock-up",
      "Brand marquee",
    ],
    palette: ["#EBD96B", "#000000", "#F4F6F5", "#FFFFFF"],
  },
  {
    slug: "jadoo",
    title: "Jadoo",
    client: "Travel agency",
    kind: "Landing page",
    summary:
      "Editorial travel page pairing a serif display face with soft cards, a stacked testimonial switcher and a floating booking card.",
    highlights: [
      "Stacked testimonials",
      "Floating trip card",
      "Layered decoration",
    ],
    palette: ["#DF6951", "#F1A501", "#181E4B", "#FFF1DA"],
  },
]

export function getProject(slug: string) {
  const index = designProjects.findIndex((p) => p.slug === slug)
  return {
    project: designProjects[index],
    index,
    next: designProjects[(index + 1) % designProjects.length],
  }
}
