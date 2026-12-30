import type { Project } from "./projects";

export const scinitoUrl = "https://app.scinito.ai/";

export const scinito = {
  slug: "scinito",
  name: "SCiNiTO",
  area: "AI-assisted research",
  title: "Which papers are worth opening?",
  description: "A title can sound relevant and still leave you guessing. We worked on what researchers could learn about a paper from a search result and from a citation inside an AI answer.",
  finding: {
    text: "We designed search results and inline source previews to help researchers decide which papers to open and what to check in an AI answer.",
    label: "See the source preview",
    href: "#sources",
  },
  role: "Senior Product Designer · Search and AI-assisted research",
  collaboration: "I worked with another designer on search results, advanced search, inline references and Deep Research. We made the design decisions together. I created the Figma file that documents these interactions.",
  cover: {
    file: "scinito/cover", width: 1200, height: 800,
    alt: "SCiNiTO search field selector and numbered source preview",
    caption: "Field selection and inline references from two design explorations.",
    source: scinitoUrl, sourceLabel: "Open SCiNiTO",
  },
  tags: ["ai", "discovery", "Web & Mobile", "Complex Workflows"],
  format: "Case study",
} satisfies Project;
