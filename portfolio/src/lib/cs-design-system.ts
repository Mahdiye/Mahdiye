import type { Project, ProjectImage } from "./projects";
import { sitePath } from "./site-path";

const primaryStates = {
  file: "cs-design-system/primary-states",
  width: 1050,
  height: 372,
  alt: "CS primary buttons in four sizes, with labeled and icon-only variants across default, hover, focused, disabled and loading states.",
  caption: "Primary buttons on the Default surface in CS. This selection shows four sizes and five states.",
  source: "https://www.figma.com/design/Yx9bCVc9J9AzAHLVqKo3B3/CS-Design-System?node-id=163-2772",
  sourceLabel: "View Button in Figma (access required)",
} satisfies ProjectImage;

export const csDesignSystem = {
  slug: "cs-design-system",
  name: "EKB & CS Design System",
  area: "Component architecture and design tokens",
  title: "One design system for EKB and CS",
  description: "I co-led the design system for the Egyptian Knowledge Bank (EKB). We used it in both EKB and CS, with a few refinements for CS. The examples here come from the CS library.",
  role: "Design system co-lead at EKB and product designer on CS",
  scope: "Component architecture, design tokens, usage guidance and AI-assisted review",
  tags: ["design-systems", "Design Tokens", "Systems Thinking", "AI-Assisted Design", "ai"],
  cover: primaryStates,
  format: "Case study",
  finding: {
    text: "What should a designer decide on each screen? For a button, they choose its hierarchy, surface and state. The system supplies the colors, including how they change in Dark mode.",
    label: "Explore the button tokens",
    href: "#component-guidance",
  },
  sections: [
    {
      id: "original-exploration",
      label: "EKB → CS",
      heading: "What we kept across both products",
      paragraphs: [
        "I started by studying Untitled UI’s React buttons and free Figma styles. We used shadcn/ui as a starting point for implementation. I adapted the visual styles and component options to fit the way our products worked.",
        "When we brought the system to CS, we kept the same approach. I focused on making recurring decisions easy to find in Figma, from which button to put on a colored background to how a field should behave when someone corrects an error.",
      ],
      links: [
        { label: "See the system in context at EKB", href: sitePath("/work/ekb/") },
        { label: "Untitled UI button reference", href: "https://www.untitledui.com/react/components/buttons" },
        { label: "shadcn/ui input reference", href: "https://ui.shadcn.com/docs/components/input" },
      ],
    },
    {
      id: "component-guidance",
      label: "Buttons",
      heading: "The same action on two backgrounds",
      paragraphs: [
        "A primary action on a white page needs a different treatment when it moves onto a brand-colored panel. I kept the hierarchy and changed the Surface property. In Light mode, the purple fill and white label trade places.",
        "The CS Button set has 364 variants across size, hierarchy, icon, state and surface. Compare the same medium Primary button below. Hover changes the fill on each surface. Loading uses the same fill on both, with a spinner and a progress label.",
      ],
      illustration: "cs-button-explorer",
    },
    {
      id: "foundations",
      label: "Design tokens",
      heading: "How a color gets its meaning",
      paragraphs: [
        "On the Default surface, the Primary button asks for bg/brand/primary/solid/base. That role points to brand/primary/500 in Light mode and brand/primary/400 in Dark mode. Its label follows a separate role, text/on-brand.",
        "A white button fill and a white label can look identical in Light mode. I keep their names separate so each can change independently. Choose a token to see its Figma aliases and the conditions a developer or AI reviewer can check.",
      ],
      illustration: "cs-token-trace",
    },
    {
      id: "input-field",
      label: "Input fields",
      heading: "When does a field need a new variant?",
      paragraphs: [
        "A prefix changes the layout, so I made it a field type. A character count can come and go, so I made it a switch on _Input field base. Nine field types each have a regular and an error version. All 74 Input field variants reuse that base.",
        "Focus and validation are separate decisions. When someone returns to fix an email address, State changes from Filled to Focused-Filled while Destructive stays True. The ring shows where they’re typing and the message still tells them what to fix.",
      ],
      illustration: "cs-input-explorer",
    },
    {
      id: "ai-review",
      label: "AI review",
      heading: "What should an AI reviewer check?",
      paragraphs: [
        "I used AI as a second reader when refining token names. We also wrote component descriptions to explain intended use. For the portfolio, I turned a selection of CS bindings into JSON so the reviewer can compare a component’s properties with the rules for its state.",
        "Here’s a check I’d ask it to run. Which fill belongs on a focused Primary button? The answer depends on the surface, even when the size and hierarchy stay the same.",
      ],
      illustration: "cs-review-loop",
      afterIllustration: "I’d give the AI reviewer three examples. One button uses the correct token, one uses the wrong token, and one is a screenshot with no token data. I’d check whether it catches the mismatch, avoids flagging the correct button and asks for the missing binding before making a judgment.",
    },
    {
      id: "design-to-code",
      label: "Handoff",
      heading: "Two checks I’d make in the working form",
      paragraphs: [
        "First, submit an invalid address and tab back into the field. I’d check that the address is preserved, the focus indicator is visible and a screen reader associates the correction with the field.",
        "Then submit a valid address. In Figma, the medium Primary button goes from 173 to 155 px wide while staying 40 px tall. I’d check whether the neighboring action moves, whether progress is announced and whether a second submission is prevented.",
        "I’d repeat both checks in English and Arabic. When the layout switches to right-to-left, I’d check that the error message stays with its field, the label still fits and the keyboard follows the order of the form.",
      ],
      images: [primaryStates],
    },
    {
      id: "evidence",
      label: "Maintenance",
      heading: "Where the next change belongs",
      paragraphs: [
        "If the team changes the spacing between a field and its hint, I’d update the base and check the variants that inherit it. If the error color changes in Dark mode, I’d inspect which components share that role before editing the alias. That distinction tells me how far a change can reach and which screens to review.",
      ],
    },
  ],
} satisfies Project;
