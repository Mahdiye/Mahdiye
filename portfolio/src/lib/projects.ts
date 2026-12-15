import { sitePath } from "./site-path";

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
type ProjectTag = Exclude<WorkFilter, "all"> | "Complex Workflows" | "Web & Mobile" | "Mobile Design";

export type ProjectImage = {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  source: string;
};

export type ProjectVideo = {
  file: string;
  poster: string;
  caption: string;
  transcript: string;
  captionsFile?: string;
};

type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  area: string;
  title: string;
  description: string;
  role: string;
  tags: readonly ProjectTag[];
  cover: "journal-operations" | "editorial" | "learning-loop" | ProjectImage;
  video?: ProjectVideo;
  format: "Case study" | "Project brief" | "Project snapshot";
  scope?: string;
  focus?: { heading: string; paragraphs: readonly string[] };
  sections?: readonly { id: string; label: string; heading: string; paragraphs: readonly string[] }[];
  collaboration?: string;
  links?: readonly ProjectLink[];
  featured?: boolean;
};

const discoveryImage: ProjectImage = {
  file: "journal-discovery",
  width: 1395,
  height: 1134,
  alt: "EKB journal discovery design showing the collection landing page, a journal card and a global readership map.",
  caption: "Design for the EKB collection landing page, with entry points for finding journals and a view of readership by country.",
  source: "https://dribbble.com/shots/27334920-Academic-Platform-Landing-Page",
};

const journalImage: ProjectImage = {
  file: "journal-homepage",
  width: 1800,
  height: 960,
  alt: "EKB journal homepage design showing journal identity, cover, publication information and article navigation.",
  caption: "EKB journal homepage design, showing how an individual title’s identity and publication information fit into the shared layout.",
  source: "https://dribbble.com/shots/27431672-Journal-Home-EKB",
};

const gokiImage: ProjectImage = {
  file: "goki-spaces",
  width: 1440,
  height: 900,
  alt: "Published Goki Spaces mobile screens for managing rooms and reviewing lock access logs.",
  caption: "Published product screens from the Goki Spaces App Store listing.",
  source: "https://apps.apple.com/us/app/goki-spaces/id1489178898",
};

const stageImage: ProjectImage = {
  file: "stage",
  width: 1216,
  height: 912,
  alt: "Stage mobile designs showing a shoppable video feed and a connected product detail page.",
  caption: "Stage’s mobile video feed and product details. The product page continues the shopping journey started in the feed.",
  source: "https://dribbble.com/shots/16451456-Home-and-product-details-of-Stage-Social-Commerce",
};

const pnashrImage: ProjectImage = {
  file: "pnashr",
  width: 1600,
  height: 1200,
  alt: "Pnashr Android design showing medical learning content, course listings and instructor-led content.",
  caption: "Pnashr Android designs showing how learners browse medical education content and open a course.",
  source: "https://dribbble.com/shots/16449079-PNashr",
};

const ekbCollaboration = "I worked with management and the development lead to understand requirements, review workflows and refine the designs.";

export const superAdmin = {
  slug: "ekb-super-admin",
  name: "Super Admin",
  area: "Enterprise publishing",
  title: "Rethinking journal administration",
  description: "How I redesigned the tools platform administrators use to manage journals, investigate publishing delays and review performance.",
  role: "Design lead",
  tags: ["ekb", "enterprise", "analytics", "Complex Workflows"],
  cover: "journal-operations",
  format: "Case study",
  scope: "Dashboard, journal management, publisher hierarchy, journal creation, navigation and reporting",
  collaboration: ekbCollaboration,
  featured: true,
} satisfies Project;

