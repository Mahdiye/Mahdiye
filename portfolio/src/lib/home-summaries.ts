import { superAdmin } from "./projects";

// Homepage introductions only. Full studies keep their own copy and evidence.
type Summary = { name?: string; heading?: string; description: string; role: string };

export const homeSummaries: Partial<Record<string, Summary>> = {
  "ekb-super-admin": {
    name: "EKB Super Admin",
    heading: superAdmin.title,
    description: superAdmin.description,
    role: "Design lead · Journal management, publisher setup & reporting",
  },
  "ai-powered-adaptive-learning": {
    name: "Lernito",
    heading: "What should I study next?",
    description: "I designed an AI learning flow that used quiz results to suggest what to practice next. Few completed the flow on their own. After interviewing learners who stopped, we changed how the first session introduced recommendations.",
    role: "Senior Product Designer · Discovery, interaction design & MVP validation",
  },
  "cs-design-system": {
    name: "EKB & CS Design System",
    heading: "One design system across two products",
    description: "I co-led the system used in EKB and helped refine it for CS. I designed how buttons adapt to different backgrounds and how fields keep errors visible during editing. Design tokens carry those choices across light and dark themes.",
    role: "Product designer · Component architecture, tokens & AI-assisted review",
  },
  "goki-spaces": {
    description: "I co-designed the Android setup flow and led usability testing. Staff had to switch between the lock and the app, so we made the order explicit, even though that gave experienced staff less flexibility.",
    role: "Product designer · Co-design & usability testing",
  },
  "ekb-discovery": {
    description: "I brought product and marketing priorities together on EKB’s collection homepage. I put article search first, kept the collection totals beside it and designed previews for readers browsing by subject.",
    role: "Design lead · Collection homepage",
  },
  "ekb-editorial": {
    description: "I designed the dashboard and decision flow for journal editors. They can see which papers still need reviewers, check the history of a submission and choose what to share with the author.",
    role: "Product designer · Editorial workflows & design system co-lead",
  },
  "ekb-journal-homepage": {
    description: "I designed a shared homepage for individual journals. Readers could go straight to the archive, while prospective authors could check indexing and the editorial board before deciding where to submit.",
    role: "Design lead · Individual journal homepage",
  },
  "stage": {
    description: "I led design for a video marketplace. We chose Add to List in the feed so shoppers could save the exact item they saw and return to its listing when they were ready to buy.",
    role: "Product design lead · Marketplace, Android & Shopify",
  },
  "pnashr": {
    description: "As the sole designer, I redesigned a Persian Android app for medical learners. They could browse by specialty, preview 15 minutes of a course before paying and return to saved material in their Library.",
    role: "Solo UX/UI designer · Research, prototyping & testing",
  },
};
