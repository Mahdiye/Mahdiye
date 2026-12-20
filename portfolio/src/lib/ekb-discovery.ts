import type { Project, ProjectImage } from "./projects";

const source = "https://spice-book-586.notion.site/Reframing-Discoverability-Business-Visibility-in-an-Academic-Platform-352d45c087e180548193d8f23ac74537";

function screenshot(file: string, height: number, block: string, alt: string, caption: string): ProjectImage {
  return {
    file: `ekb-discovery-${file}`,
    width: 2048,
    height,
    alt,
    caption,
    source: `${source}#${block}`,
  };
}

export const featuredJournalCards = screenshot("featured", 1425, "352d45c087e180668b02d730f0745647",
  "Featured Journals with sorting tabs and cards for Arabic- and English-language titles.",
  "Journal previews give readers enough context to compare titles before opening an individual journal site.");

export const ekbDiscovery = {
  slug: "ekb-discovery",
  name: "Journal Discovery Platform",
  area: "Collection-level discovery",
  title: "Put article search first and still show EKB’s reach",
  finding: { text: "Marketing needed the collection’s reach to be visible. Readers needed a way in. A compact row of totals beside search met both needs in the design without putting a promotional screen first.", label: "Compare the homepage explorations", href: "#exploration" },
  description: "I redesigned the Egyptian Knowledge Bank’s journals homepage so readers could find a starting point quickly and see the scale of the collection without having to look for it.",
  role: "Design lead for the collection homepage; I defined the content hierarchy and designed the discovery paths and journal previews.",
  scope: "Collection homepage: search entry point, subject browsing, journal previews, and platform statistics.",
  collaboration: "I aligned priorities across business, marketing and product, and reviewed early concepts with program and product managers.",
  tags: ["ekb", "discovery"],
  cover: {
    file: "journal-discovery",
    width: 1395,
    height: 1134,
    alt: "EKB journal discovery design showing the collection homepage, a journal preview and a global readership map.",
    caption: "The redesigned EKB journals homepage and selected discovery components.",
    source: "https://dribbble.com/shots/27334920-Academic-Platform-Landing-Page",
  },
  introImage: screenshot("hero", 1044, "352d45c087e18088bc1ecc1c29b05509",
    "Redesigned EKB homepage with a prominent article search field and a compact row of platform totals below it.",
    "The redesigned opening screen in staging: search takes the lead and a compact row shows platform scale. The figures shown here are not current platform totals."),
  format: "Case study",
  draft: true,
  sections: [
    {
      id: "the-brief",
      label: "The brief",
      heading: "The old homepage could list journals. It didn’t show the reach of the collection.",
      paragraphs: [
        "On the old collection homepage, a long subject list dominated the left column. Article search sat in a separate box beside it, while journal counts, views and downloads were tucked beneath the subject list. Readers could browse, but the page gave them little help choosing where to start or understanding the scale of the platform.",
        "The project notes recorded different needs: readers wanted faster access to relevant content, journals wanted to be easier to find, and business and marketing teams wanted the platform’s scale and activity to be more visible. The challenge was to meet that last need without making readers go through a promotional layer before reaching the collection.",
      ],
      images: [
        screenshot("legacy", 1864, "352d45c087e18048bfe6f30ec5b5b17a",
          "Legacy EKB homepage with an article search box beside a long subject list and a statistics box below the list.",
          "Before: the subject list took up most of the sidebar. The statistics box was at the bottom of the page."),
      ],
    },
    {
      id: "exploration",
      label: "Exploration",
      heading: "I explored what should come first",
      paragraphs: [
        "In early concepts, I explored different ways to arrange search, subject browsing, featured journals and readership data. Some brought the map close to the top; others gave more space to subjects or individual journals. I brought an initial iteration to program and product managers for review.",
        "I used the explorations to separate two questions: what can I do here, and what makes this collection worth exploring? Search needed to answer the first. A short row of platform totals could answer the second without giving the full analytics section equal weight.",
      ],
      images: [
        screenshot("iterations", 1926, "352d45c087e180d68f9edd1d73256d60",
          "Three early homepage concepts comparing the placement of search, subject browsing, journal cards and readership data.",
          "Early concepts compared different page orders before I settled on the homepage hierarchy."),
      ],
    },
    {
      id: "search-and-scale",
      label: "01 · Search and scale",
      heading: "Give search the lead. Show platform scale beside it.",
      paragraphs: [
        "I made search the main action in the first screen. The compact row of journal, issue, view and download totals near it shows the breadth and activity of the collection without competing with the search field.",
        "That distinction mattered: search helps a reader act immediately; the totals help them understand what they’re searching. Detailed readership data gets its own space farther down the page.",
      ],
      links: [{ label: "See the redesigned opening screen", href: "#design-preview" }],
    },
    {
      id: "browsing",
      label: "02 · Browsing",
      heading: "Let readers start without a query",
      paragraphs: [
        "I kept subject browsing but moved it out of the sidebar and into its own section. A reader can start from a discipline rather than having to know a journal title or search term. Featured journals offer a second route, with tabs for recent, most-viewed and most-downloaded titles.",
        "I designed each journal card as a preview. The title, cover, subject and publication details help readers decide whether to open the journal’s own site, without turning the collection homepage into a full record for every title.",
      ],
      images: [
        screenshot("subjects", 911, "352d45c087e1801f971bf18b0146377c",
          "Journal Subjects section with a discipline grid and controls for card, chart and pie views.",
          "Subjects became a dedicated browsing route rather than a long sidebar list."),
        featuredJournalCards,
      ],
    },
    {
      id: "activity-and-reach",
      label: "03 · Activity and reach",
      heading: "Make readership data useful beyond the headline numbers",
      paragraphs: [
        "I designed a separate statistics section for readers who want to understand the platform’s reach in more detail. The map gives views and downloads a geographic context, while the Top Authors section offers a way into individual contributors’ work and their articles.",
        "Keeping these sections below search and browsing lets the homepage show what’s active without asking everyone to engage with the data first.",
      ],
      images: [
        screenshot("reach", 1458, "352d45c087e1800692fde923101562ed",
          "Global Reach tab showing views, downloads and a country-level activity map.",
          "The Global Reach view breaks aggregate activity down by country."),
        screenshot("authors", 1275, "352d45c087e180079427feede3b1efd9",
          "Top Authors section with contributor cards and an expanded panel linking to a contributor’s top articles.",
          "Top Authors uses activity data to create another route into articles and author profiles."),
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      heading: "The design made more starting points visible",
      paragraphs: [
        "The redesigned homepage shows search, subject browsing and featured journals as distinct ways into the collection. It places platform totals near search and gives more detailed readership data its own section. That’s the change the before-and-after screens demonstrate.",
        "The platform totals describe the size and use of EKB’s collection, not the effect of this redesign. I don’t have verified before-and-after engagement data for this case study. To evaluate it, I’d compare search use and visits to journal pages from each homepage entry point.",
      ],
      links: [{ label: "Read the original project notes in Notion", href: source }],
    },
  ],
} satisfies Project;
