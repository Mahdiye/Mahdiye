import type { Project, ProjectImage } from "./projects";
import { sitePath } from "./site-path";

const primaryStates = {
  file: "cs-design-system/primary-states",
  width: 1050,
  height: 372,
  alt: "CS primary buttons in four sizes, with labeled and icon-only variants across default, hover, focused, disabled and loading states.",
  caption: "From the CS Figma library: primary buttons on the Default surface. This crop shows four sizes and five states, not the entire component set.",
  source: "https://www.figma.com/design/Yx9bCVc9J9AzAHLVqKo3B3/CS-Design-System?node-id=163-2772",
  sourceLabel: "View Button in Figma (access required)",
} satisfies ProjectImage;

export const csDesignSystem = {
  slug: "cs-design-system",
  name: "CS Design System",
  area: "Design system evolution",
  title: "Evolving a production design system for AI-assisted design",
  description: "I co-led the Egyptian Knowledge Bank design system and helped evolve its approach in CS, with clearer token names and component descriptions for designers and AI tools.",
  role: "EKB design system co-lead; token research, documentation and AI-assisted review for CS",
  scope: "Figma libraries, token semantics and component usage",
  tags: ["design-systems", "Design Tokens", "Systems Thinking", "AI-Assisted Design", "ai"],
  cover: primaryStates,
  format: "Case study",
  draft: true,
  sections: [
    {
      id: "original-exploration",
      label: "EKB → CS",
      heading: "Keep the design language. Make its rules easier to find.",
      paragraphs: [
        "EKB already had a production design system for academic publishing. CS came later and built on a similar design-system approach. The focus shifted from making patterns reusable to also making their purpose explicit enough that an AI tool would not have to infer it from appearance.",
        "I studied how other designers structure and name tokens through YouTube tutorials and established systems, including Untitled UI. In CS, we added component descriptions to explain intended use, and I used AI iteratively to review token structure and naming. That work made the system’s rules the focus, rather than a new visual identity.",
      ],
      links: [{ label: "Explore the original EKB product work", href: sitePath("/work/ekb/") }],
    },
    {
      id: "foundations",
      label: "Foundations",
      heading: "Keep the role stable as the value changes",
      paragraphs: [
        "CS separates primitive values from the semantic roles that components use. The primary button fill binds to bg/brand/primary/solid/base. The role maps to brand/primary/500 in Light and brand/primary/400 in Dark. The label’s text/on-brand role changes too: white in Light and grayscale/950 in Dark.",
        "The file uses separate Desktop, Tablet and Mobile modes for semantic dimensions, including layout and max-width rules. That keeps viewport choices separate from color modes. These are Figma definitions, not proof of responsive behavior in the running product.",
      ],
      illustration: "cs-token-trace",
    },
    {
      id: "component-guidance",
      label: "Component deep dive",
      heading: "A button’s surface is separate from its state",
      paragraphs: [
        "The CS Button set separates size, hierarchy, icon configuration, state and surface. For example, Default and onBrand describe where the button sits, not how someone is interacting with it. Focused and Loading are states, independent of that surface choice.",
        "The sampled Button set has no set-level description. The variant names identify the available choices but don’t tell someone when to select one. I’d add a short usage rule there and link to the existing guidance, rather than repeat it across variants.",
      ],
      images: [primaryStates],
      illustration: "cs-button-explorer",
    },
    {
      id: "ai-review",
      label: "AI review",
      heading: "Ask for evidence, not a redesign",
      paragraphs: [
        "In the original work I used AI as a second reader for my tokens. The CS file also contains product guidance that a screenshot can’t explain: its sorting rules distinguish a simple reader-facing discovery experience from the more technical options needed in Super Admin. For a repeatable review, I’d give the tool the user task, the screen, the applicable rule and the approved component references.",
        "I’d ask the reviewer to distinguish a system violation from a UX suggestion or a question it cannot verify. A designer checks the evidence and approves any change. An AI tool can suggest a correction; it doesn’t publish to the library.",
      ],
      illustration: "cs-review-loop",
    },
    {
      id: "design-to-code",
      label: "Proposed validation",
      heading: "Check what changes between Figma and code",
      paragraphs: [
        "The sampled medium Primary button is 173 px wide with the default label and 155 px in its Loading variant; both are 40 px tall. That’s a useful handoff check, not a confirmed product defect. I’d test whether the live button moves neighboring controls on submit, preserves focus appropriately and communicates progress without color alone.",
        "I’d also verify icon-only names, keyboard focus, contrast on the intended surfaces and label wrapping in English and Arabic. A Focused variant documents a visual state; it doesn’t prove the runtime interaction meets accessibility requirements.",
      ],
    },
    {
      id: "evidence",
      label: "Evidence and limits",
      heading: "What changed, and what still needs proof",
      paragraphs: [
        "The components, variant names, token aliases and Rules examples here come from the CS Figma file. The state explorer and QA workflow were made for this case study. I haven’t verified how CS compares to every EKB component, whether these behaviors shipped, or whether AI review improved speed or accuracy.",
      ],
    },
  ],
} satisfies Project;
