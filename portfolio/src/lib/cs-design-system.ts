import { featuredJournalCards } from "./ekb-discovery";
import type { Project } from "./projects";
import { projectHref, sitePath } from "./site-path";

export const csDesignSystem = {
  slug: "cs-design-system",
  name: "CS Design System",
  area: "Design system evolution",
  title: "Evolving a production design system for AI-assisted design",
  description: "I co-led the Egyptian Knowledge Bank design system and helped evolve its approach in CS, with clearer token names and component descriptions for designers and AI tools.",
  role: "EKB design system co-lead; token research, documentation and AI-assisted review for CS",
  scope: "Figma libraries, token semantics and component usage",
  tags: ["design-systems", "Design Tokens", "Systems Thinking", "AI-Assisted Design", "ai"],
  cover: "cs-tokens",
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
      id: "component-guidance",
      label: "Component deep dive",
      heading: "Quick View is for checking, not editing",
      paragraphs: [
        "In EKB Super Admin, the journal list lets administrators scan for delays. Quick View explains the schedule without taking them out of the list. Editing belongs in Journal Details. Keeping the full schedule off the table saves space, but comparing delayed-issue counts means opening individual previews.",
        "A description that only says “side panel” misses that distinction. The example below documents when to use the pattern and when to choose another one. It also keeps journal availability separate from publication timing: a journal can be Enabled and Significantly Delayed at the same time.",
      ],
      links: [{ label: "Watch the EKB journal management walkthrough", href: `${projectHref("ekb-super-admin")}#journal-list` }],
      illustration: "cs-quick-view",
    },
    {
      id: "ai-review",
      label: "AI review",
      heading: "Ask for evidence, not a redesign",
      paragraphs: [
        "In the original work I used AI as a second reader for my tokens, asking it to flag unclear structure or naming. For a repeatable review, I’d give it a screen, the approved component and token references, and the expected states. For example, “Delayed” describes the publication schedule; a matching color alone is not a reason to reuse an availability token.",
        "I’d ask the reviewer to distinguish a system violation from a UX suggestion or a question it cannot verify. A designer checks the evidence and approves any change. An AI tool can suggest a correction; it doesn’t publish to the library.",
      ],
      illustration: "cs-review-loop",
    },
    {
      id: "design-to-code",
      label: "Proposed validation",
      heading: "Validate a pattern in the product, not just in Figma",
      paragraphs: [
        "EKB’s Featured Journals shows Arabic and English content in the same grid. That’s a reason to test mixed-direction text and long titles, not evidence that the whole layout supports RTL. I’d verify wrapping, reading and focus order, and which icons should mirror in actual English and Arabic views at supported widths.",
        "On the admin side, I’d start by tracing a publication status from its Figma variable to its rendered style. Then I’d check contrast, whether the text carries the meaning without color, and how Quick View opens and closes by keyboard. Version the guidance only after those checks pass.",
      ],
      images: [{
        ...featuredJournalCards,
        caption: "EKB product context: Featured Journals displays Arabic and English titles in one grid. This does not demonstrate a mirrored layout or CS component bindings.",
      }],
    },
    {
      id: "evidence",
      label: "Evidence and limits",
      heading: "What changed, and what still needs proof",
      paragraphs: [
        "The original CS work added guidance for AI tools and used AI feedback during token review. The EKB screens show the product context; the Quick View documentation example and review workflow are new portfolio examples, not published CS specifications. Without the source library and validation results, this case study does not claim library parity, WCAG conformance or measured gains from AI.",
      ],
    },
  ],
} satisfies Project;
