import { ekbDiscovery, featuredJournalCards } from "./ekb-discovery";
import type { Project, ProjectImage } from "./projects";
import { projectHref } from "./site-path";

const journalMockup = "https://dribbble.com/shots/27431672-Journal-Home-EKB";
const journalImage: ProjectImage = {
  file: "journal-homepage",
  width: 1800,
  height: 960,
  alt: "Individual journal homepage mockup with a prominent title, cover, volume and issue counts, and actions to submit a manuscript or search articles.",
  caption: "Design mockup: journal identity and key actions sit above issue navigation and publication details. The title, cover, counts and indexing logos are illustrative.",
  source: journalMockup,
  sourceLabel: "View on Dribbble",
};

export const ekbJournalHomepage = {
  slug: "ekb-journal-homepage",
  name: "Journal Homepage",
  area: "Scholarly publishing",
  title: "One journal homepage for readers and prospective authors",
  finding: { text: "Journals can feature their own title and cover in a shared layout. Readers get a familiar route to the archive; authors can check the journal’s credentials before submitting.", label: "Inspect the journal page design", href: "#design-preview" },
  description: "I designed a shared homepage layout for individual journals on the Egyptian Knowledge Bank, so readers could recognize a title and find its articles, and prospective authors could check publication details and see how to submit.",
  role: "Design lead for the individual journal homepage",
  scope: "Journal identity, article and issue navigation, publication information, and entry points for authors.",
  collaboration: "I worked with management and the development lead to understand requirements, review workflows and refine the designs.",
  tags: ["ekb", "discovery"],
  cover: journalImage,
  introImage: journalImage,
  format: "Case study",
  draft: true,
  sections: [
    {
      id: "from-collection-to-journal",
      label: "Context",
      heading: "The collection helps you choose. The journal page helps you act.",
      paragraphs: [
        "In the collection redesign, readers could search for articles, browse by subject or compare featured journals. The Notion notes record two needs that carried into this work: journals wanted to be easier to find, and readers wanted faster access to relevant content.",
        "A featured card gives readers enough information to choose a title. Once they open it, the homepage has a different job: confirm which journal they reached, show where to find its work, and help them decide whether it’s a publication they want to submit to.",
      ],
      images: [{
        ...featuredJournalCards,
        caption: "From the Notion project notes: Featured Journals cards show what readers can see about a title before opening its homepage.",
      }],
      links: [{ label: "See the companion case study: Journal Discovery Platform", href: projectHref(ekbDiscovery.slug) }],
    },
    {
      id: "journal-identity",
      label: "01 · Journal identity",
      heading: "Give each title its own identity without changing the layout",
      paragraphs: [
        "I gave the journal name the most space and placed its cover alongside it. A long title can wrap without pushing the cover into the main reading column. A short status label and compact volume and issue counts add context without competing with the name.",
        "The title, cover and publication details change from journal to journal. The placement of the actions and navigation stays consistent, so readers moving between titles don’t have to relearn the page.",
      ],
    },
    {
      id: "reading-and-submitting",
      label: "02 · Reading and submitting",
      heading: "Separate finding an article from submitting one",
      paragraphs: [
        "I paired a filled Submit Manuscript button with an outlined Search Articles button in the opening screen. Submission gets the stronger visual emphasis, but readers still have a direct route to search. The Guide for Authors is a separate navigation item for people who want to check the requirements before submitting.",
        "For readers without a search term, the row beneath the opening screen offers three ways into the journal’s work: Current Issues, Articles in Press and Journal Archive. This gives recent, forthcoming and past work distinct places without crowding the opening screen.",
      ],
    },
    {
      id: "publication-details",
      label: "03 · Publication details",
      heading: "Make it easy to check the journal before committing",
      paragraphs: [
        "The collection uses platform-wide statistics to show EKB’s scale. On an individual journal page, the useful evidence is about that title. I placed Indexing and Abstracting alongside the main content and gave Editorial Board and Facts & Figures their own entries in the same row as the issue links.",
        "That placement lets a prospective author check the journal’s credentials and find practical information without putting those details between a reader and the articles.",
      ],
      images: [{
        file: "journal-homepage-details",
        width: 1200,
        height: 390,
        alt: "Cropped mockup showing the Current Issues, Articles in Press, Facts & Figures, Editorial Board and Journal Archive tabs above author guidance and an indexing panel.",
        caption: "Detail from the mockup: routes into published work, the editorial board and journal figures share a navigation row. Author guidance and indexing information sit below it.",
        source: journalMockup,
        sourceLabel: "View on Dribbble",
      }],
    },
    {
      id: "outcome",
      label: "Outcome",
      heading: "One layout for recognizing, reading and evaluating a journal",
      paragraphs: [
        "The mockup shows how a journal can keep its own identity while offering the same entry points for reading, submission and publication information. It shows the design decisions, not whether the page changed reader or author behavior.",
        "I don’t have verified post-launch results for the individual journal homepage. To evaluate the design, I’d check whether readers can find a specific issue and whether prospective authors can locate submission requirements and verify indexing before starting a submission.",
      ],
    },
  ],
} satisfies Project;
