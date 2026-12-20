import { adaptiveLearning } from "./adaptive-learning";
import { csDesignSystem } from "./cs-design-system";
import { ekbDiscovery } from "./ekb-discovery";
import { ekbJournalHomepage } from "./ekb-journal-homepage";
import { gokiSpaces } from "./goki-spaces";
import { pnashr } from "./pnashr";
import { sitePath } from "./site-path";
import { stage } from "./stage";

export { projectHref, projectPath } from "./site-path";

export const workFilters = [
  ["all", "All"],
  ["ai", "AI"],
  ["enterprise", "Enterprise"],
  ["ekb", "EKB"],
  ["design-systems", "Design Systems"],
  ["analytics", "Analytics"],
  ["discovery", "Discovery"],
] as const;

export type WorkFilter = (typeof workFilters)[number][0];
type ProjectTag = Exclude<WorkFilter, "all"> | "Complex Workflows" | "Web & Mobile" | "Mobile Design" | "Design Tokens" | "Systems Thinking" | "AI-Assisted Design";

export type ProjectImage = {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  source: string;
  sourceLabel?: string;
  originalFile?: string;
};

export type ProjectVideo = {
  file: string;
  poster: string;
  caption: string;
  transcript: string;
  captionsFile?: string;
};

type ProjectLink = { label: string; href: string };

type ProjectSection = {
  id: string;
  label: string;
  heading: string;
  paragraphs: readonly string[];
  images?: readonly ProjectImage[];
  evidenceLayout?: "split";
  illustration?: "cs-token-trace" | "cs-button-explorer" | "cs-review-loop";
  links?: readonly ProjectLink[];
};

export type Project = {
  slug: string;
  name: string;
  area: string;
  title: string;
  description: string;
  finding: { text: string; label: string; href: string };
  role: string;
  ownership?: string;
  tags: readonly ProjectTag[];
  cover: "journal-operations" | "editorial" | ProjectImage;
  introImage?: ProjectImage;
  video?: ProjectVideo;
  format: "Case study" | "Project brief" | "Project snapshot";
  scope?: string;
  focus?: { heading: string; paragraphs: readonly string[] };
  sections?: readonly ProjectSection[];
  collaboration?: string;
  links?: readonly ProjectLink[];
  draft?: boolean;
};

export const superAdmin = {
  slug: "ekb-super-admin",
  name: "Super Admin",
  area: "Enterprise publishing",
  title: "Rethinking journal administration at scale",
  finding: { text: "The redesign reduced the main menu from 14 entries to nine. Registering a journal now starts beside the journal list; changing a journal starts in its record.", label: "Compare the two menus", href: "#navigation" },
  description: "How I redesigned the tools platform administrators use to manage journals, investigate publishing delays and review performance.",
  role: "Design Lead & Senior Product Designer",
  ownership: "I set the initial design direction and designed the core Super Admin experience. When a second designer joined, we designed subsequent workflows together and kept the interface consistent.",
  tags: ["ekb", "enterprise", "analytics", "Complex Workflows"],
  cover: "journal-operations",
  format: "Case study",
  scope: "Dashboard and navigation, journal management and publication monitoring, journal creation and publisher assignment, subject management and assignment, and reporting and analytics.",
  collaboration: "I worked with the product owner to understand legacy decisions and client requirements. During delivery, I reviewed the implementation with developers and worked with them to resolve design issues.",
} satisfies Project;

export const projects: readonly Project[] = [
  superAdmin,
  adaptiveLearning,
  gokiSpaces,
  csDesignSystem,
  ekbDiscovery,
  {
    slug: "ekb-editorial",
    name: "Editorial & Journal Administration",
    area: "Editorial workflows",
    title: "Editorial & Journal Administration",
    finding: { text: "Editors, technical editors and page designers work on the same manuscript at different stages. Their workspaces surface the actions each role owns.", label: "See the responsibilities I designed for", href: "#project-focus" },
    description: "Role-specific publishing tools for editors, journal administrators and page designers.",
    role: "Product designer across selected workflows and design system co-lead",
    tags: ["ekb", "enterprise", "design-systems", "Complex Workflows"],
    cover: "editorial",
    format: "Project brief",
    collaboration: "I collaborated with management and the development lead on requirements and workflow reviews. A second designer joined as the scope expanded. We collaborated on the remaining role-specific work and co-led the design system.",
    focus: {
      heading: "Design for the work each role owns",
      paragraphs: [
        "I designed parts of the Journal Admin, Editor-in-Chief, Technical Editor and Page Designer experiences. The work covered selected manuscript actions, reviewer management and role-specific reporting.",
        "The roles shared a publishing platform, with different responsibilities at each step. My design work focused on the tools each role needed in its own workspace.",
      ],
    },
  },
  ekbJournalHomepage,
  stage,
  pnashr,
];

export const filterLabels = new Map<string, string>(workFilters);

export function isEkb(project: Project) {
  return project.tags.includes("ekb");
}

export const ekbProjects = projects.filter(isEkb);
export const projectLabel = (project: Project) => isEkb(project) ? `EKB — ${project.name}` : project.name;
export const publicAsset = sitePath;
