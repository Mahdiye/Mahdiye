import type { Project, ProjectImage } from "./projects";

const source = "https://spice-book-586.notion.site/Pnashr-2019-47994a7a610c4bffb722b7cd754df45f";

function board(file: string, width: number, height: number, block: string, alt: string, caption: string): ProjectImage {
  return {
    file: `pnashr-${file}`,
    originalFile: `pnashr-${file}.jpg`,
    width,
    height,
    alt,
    caption,
    source: `${source}#${block}`,
  };
}

const preview = board("preview", 1600, 1200, "825009fac2c84672921909e42616aa39",
  "Four Persian Android screens showing book browsing, medical specialty categories and two views of a video detail page.",
  "Original 2019 design preview: browse books or medical specialties, then open a video to see its instructor, free preview and price.");

export const pnashr = {
  slug: "pnashr",
  name: "Pnashr",
  area: "Medical education",
  title: "Pnashr: Finding and returning to medical learning",
  description: "I redesigned Pnashr’s Persian-language Android app so learners could browse by format or specialty, return to resources in their Library, and preview a video before buying it.",
  role: "Solo UX/UI designer · Research, prototyping, usability testing and visual design",
  scope: "2019 · Android catalog, Library and content details",
  collaboration: "I reviewed patterns from other learning apps with the product owner.",
  tags: ["Mobile Design"],
  cover: {
    file: "pnashr",
    width: 1600,
    height: 1200,
    alt: "Pnashr Android designs for browsing medical resources and opening a video.",
    caption: "Android design showcase.",
    source: "https://dribbble.com/shots/16449079-PNashr",
  },
  introImage: preview,
  format: "Case study",
  finding: { text: "A free 15-minute preview sits beside the paid offer in the redesign. Medical learners can judge an instructor’s teaching before spending money on a course.", label: "See the preview and purchase design", href: "#browse-and-preview" },
  draft: true,
  sections: [
    {
      id: "research",
      label: "Brief & research",
      heading: "Understand how learners find and use study materials",
      paragraphs: [
        "Pnashr published videos, podcasts and books by physicians and university professors. The Android redesign focused on how people found those materials, decided what was worth their time, and came back to what they were already studying.",
        "After a Pnashr conference, I watched people use the existing app, gave them tasks to try and asked where they got stuck. I followed up with 10 phone interviews about their education, study and exam-prep habits, goals and frustrations.",
        "I also reviewed Coursera, Apple Books and Udemy. Two patterns I discussed with the product owner made it into the design: categories for finding something new and a Library for getting back to something familiar.",
      ],
    },
    {
      id: "library",
      label: "01 · Library",
      heading: "Give returning learners a place to pick up where they left off",
      paragraphs: [
        "The catalog is for finding something new. I gave the Library its own place in the bottom navigation so learners wouldn’t have to browse the catalog again to find something they had saved or bought.",
        "I explored two ways to organize that space: a Library home with rows for recent purchases, in-progress and bookmarked items, and a more compact layout that surfaced in-progress and bookmarked items above a list of collections. The board also shows filters for narrowing a larger Library by format, activity or specialty.",
      ],
      evidenceLayout: "split",
      images: [
        board("wireframes", 988, 2456, "aeb79ecb97c24ef38b96712773f778f9",
          "Two Library layout explorations, a filter panel with format and activity options, and a content detail wireframe.",
          "Library wireframes: one layout puts more content on the page; the other gives in-progress and bookmarked items priority and lets learners open other collections as needed."),
      ],
    },
    {
      id: "browse-and-preview",
      label: "02 · Browse & preview",
      heading: "Make resources easier to find and evaluate before purchase",
      paragraphs: [
        "I gave videos, books and podcasts their own tabs so someone looking for a book didn’t have to scan a mixed feed. Within the video tab, specialty tiles offered another route in for learners who knew their topic, such as surgery or cardiology.",
        "On video details, I put the instructor, duration and a free 15-minute preview near the top. The preview and the priced purchase button are separate actions: learners can sample the teaching before deciding whether to buy. The longer detail view also shows a description and related videos.",
      ],
      evidenceLayout: "split",
      images: [
        board("final", 2155, 4447, "c3ab2edab9344449aa44be5b383d112c",
          "Earlier and redesigned Pnashr screens, with home and catalog designs above and video detail designs below.",
          "The original comparison board puts earlier screens on the left and redesigns on the right. Read the top half for browsing and the bottom half for the preview and purchase actions."),
      ],
    },
    {
      id: "style-guide",
      label: "03 · Visual patterns",
      heading: "Reuse the same controls across formats",
      paragraphs: [
        "I documented the palette, format tabs, bottom navigation, cards and icons in a style guide for the right-to-left interface. Video thumbnails and book covers could look different while sharing navigation and bookmark patterns.",
        "The guide also shows how the outlined preview and filled purchase button distinguish trying a video from paying for it.",
      ],
      evidenceLayout: "split",
      images: [
        board("style-guide", 1395, 2984, "8ae1804d8444452e91f3ed9c1b697424",
          "Pnashr style guide with color swatches, Persian format tabs, bottom navigation, content cards, buttons and icons.",
          "Original style guide: colors at the top, reusable controls in the middle, and icons at the bottom."),
      ],
    },
    {
      id: "reflection",
      label: "Reflection",
      heading: "What I’d verify today",
      paragraphs: [
        "The archive shows the wireframes and visual redesign, but doesn’t confirm which changes shipped or how they affected learners. The Library board documents concepts, not a released flow.",
        "I’d test whether a learner with an upcoming exam can find a resource in their specialty, distinguish a free preview from a purchase, and return to a saved or in-progress item without searching the catalog again.",
      ],
      links: [
        { label: "Read the original 2019 notes", href: source },
        { label: "View the design showcase on Dribbble", href: "https://dribbble.com/shots/16449079-PNashr" },
      ],
    },
  ],
} satisfies Project;
