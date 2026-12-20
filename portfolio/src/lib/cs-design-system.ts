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
  title: "Making the CS design system readable by designers and AI",
  description: "Two buttons can look identical in Light mode and behave differently in Dark. In CS, we made decisions like that traceable through token names, component properties and usage rules.",
  role: "EKB design system co-lead; token research, documentation and AI-assisted review for CS",
  scope: "Figma libraries, token semantics and component usage",
  tags: ["design-systems", "Design Tokens", "Systems Thinking", "AI-Assisted Design", "ai"],
  cover: primaryStates,
  format: "Case study",
  finding: { text: "A button can look right and still use the wrong token. The CS rules give a designer or AI reviewer enough information to explain the difference before handoff.", label: "Follow a worked review", href: "#ai-review" },
  sections: [
    {
      id: "original-exploration",
      label: "EKB → CS",
      heading: "From reusing components to explaining choices",
      paragraphs: [
        "The first version supported the Egyptian Knowledge Bank (EKB), an academic publishing platform. I co-led that system. When we revisited it for CS, the question was less “Do we have a button for this?” and more “Could someone who didn’t build it tell which one to use, and why?”",
        "My contribution in CS centered on naming and documentation. I studied token structures in libraries including Untitled UI and used AI as a second reader while reviewing our names. As a team, we added component descriptions to explain intended use. A name could identify a choice; sometimes we needed a sentence to explain when it belonged.",
      ],
      links: [{ label: "Explore the original EKB product work", href: sitePath("/work/ekb/") }],
    },
    {
      id: "foundations",
      label: "Foundations",
      heading: "The primary action keeps its meaning when the palette changes",
      paragraphs: [
        "A designer placing a primary button shouldn’t have to remember which purple to use or when its white label should turn dark. The component asks for two roles: bg/brand/primary/solid/base for its fill and text/on-brand for its label. The library resolves both for the active color mode.",
        "We kept screen size independent of color. Desktop, Tablet and Mobile live in the dimensions collection, where they govern choices such as maximum layout width. A mobile layout can use either palette.",
      ],
      illustration: "cs-token-trace",
    },
    {
      id: "component-guidance",
      label: "Component deep dive",
      heading: "A button’s surface is separate from its state",
      paragraphs: [
        "Consider a form that’s being submitted. The action is still Primary and it’s still on the same surface. Only its state changes to Loading. CS names these choices separately, alongside size and icon configuration, so a designer can describe that transition without specifying a new button.",
        "The Button set contains 364 variants. The properties help narrow the choice, but the set itself has no description. My next edit would be a single selection rule at the set level: choose the surface for the background the button sits on, then choose the state for what’s happening. That gives designers and AI one place to look before choosing a variant.",
      ],
      images: [primaryStates],
      illustration: "cs-button-explorer",
    },
    {
      id: "ai-review",
      label: "AI review",
      heading: "Can AI tell when the right purple is the wrong choice?",
      paragraphs: [
        "Here’s a review task with a checkable answer. Give an AI reviewer the approved Primary fill binding, its values in both modes and a candidate button’s binding. Ask: “Does this button follow the system? Cite the rule you used.” The screenshot alone isn’t enough; the binding is what makes the question answerable.",
      ],
      illustration: "cs-review-loop",
    },
    {
      id: "design-to-code",
      label: "Handoff",
      heading: "One loading state worth testing in code",
      paragraphs: [
        "The sampled medium Primary button is 173 px wide with the default label and 155 px in its Loading variant; both are 40 px tall. That’s a useful handoff check, not a confirmed product defect. I’d test whether the live button moves neighboring controls on submit, preserves focus appropriately and communicates progress without color alone.",
        "I’d also verify icon-only names, keyboard focus, contrast on the intended surfaces and label wrapping in English and Arabic. A Focused variant documents a visual state; it doesn’t prove the runtime interaction meets accessibility requirements.",
      ],
    },
    {
      id: "evidence",
      label: "Takeaway",
      heading: "A useful rule gives a reviewer a reason",
      paragraphs: [
        "In CS, a reviewer can point to a binding to explain a color choice, a property to explain a state, or a product rule to explain why readers get simpler sorting options than Super Admin users. Those are three different decisions. A screenshot might show their result, but it can’t explain any of them on its own.",
        "To evaluate the AI guidance, I’d give reviewers the same mix of correct bindings, incorrect bindings and screenshots with no binding data, with and without the written rules. I’d count false alarms as well as missed issues, and check whether the reviewer asks for evidence when it’s missing. We haven’t measured that yet.",
      ],
    },
  ],
} satisfies Project;