export const projects: readonly Project[] = [
  superAdmin,
  {
    slug: "ai-powered-adaptive-learning",
    name: "AI-Powered Adaptive Learning",
    area: "AI in education",
    title: "AI-Powered Adaptive Learning",
    description: "At Lernito, I designed a web and mobile learning experience to help students see what they understood and decide what to study next.",
    role: "Senior Product Designer · Discovery, AI experience strategy, UX architecture and MVP validation",
    scope: "Lernito · Web and mobile · 2024–2025",
    collaboration: "Product manager, CTO, R&D, engineering, QA and sales",
    tags: ["ai", "analytics", "discovery", "Web & Mobile"],
    cover: "learning-loop",
    format: "Case study",
    featured: true,
    focus: {
      heading: "Give learners a clear next step",
      paragraphs: [
        "Lernito already offered courses, a question bank and exam tools. In discovery, we found that students could finish a lesson or see a score and still be unsure which concepts they understood or what to study next. Teachers also spent time selecting questions and balancing assessment difficulty.",
        "I mapped the journey across lessons, assessments and results. We used research and competitor benchmarking to prioritize the moments where guidance could help, then organized the experience around three goals: Learn, Practice and Progress.",
      ],
    },
    sections: [
      {
        id: "learn",
        label: "Learn",
        heading: "Ground explanations in course material",
        paragraphs: [
          "The assistant summarized lessons, explained difficult concepts and suggested practice questions. Its explanations referenced the learner’s course material. Restricting the sources to the course gave learners a place to check an explanation against what they had been taught.",
        ],
      },
      {
        id: "practice",
        label: "Practice",
        heading: "Keep teachers in control of assessments",
        paragraphs: [
          "We designed the exam builder to suggest questions based on topic, learning objectives, difficulty and student performance. Teachers retained the final decision about what went into an assessment. The design targeted the manual work of finding and balancing questions while keeping assessment choices with the teacher.",
        ],
      },
      {
        id: "progress",
        label: "Progress",
        heading: "Connect the score to a study decision",
        paragraphs: [
          "We designed progress reports to surface concepts that needed work and connect them to a specific next action. A recommendation to review quadratic equations, for example, could point to difficulty on recent algebra assessments so the learner could see why that topic was suggested.",
        ],
      },
      {
        id: "mvp-validation",
        label: "MVP validation",
        heading: "Use early drop-off to improve onboarding",
        paragraphs: [
          "Learners understood the value of personalized guidance in moderated sessions, but early MVP observation showed that few completed the intended flow. Follow-up interviews with people who dropped out surfaced three issues: where to start was unclear, the benefit of recommendations was unclear at first, and the flow was hard to fit into existing study habits.",
          "We simplified onboarding, clarified entry points and made recommendation reasons and progress easier to see. The original initiative reached MVP validation before Lernito shifted business priorities.",
        ],
      },
    ],
  },
  {
    slug: "ekb-discovery",
    name: "Journal Discovery Platform",
    area: "Collection-level discovery",
    title: "Journal Discovery Platform",
    description: "A shared entry point for readers and researchers exploring EKB’s academic journals.",
    role: "Design lead for the platform landing page",
    tags: ["ekb", "discovery"],
    cover: discoveryImage,
    format: "Project brief",
    collaboration: ekbCollaboration,
    focus: {
      heading: "From the collection to a journal",
      paragraphs: [
        "I led design of the landing page for the journal collection. The work focused on helping readers find a starting point and move from the collection to a specific journal.",
        "I brought search and journal discovery into the landing page and designed the journal preview as a distinct step in that journey.",
      ],
    },
  },
  {
    slug: "ekb-editorial",
    name: "Editorial & Journal Administration",
    area: "Editorial workflows",
    title: "Editorial & Journal Administration",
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
  {
    slug: "ekb-journal-homepage",
    name: "Journal Homepage",
    area: "Scholarly publishing",
    title: "Journal Homepage",
    description: "An individual journal website that brings together its identity, content and publication information.",
    role: "Design lead for the individual journal homepage",
    tags: ["ekb", "discovery"],
    cover: journalImage,
    format: "Project brief",
    collaboration: ekbCollaboration,
    focus: {
      heading: "Make each journal easy to recognize and explore",
      paragraphs: [
        "I led design of the individual journal homepage. Once a reader reaches a title, the page helps them identify it, browse its content and find practical information about the publication.",
        "I gave the journal name and cover a clear place in the page hierarchy while keeping journal navigation consistent across the shared layout.",
      ],
    },
  },
  {
    slug: "goki-spaces",
    name: "Goki Spaces",
    area: "Hospitality operations",
    title: "Goki Spaces",
    description: "A mobile staff app for managing property access, guest PINs and smart locks.",
    role: "Design contributor on the staff app",
    tags: ["Mobile Design", "Complex Workflows"],
    cover: gokiImage,
    format: "Project snapshot",
    focus: {
      heading: "A staff workspace for property access",
      paragraphs: [
        "Goki Spaces connects the property’s lock hardware with the app staff use throughout the day. Staff can set up devices, create master keys, issue guest PINs and review lock activity.",
        "My contribution was design work on the staff app. The published product screens show the operating context for that work.",
      ],
    },
  },
  {
    slug: "stage",
    name: "Stage",
    area: "Social commerce",
    title: "Stage",
    description: "A marketplace that connects shoppable videos with products from participating brands.",
    role: "Web and Android interaction design",
    tags: ["Web & Mobile", "discovery"],
    cover: stageImage,
    format: "Project snapshot",
    focus: {
      heading: "Carry product discovery through to detail",
      paragraphs: [
        "I designed the marketplace homepage and mobile flows including sign-up, browsing and product details. The mobile designs connect a shoppable video feed with the product page it leads to.",
      ],
    },
    links: [{ label: "View the marketplace homepage design", href: "https://dribbble.com/shots/16451496-Stage-website-design-Social-Commerce" }],
  },
  {
    slug: "pnashr",
    name: "Pnashr",
    area: "Medical education",
    title: "Pnashr",
    description: "An Android experience for browsing medical learning content and opening a course.",
    role: "Android interface design",
    tags: ["Mobile Design"],
    cover: pnashrImage,
    format: "Project snapshot",
    focus: {
      heading: "Browse medical learning on mobile",
      paragraphs: [
        "I worked on the Android interface for a medical learning product. The designs cover the move from browsing learning content to seeing what a specific course offers.",
      ],
    },
  },
];

export const filterLabels = new Map<string, string>(workFilters);

export function isEkb(project: Project) {
  return project.tags.includes("ekb");
}

export const ekbProjects = projects.filter(isEkb);
export const projectPath = (slug: string) => `/work/${slug}/`;
export const projectHref = (slug: string) => sitePath(projectPath(slug));
export const projectLabel = (project: Project) => isEkb(project) ? `EKB — ${project.name}` : project.name;
export const publicAsset = sitePath;
