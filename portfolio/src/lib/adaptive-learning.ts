import type { Project, ProjectImage } from "./projects";

const source = "https://spice-book-586.notion.site/AI-Powered-Adaptive-Learning-2c7d45c087e18040b56fc77f36d81910";
const sourceBlock = (id: string) => `${source}#${id.replaceAll("-", "")}`;

function evidence({ file, block, ...image }: Omit<ProjectImage, "source"> & { block: string }): ProjectImage {
  return { ...image, file: `adaptive-learning/${file}`, source: sourceBlock(block) };
}

export const adaptiveLearning = {
  slug: "ai-powered-adaptive-learning",
  name: "AI-Powered Adaptive Learning",
  area: "Lernito · AI in education",
  title: "What should I study next?",
  description: "At Lernito, I designed an AI-guided learning loop that used course material and assessment results to help students decide what to study next.",
  role: "Senior Product Designer · Discovery, UX architecture, interaction design and MVP validation",
  scope: "Lernito · Web and mobile · 2024–2025",
  collaboration: "Product manager, CTO, R&D, engineering, QA and sales",
  tags: ["ai", "analytics", "discovery", "Web & Mobile"],
  format: "Case study",
  finding: { text: "Interviews with learners who left the live MVP changed our priorities. We revised the first session to explain where to start and why a recommendation was worth following.", label: "See what the MVP taught us", href: "#mvp-validation" },
  featured: true,
  cover: {
    file: "ai-topic-explorer",
    width: 1600,
    height: 1200,
    alt: "AI Topic Explorer concept with topic cards, a journey summary and optional chat.",
    caption: "AI Topic Explorer concept. Learners can start by choosing a topic without having to write a prompt.",
    source: sourceBlock("353d45c0-87e1-80f6-a386-de81e4173ae5"),
  },
  focus: {
    heading: "A score ended the session. It didn’t tell students what to do next.",
    paragraphs: [
      "Lernito already had courses, a question bank and exam tools. Students could finish a lesson or get a score and still be unsure which concepts they understood. Teachers were doing the work of selecting questions, balancing difficulty and interpreting results by hand.",
      "Instead of asking where to add AI, we asked where students needed help making a decision. I mapped the journey across lessons, assessments and results, then designed ways for each step to inform the next.",
    ],
  },
  sections: [
    {
      id: "discovery",
      label: "Discovery",
      heading: "Find the gap between feedback and action",
      paragraphs: [
        "The product manager and I reviewed education research, user reviews and community feedback, and benchmarked local and global learning platforms. We compared how they handled tutoring, personalization, assessment and feedback.",
        "Many of the products we reviewed delivered content or reported results. Fewer linked those results to a specific study action. That gave us a direction: use performance feedback to help learners decide what to revisit, not just tell them how they did.",
      ],
      images: [evidence({
        file: "benchmark", width: 1972, height: 798, block: "37dd45c0-87e1-802d-8d3f-c6421b04a795",
        alt: "Competitive comparison of learning products across content, personalization, engagement and assessment feedback.",
        caption: "Competitive research excerpt. We compared how products such as Khan Academy and Quizlet personalized learning and gave feedback.",
      })],
    },
    {
      id: "learning-loop",
      label: "Learning loop",
      heading: "Organize around goals instead of tools",
      paragraphs: [
        "The old navigation separated courses, the question bank, exams and reports. I proposed three entry points based on what the learner came to do: Learn for lessons and explanations, Practice for quizzes and exercises, and Progress for weak topics and recommended next steps.",
        "The three areas work as a loop: an assessment gives learners evidence about a weak topic, and the report sends them back to relevant material or practice. We kept that logic consistent across web and mobile while adapting the interfaces to each platform.",
      ],
      images: [evidence({
        file: "flow", width: 2048, height: 725, block: "37dd45c0-87e1-80e9-903d-f5093078e1fd",
        alt: "Branching design flow from sign-in and topic selection to course entry.",
        caption: "Early flow map. I traced different routes into a course to see where the product could guide learners without making them start over.",
      })],
    },
    {
      id: "learn",
      label: "Learn",
      heading: "Give students a source they can check",
      paragraphs: [
        "I designed the assistant to summarize lessons, explain difficult concepts and suggest practice without making learners leave the course. For course explanations, we chose to reference the learner’s materials rather than search the open web.",
        "That limited the range of sources, but gave students a concrete place to check an answer against what they had been taught.",
      ],
      images: [evidence({
        file: "lesson", width: 1440, height: 1090, block: "37dd45c0-87e1-8062-80c8-f34b087e2cca",
        alt: "Course assessment with a hint action and an AI assistant pane alongside the question.",
        caption: "Course workspace exploration. The assistant sits alongside the activity so learners can ask for help without losing their place.",
      })],
    },
    {
      id: "practice",
      label: "Practice",
      heading: "Let AI draft an assessment. Keep the final call with teachers.",
      paragraphs: [
        "The exam builder was designed to suggest questions using the topic, learning objective, difficulty and student performance. We chose a semi-automated workflow so teachers could review what the system suggested and decide what went into the assessment.",
        "A related quiz concept applied the same idea to setup: show the suggested topic, goal and difficulty as editable defaults instead of hiding those choices while the quiz is being prepared.",
      ],
      images: [evidence({
        file: "quiz", width: 1440, height: 1044, block: "37dd45c0-87e1-80d0-8990-de8f935830c1",
        alt: "Quiz setup concept with edit controls for the topic, goal, time limit, difficulty and question settings.",
        caption: "Quiz setup exploration. The suggested settings are visible and editable while the quiz is being prepared.",
      })],
    },
    {
      id: "progress",
      label: "Progress",
      heading: "Turn a weak topic into a next step",
      paragraphs: [
        "I designed the progress report to connect weak concepts and performance patterns to a small set of useful actions. Instead of adding more charts, we put suggested practice and relevant study material next to the results.",
        "The recommendation should also explain why it appeared. For example, if recent algebra assessments showed difficulty with quadratic equations, the report could suggest revisiting that topic and point to the assessments behind the suggestion.",
      ],
      images: [evidence({
        file: "analytics-detail", width: 1440, height: 1024, block: "37dd45c0-87e1-806f-9851-e36ce41d5a5e",
        alt: "Progress report concept with recommended practice, videos and study materials directly below assessment results.",
        caption: "Progress report exploration. Recommendations sit directly below the results and offer ways to act on them.",
      })],
    },
    {
      id: "mvp-validation",
      label: "MVP validation",
      heading: "Students saw the value in testing but rarely completed the flow on their own",
      paragraphs: [
        "In moderated sessions, participants understood the value of personalized guidance. After the MVP went live, we reviewed Hotjar behavior and feedback. People explored the experience, but few completed the intended learning flow.",
        "We interviewed learners who had dropped out. They were unsure where to start, didn’t immediately see what a recommendation would do for them, or couldn’t fit the new flow into how they already studied.",
      ],
      images: [evidence({
        file: "heatmap", width: 1500, height: 1024, block: "37dd45c0-87e1-8062-b798-e3c0629f803f",
        alt: "Desktop Hotjar click heatmap of the Persian-language MVP, with activity around the bottom input and page controls.",
        caption: "Early desktop click heatmap. It showed where people interacted with the entry screen; follow-up interviews helped explain why they stopped.",
      })],
    },
    {
      id: "iteration",
      label: "Iteration",
      heading: "Make it easier to get started",
      paragraphs: [
        "We simplified onboarding and clarified where to begin. We also made the reasons behind recommendations and the learner’s progress easier to see, so the benefit didn’t depend on making it all the way through the loop first.",
      ],
      images: [evidence({
        file: "welcome", width: 1776, height: 338, block: "37dd45c0-87e1-80bc-933e-fba45c2af406",
        alt: "Three illustrated welcome screens from the Persian-language Lernito onboarding design.",
        caption: "Revised welcome flow, excerpted from the second iteration of the Lernito onboarding designs.",
      })],
    },
    {
      id: "outcome",
      label: "Outcome",
      heading: "The first step mattered as much as the recommendation",
      paragraphs: [
        "The initiative reached MVP validation but did not roll out more broadly at Lernito after business priorities shifted. The available evidence shows where learners got stuck and how we responded. It doesn’t establish that the redesign improved completion, learning outcomes or teacher efficiency.",
        "The lesson I took forward: a recommendation has to fit the moment a learner is already in. It needs a visible reason and an action they can take without learning a new workflow first. The original concept later informed Wissero, a separate venture.",
      ],
      links: [
        { label: "Read the original project notes and see more designs", href: source },
        { label: "Read my update on Wissero", href: "https://www.linkedin.com/posts/mahdieh-hosseini-zadeh-84023255_its-exciting-to-see-how-far-this-vision-ugcPost-7470523120970514432-m8qJ/" },
      ],
    },
  ],
} satisfies Project;
