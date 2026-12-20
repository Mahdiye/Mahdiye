import type { Project, ProjectImage } from "./projects";

const projectNotes = "https://spice-book-586.notion.site/Goki-Spaces-131d45c087e180fca948cb68e1eaef1e";
const appStore = "https://apps.apple.com/us/app/goki-spaces/id1489178898";

const publishedScreens: ProjectImage = {
  file: "goki-spaces",
  width: 1440,
  height: 900,
  alt: "Published Goki Spaces mobile screens for managing rooms and reviewing lock access logs.",
  caption: "Published product screens from the Goki Spaces App Store listing.",
  source: appStore,
};

const designBoard: ProjectImage = {
  file: "goki-design-board",
  width: 1600,
  height: 1200,
  alt: "Goki Spaces design board showing device selection, room and lock status, PIN management, access duration and login.",
  caption: "Design board from the project archive. The device cards show separate entry points for Smart Lock and Smart Disc; the other screens show the wider staff app, not a step-by-step pairing flow.",
  source: `${projectNotes}#131d45c087e1804d8c76fef33fce6cec`,
};

const discoveryBoard: ProjectImage = {
  file: "goki-discovery-board",
  width: 2048,
  height: 960,
  alt: "Discovery board showing three issues in the earlier app: unclear lock setup instructions, confusion over PINs and lock audits, and screens crowded with options.",
  caption: "Discovery board with earlier screens. The Add Lock screens on the left show the onboarding problem; PIN management and crowded screens on the right document wider app friction.",
  source: `${projectNotes}#131d45c087e18049bdb7c4af4dffb1d6`,
};

export const gokiSpaces = {
  slug: "goki-spaces",
  name: "Goki Spaces",
  area: "Hospitality operations",
  title: "Helping hotel staff connect their first smart lock",
  finding: { text: "Project notes report a 25% increase in setup success after the pairing redesign. The baseline and measurement window weren’t recorded.", label: "Read the reported outcomes", href: "#outcome" },
  description: "I co-designed a guided Android setup flow to help hospitality staff pair smart locks without having to guess what to do next.",
  role: "Product designer · Co-designed the setup flow and led usability testing and iteration decisions",
  scope: "Android · Smart lock pairing and setup",
  collaboration: "I worked with the product manager, another designer and Android engineers.",
  tags: ["Mobile Design", "Complex Workflows"],
  cover: publishedScreens,
  introImage: designBoard,
  format: "Case study",
  draft: true,
  sections: [
    {
      id: "problem",
      label: "Problem",
      heading: "Pairing was an early hurdle for staff",
      paragraphs: [
        "Hospitality staff use Goki Spaces to set up locks, manage guest PINs and review access activity. This project focused on setup: before staff could manage access from the app, they needed to connect the hardware.",
        "The existing flow was built to get staff through pairing quickly, but it didn’t explain the sequence clearly, especially for Smart Disc. Staff dropped off during onboarding, creating an activation and support problem. Our goal was to help more staff finish setup and make it easier to learn.",
      ],
    },
    {
      id: "discovery",
      label: "Discovery",
      heading: "The problem wasn’t the number of steps",
      paragraphs: [
        "As a team, we interviewed support and product stakeholders, reviewed support tickets, and ran user interviews and usability tests. I helped synthesize the findings and translate recurring points of confusion into interaction problems we could address.",
        "The order the app expected didn’t match how staff thought about pairing a device. The earlier Add Lock screens show both a list of nearby locks and instructions to wake the hardware, but the relationship between those actions wasn’t clear. We shifted the goal from getting through setup quickly to making the next action clear at each step.",
      ],
      images: [discoveryBoard],
    },
    {
      id: "setup-sequence",
      label: "01 · Setup sequence",
      heading: "Guide staff through pairing in order",
      paragraphs: [
        "We replaced the flexible flow with a guided sequence. I helped define how staff moved from one step to the next so they didn’t have to infer which action came first. The design board shows a concrete example at the start: Smart Lock and Smart Disc have their own connection entry points, labeled with the device names and pictured hardware.",
        "The trade-off was less flexibility for staff who already knew the setup process. The team prioritized making the first setup easier to follow.",
      ],
    },
    {
      id: "interaction-design",
      label: "02 · Interaction design",
      heading: "Make one action clear; show other options when they apply",
      paragraphs: [
        "I simplified the instructions and gave each screen a clear primary action. Rather than show every option up front, we surfaced advanced or conditional actions only when they were relevant to the current step.",
        "That gave experienced users less immediate control and added branching logic for Android engineering. In return, first-time staff had fewer irrelevant choices to sort through while pairing a device.",
      ],
    },
    {
      id: "testing",
      label: "Testing & iteration",
      heading: "Watch where staff hesitate, then test the change",
      paragraphs: [
        "I led usability sessions and looked for recurring hesitation or confusion. After each round, I proposed changes to the interface or the flow, refined the interactions with the team and used the next round to check whether the changes addressed the friction we’d seen.",
      ],
    },
    {
      id: "outcome",
      label: "Outcome",
      heading: "Clearer guidance mattered more than a shorter flow",
      paragraphs: [
        "The project notes report a 25% increase in setup success, a 12% increase in app usage and a 50% reduction in what the notes call the “learning curve.” The notes don’t specify baselines, the measurement window or how the learning curve was defined, so these are reported figures rather than verified launch results.",
        "My takeaway: when an app guides someone through a task that also involves physical hardware, removing steps isn’t always the answer. First, make it clear what to do on the device, what to do in the app and when to move between the two.",
      ],
      links: [{ label: "View the original project notes", href: projectNotes }],
    },
  ],
} satisfies Project;
