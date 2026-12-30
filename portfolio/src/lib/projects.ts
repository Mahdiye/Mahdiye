import { adaptiveLearning } from "./adaptive-learning";
import { csDesignSystem } from "./cs-design-system";
import { ekbDiscovery } from "./ekb-discovery";
import { ekbEditorial } from "./ekb-editorial";
import { ekbJournalHomepage } from "./ekb-journal-homepage";
import { gokiSpaces } from "./goki-spaces";
import { pnashr } from "./pnashr";
import { sitePath } from "./site-path";
import { scinito } from "./scinito";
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
  /** Only sources with an explicit label appear alongside the full-size image. */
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
  afterIllustration?: string;
  illustration?: "cs-input-explorer" | "cs-token-trace" | "cs-button-explorer" | "cs-review-loop" | "revision-request" | "last-comment";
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
  tags: readonly ProjectTag[];
  cover: ProjectImage;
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

const ekbCollaboration = "I worked with management and the development lead to understand requirements, review workflows and refine the designs.";

export const superAdmin = {
  slug: "ekb-super-admin",
  name: "Super Admin",
  area: "Enterprise publishing",
  title: "Redesigning how EKB admins manage journals",
  finding: { text: "The redesign reduced the main menu from 14 entries to nine. Registering a journal now starts beside the journal list; changing a journal starts in its record.", label: "Compare the two menus", href: "#navigation" },
  description: "Most journals were already registered. I led the redesign around the work admins did next. They could check publishing delays in the directory, open a record to make changes, and find reports by topic.",
  role: "Design lead",
  tags: ["ekb", "enterprise", "analytics", "Complex Workflows"],
  cover: {
    file: "ekb-super-admin/journal-list-quick-view.webp", width: 1600, height: 1000,
    alt: "Journal list with the selected journal’s publishing schedule open in Quick View.",
    caption: "Admins can check a delayed issue without leaving the journal list.",
    source: "#journal-list",
  },
  format: "Case study",
  scope: "Dashboard, journal management, publisher hierarchy, journal creation, navigation and reporting",
  collaboration: ekbCollaboration,
} satisfies Project;

export const projects: readonly Project[] = [
  superAdmin,
  scinito,
  adaptiveLearning,
  gokiSpaces,
  csDesignSystem,
  ekbDiscovery,
  ekbEditorial,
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
