import type { Project, ProjectImage } from "./projects";

function frame(file: string, node: string, width: number, height: number, alt: string, caption: string): ProjectImage {
  return {
    file: `ekb-editorial/${file}`, width, height, alt, caption,
    source: `https://www.figma.com/design/RcpBMdlrG1bIjrZZgopmEC/JS-Dashboard-1?node-id=${node}`,
  };
}

const overview = frame(
  "overview", "18676-49393", 1216, 818,
  "Editor-in-Chief overview with overdue reviews, withdrawal requests, declined revisions, papers ready for a decision and late revisions above journal statistics.",
  "Editors see overdue work and papers ready for a decision above journal statistics. All screens use sample data.",
);

export const ekbEditorial = {
  slug: "ekb-editorial",
  name: "Editor-in-Chief Dashboard",
  area: "EKB · Editorial workflows",
  title: "From peer review to an editorial decision",
  description: "A paper has one review. Is it ready for a decision? I designed EKB’s Editor-in-Chief dashboard so editors could see whose report was missing and what they could share with the author.",
  finding: {
    text: "“Last Comment Sent to Author” made a promise the data couldn’t support. I changed the label and kept the saved note separate from the outgoing letter.",
    label: "See how I handled the last comment",
    href: "#last-comment",
  },
  role: "Product designer at Notion Wave. I designed the Editor-in-Chief experience for the Egyptian Knowledge Bank (EKB).",
  scope: "Manuscript queues, submission history, reviewer feedback and revision requests on desktop and mobile.",
  collaboration: "I reviewed workflows with management and the development lead. A second designer later joined the wider editorial project and we co-led the design system.",
  tags: ["ekb", "enterprise", "design-systems", "Complex Workflows"],
  cover: overview,
  introImage: overview,
  introPlacement: "header",
  format: "Case study",
  sections: [
    {
      id: "project-focus",
      label: "01 · Triage",
      heading: "Which papers need me today?",
      paragraphs: [
        "An overdue review calls for follow-up. A paper with all its reviews in needs a decision. I gave each task its own row and showed how long the oldest review had been overdue. A count alone hides the length of the wait.",
        "I carried that distinction into the manuscript lists. A paper can be assigned to reviewers and still need more of them. I gave those papers their own queue so the editor can find them even when the status column says “Assigned to Reviewers”.",
      ],
      images: [frame(
        "queue", "15312-1275215", 1600, 550,
        "The Requiring Additional Reviewers list contains manuscripts whose status is Assigned to Reviewers.",
        "The list title tells the editor what to do. The status in each row records what has already happened.",
      )],
    },
    {
      id: "history",
      label: "02 · Submission history",
      heading: "Has everyone weighed in?",
      paragraphs: [
        "One reviewer recommends a minor revision. The other has yet to respond to a reminder. Showing only “Minor Revision” could make a partial review look complete.",
        "I grouped the responses under Peer Review and marked the current stage in the manuscript history. When the paper moves to “EIC Decision”, the editor can see that the journal is waiting on them.",
      ],
      evidenceLayout: "split",
      images: [
        frame("peer-review", "9154-174018", 963, 224,
          "Peer Review is overdue. One reviewer submitted a minor revision recommendation and the other has yet to respond.",
          "During peer review, the editor can check each response alongside the deadline."),
        frame("editor-decision", "9168-209849", 963, 115,
          "The current stage is now EIC Decision, waiting for the Editor-in-Chief.",
          "At the decision stage, the next action belongs to the editor."),
      ],
    },
    {
      id: "comments",
      label: "03 · Reviewer comments",
      heading: "What should the author see?",
      paragraphs: [
        "A reviewer might ask the author to update a figure and leave a longer note for the editor. I separated those audiences on the reviewer card. Editors can expand the note, inspect files and choose which recommendations to share.",
        "For the engineering handoff, I specified that “Insert Reviewer Comments” adds the text to the message and moves focus to that field. The editor can check the wording immediately.",
      ],
      evidenceLayout: "split",
      images: [frame("recommendation", "19203-412392", 770, 501,
        "A reviewer card separates the comment for the editor from a shorter request for the author to update Figure 3.",
        "Including a reviewer’s evaluation is a separate choice from inserting a comment into the letter.")],
    },
    {
      id: "last-comment",
      label: "04 · Legacy data",
      heading: "Why I dropped “Sent to Author”",
      paragraphs: [
        "The old system used one field for both internal notes and messages to authors. I changed “Last Comment Sent to Author” to “Last Comment” and kept the saved text visible above an empty message field. The editor can refer to the note without carrying it into the next letter.",
        "The new label still leaves the recipient unknown. I documented a follow-up to flag internal notes wherever the data supports it.",
      ],
      links: [{ label: "Try drafting a reply in the Journal Lab", href: "https://mahdiye.github.io/vibe-coding-lab/#last-comment" }],
      evidenceLayout: "split",
      illustration: "last-comment",
    },
    {
      id: "revision",
      illustration: "revision-request",
      label: "05 · Mobile decisions",
      heading: "A final check before requesting a revision",
      paragraphs: [
        "On a phone, the editor can reach the end of a long form with the manuscript title and deadline out of view. I kept “Send Request” at the bottom of the screen and added a confirmation with the manuscript ID, revision type, deadline and email status.",
        "That adds a tap. It also gives the editor a chance to catch a wrong deadline or an unintended email while the draft is still editable.",
      ],
    },
    {
      id: "refinements",
      label: "06 · Table refinements",
      heading: "Keep the paper in view as the table grows",
      paragraphs: [
        "In the first version, checking a column on the far right could mean scrolling to the bottom for the scrollbar, then back up to find the row. By then the manuscript title could be off screen.",
        "I explored pinning the title and ID, keeping the scrollbar at the bottom of the viewport and letting editors hide columns. Freezing a column costs horizontal space, so I kept long comments out of the grid. Editors can open them from the row and close them in place.",
      ],
      evidenceLayout: "split",
      images: [
        frame("columns", "14283-598078", 1160, 900,
          "Reviewer Reports table with the manuscript column pinned on the left and a horizontal scrollbar along the bottom.",
          "The pinned column identifies the paper while the editor compares reviewer status and dates."),
        frame("comments", "16964-163961", 960, 436,
          "Comments and Notations dialog groups reviewer feedback by recipient and has a Close button.",
          "A separate reading view gives each comment room without making every row taller."),
      ],
    },
    {
      id: "evaluation",
      label: "Evaluation",
      heading: "Can editors spot a missing report and protect a private note?",
      paragraphs: [
        "I’d give editors two similar papers, one with a missing report and one ready for a decision. I’d check which paper they choose, then ask them to prepare a revision request and explain exactly what the author will receive.",
        "For a rollout, I’d compare the time from the last required report to the decision before and after the change. I’d also track how often editors miss a report or include a private note in the exercise. I don’t have verified post-launch data for this workflow.",
      ],
    },
  ],
} satisfies Project;
