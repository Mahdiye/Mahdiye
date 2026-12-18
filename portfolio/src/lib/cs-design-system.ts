import type { Project } from "./projects";

export const csDesignSystem = {
  slug: "cs-design-system",
  name: "CS Design System",
  area: "Token architecture",
  title: "Design tokens that explain what they’re for",
  description: "How I explored naming and organizing design tokens so their purpose would be clearer to designers and to AI tools.",
  role: "Design token research and architecture exploration",
  scope: "Figma · Token naming, structure and AI-assisted review",
  tags: ["design-systems", "Design Tokens", "Systems Thinking", "AI-Assisted Design", "ai"],
  cover: "cs-tokens",
  format: "Case study",
  draft: true,
  sections: [
    {
      id: "original-exploration",
      label: "Original exploration",
      heading: "Start with what a name needs to tell you",
      paragraphs: [
        "I studied how designers structure and name tokens, using YouTube tutorials and established design systems. Untitled UI was one of my references. I wanted to understand how to name a token so you can tell where to use it without knowing its current value.",
        "I also wanted to see whether the structure made sense to an AI tool. I used AI iteratively to review my tokens and surface potential issues. That was a way to get feedback on the structure, not proof that the tokens were correct or that an AI could use them reliably.",
      ],
      links: [{ label: "See the Untitled UI color reference", href: "https://www.untitledui.com/components/color-styles" }],
    },
    {
      id: "token-model",
      label: "Portfolio example",
      heading: "Separate the value from the reason to use it",
      paragraphs: [
        "A palette entry tells you which color it holds. A semantic token tells you what job that color does. In the example below, the button uses a role for primary actions. If the palette changes, the role can point to a different value without the button having to choose a new color.",
        "I’d start with a shared role and add a button-specific token only if that component needed to change independently. Another layer can make overrides safer, but it also gives designers another name to learn and another reference to trace.",
      ],
      links: [{ label: "Compare how Adobe Spectrum separates token roles", href: "https://spectrum.adobe.com/page/design-tokens" }],
      illustration: "cs-token-model",
    },
    {
      id: "design-to-code",
      label: "Proposed validation",
      heading: "Trace one component before expanding the system",
      paragraphs: [
        "I’d start with one button in a product flow. For each state, I’d trace its foreground, background and focus indicator back through the Figma variables, then verify the resolved contrast in each supported mode. I’d also check keyboard focus and disabled behavior in code; contrast alone can’t validate either.",
        "For handoff, I’d map the verified semantic names to CSS custom properties and compare the computed styles with Figma. AI can flag ambiguous names or references for review, but the variable bindings and rendered component are what I’d use to confirm them.",
      ],
    },
    {
      id: "evidence",
      label: "Evidence and limits",
      heading: "What this case study can show",
      paragraphs: [
        "This case study documents my token research and AI-assisted review. The diagram is new and uses example names; it isn’t an export from CS. The original bindings, component states and product applications haven’t been independently verified here, so I’m not claiming production adoption, accessibility conformance or measured impact.",
      ],
    },
  ],
} satisfies Project;
