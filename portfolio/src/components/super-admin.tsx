import type { ReactNode } from "react";
import { CaseNavigation } from "@/components/case-navigation";
import { VideoEvidence } from "@/components/project-media";
import { publicAsset } from "@/lib/projects";

const mediaDirectory = "/work-media/ekb-super-admin";

const sections = [
  ["navigation", "Navigation"],
  ["journal-list", "Journal management"],
  ["subjects", "Subjects"],
  ["reporting", "Reporting"],
  ["client-review", "Client review"],
] as const;

const navigationChanges = [
  ["Add a journal", "Add a New Journal and List of Journals were separate menu links.", "Add Journal sits beside the list in Journal Management."],
  ["Find a report", "Reporting was split across several menu entries.", "Reports & Analytics groups reports by topic."],
  ["Assign a subject", "Subjects and Assign Journals to Subjects were both in the main menu.", "Subjects stays in the menu. Assignments move to Journal Details → Subjects."],
];

export function SuperAdminNavigation() {
  return <CaseNavigation sections={sections.map(([id, label]) => ({ id, label }))} />;
}

function Decision({ id, title, children, visual }: {
  id: (typeof sections)[number][0];
  title: string;
  children: ReactNode;
  visual?: ReactNode;
}) {
  const index = sections.findIndex(([sectionId]) => sectionId === id);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="case-focus case-chapter">
      <div className="case-focus__text">
        <div>
          <p className="eyebrow case-chapter__label"><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{sections[index][1]}</p>
          <h2 id={`${id}-title`} className="section-title">{title}</h2>
        </div>
        <div className="lead space-y-4">{children}</div>
      </div>
      {visual && <div className="mt-7">{visual}</div>}
    </section>
  );
}

function CaseStudyVideo({ name, title, descriptionLabel, caption, transcript }: {
  descriptionLabel: string;
  title: string;
  name: string;
  caption: string;
  transcript: string;
}) {
  return <VideoEvidence title={title} descriptionLabel={descriptionLabel} video={{
    file: `${mediaDirectory}/${name}.mp4`,
    poster: `${mediaDirectory}/${name}.webp`,
    caption,
    transcript,
  }} />;
}

function NavigationComparison() {
  return (
    <div className="menu-comparison">
      <CaseStudyVideo
        name="journal-navigation"
        descriptionLabel="Read the menu walkthrough"
        title="Navigation · From 14 menu items to nine"
        caption="Watch Add Journal move beside the list and four reporting topics appear under Reports & Analytics."
        transcript="The old menu shows 14 entries, including separate report links. In the new menu, Add Journal appears above the journal list. Reports & Analytics expands to show Performance, Articles, Submissions and AI Usage. Audit Logs sits under System Administration."
      />
      <h3>Where the tasks moved</h3>
      <p>The first two changes are shown in the animation. Assigning a subject follows the same rule for a single journal.</p>
      <ul className="menu-changes">
        {navigationChanges.map(([task, before, after]) => (
          <li key={task}>
            <h4>{task}</h4>
            <p><strong>Before</strong>{before}</p>
            <p><strong>After</strong>{after}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function JournalWalkthrough() {
  const steps = [
    ["Journal List", "Scan publication timing across rows."],
    ["Quick View", "Check the schedule, last issue and delayed-issue count."],
    ["Journal Details", "Open the full record when something needs editing."],
  ];
  return (
    <>
      <ol aria-label="Journal management walkthrough" className="grid gap-2 sm:grid-cols-3">
        {steps.map(([label, detail], index) => (
          <li key={label} className="rounded-surface bg-muted p-4">
            <strong className="text-sm"><span aria-hidden="true" className="mr-2 text-accent">{index + 1}.</span>{label}</strong>
            <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid items-start gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] md:gap-6">
        <div className="[&>.project-evidence]:mt-0">
          <CaseStudyVideo
            name="journal-list-quick-view"
            descriptionLabel="Read the Quick View walkthrough"
            title="Journal list · Checking a delay in Quick View"
            caption="Spot a delay and open Quick View without leaving the directory."
            transcript="The Journal List shows Significantly Delayed under Publish Info, separate from Enabled under Status. Quick View opens alongside the list to show more about the selected journal."
          />
        </div>
        <figure>
          <img className="rounded-control border border-border" src={publicAsset(`${mediaDirectory}/quick-view.png`)} alt="Quick View’s Publish Info shows the Next Issue Period marked Delayed, the Last Issue, the Number of Delayed Issue(s), Frequency, and View & Edit More Details." width={351} height={267} loading="lazy" />
          <figcaption className="evidence-caption">Quick View close-up: check the schedule here, or choose <strong>View &amp; Edit More Details</strong> to open the record.</figcaption>
        </figure>
      </div>
      <CaseStudyVideo
        name="journal-details"
        descriptionLabel="Read the Journal Details walkthrough"
        title="Journal details · Editing a journal record"
        caption="Journal Details opens the editable record."
        transcript="The record opens on General Info, with tabs for Subjects, Publisher, and Settings & Permissions. The walkthrough shows the contact fields in General Info and selected controls in Settings & Permissions."
      />
      <div className="mt-8 border-l-2 border-accent pl-4">
        <h3 className="font-semibold">A separate step for Publisher</h3>
        <p className="mt-1 max-w-[64ch] text-sm leading-relaxed text-muted-foreground sm:text-base">
          When EKB introduced publisher assignment, we broke the old journal creation form into stages.
          I gave <strong>Publisher</strong> its own step between <strong>Subjects</strong> and <strong>Users</strong>, so admins could establish where the journal belonged before setting up access.
        </p>
      </div>
    </>
  );
}

function ReportEvidence() {
  const table = publicAsset(`${mediaDirectory}/performance-review.png`);
  return (
    <figure className="project-evidence max-w-[810px]">
      <img className="rounded-control border border-border" src={table} alt="By Journal table headers. Editorial Metrics: Acceptance Rate, Avg Time to First Response (days), No. of Editors, No. of Reviewers. Usage Metrics (Traffic): Total Articles, Article Views, PDF Download." width={810} height={127} loading="lazy" />
      <figcaption className="evidence-caption">
        In <strong>Performance → By Journal</strong>, <strong>Editorial Metrics</strong> groups measures like acceptance rate and time to first response. <strong>Usage Metrics (Traffic)</strong> groups measures like article views and PDF downloads.{" "}
        <a className="text-link" href={table}>View the full-size table crop</a>
      </figcaption>
    </figure>
  );
}

function ReportingNavigationComparison() {
  return (
    <figure className="rounded-panel border border-border bg-card p-4 sm:p-5">
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-surface bg-neutral p-4">
          <h3 className="font-semibold">Before: separate report menus</h3>
          <dl className="mt-3 space-y-3 text-sm">
            <div>
              <dt className="font-semibold">Report</dt>
              <dd className="mt-1 text-muted-foreground">A dropdown for submission counts and details, published article counts and details, and Editorial Board.</dd>
            </div>
            <div>
              <dt className="font-semibold">Stat Report</dt>
              <dd className="mt-1 text-muted-foreground">A Group By dropdown for comparing article views and PDF downloads by country or journal.</dd>
            </div>
            <div>
              <dt className="font-semibold">User Activity Report</dt>
              <dd className="mt-1 text-muted-foreground">Two tabs: Users Action for action logs and Submission History for changes to manuscripts.</dd>
            </div>
            <div>
              <dt className="font-semibold">Reviewers / Editors Report</dt>
              <dd className="mt-1 text-muted-foreground">A separate menu entry.</dd>
            </div>
          </dl>
        </div>
        <div className="rounded-surface bg-muted p-4">
          <h3 className="font-semibold text-accent">After: analytics by topic</h3>
          <p className="mt-3 text-sm font-semibold">Reports &amp; Analytics</p>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm marker:text-accent">
            <li>Performance</li>
            <li>Articles</li>
            <li>Submissions</li>
            <li>AI Usage</li>
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">A comparison of menu structure, not a one-to-one map of individual reports.</figcaption>
    </figure>
  );
}

export function SuperAdminDecisions() {
  return (
    <>
      <Decision id="navigation" title="Put actions where the work happens" visual={<NavigationComparison />}>
        <p>The legacy menu gave similar prominence to workspaces, occasional actions and reporting tools. Opening the journal directory, adding a journal and choosing a report all started at the same level.</p>
        <p>I kept shared destinations in the main menu and moved actions closer to what they affected: the journal collection or a single record.</p>
      </Decision>
      <Decision id="journal-list" title="Give journal management a workspace" visual={<JournalWalkthrough />}>
        <p>Most journals were already registered, so I made <strong>Journal Management</strong> the starting point for working with existing titles. I put <strong>Add Journal</strong> beside the directory, where admins could still find it when they needed to register a new title.</p>
        <p>The legacy list made admins hover to check timing. I put the timing label beside the latest issue date in <strong>Publish Info</strong> and kept <strong>Status</strong> separate: a journal can be <strong>Enabled</strong> and <strong>Significantly Delayed</strong> at the same time.</p>
        <p><strong>Quick View</strong> shows the expected issue period, last issue and delayed-issue count without leaving the list. Keeping the count out of the table leaves more room for scanning, but comparing counts means opening each preview. To make changes, admins open <strong>Journal Details</strong>.</p>
      </Decision>
      <Decision id="subjects" title="Put subject management at the right level">
        <p>To maintain the system-wide catalog, admins start at <strong>Subjects</strong> in the main menu. I kept it there because those changes apply across journals.</p>
        <p>To assign subjects to one journal, admins start with that journal in <strong>Journal Management</strong> and open <strong>Journal Details → Subjects</strong>. I moved the old <strong>Assign Journals to Subjects</strong> action here so admins can see which title they’re changing.</p>
      </Decision>
      <Decision id="reporting" title="Organize reports by topic and tables by metric" visual={
        <>
          <ReportingNavigationComparison />
          <ReportEvidence />
        </>
      }>
        <p><strong>In the menu:</strong> To find <strong>Submission Count</strong>, admins first had to know it was under <strong>Report</strong>, then open a dropdown. I made <strong>Submissions</strong> a visible destination in the expanded <strong>Reports &amp; Analytics</strong> menu, so admins can start with the topic instead of the report name.</p>
        <p><strong>In the report:</strong> I kept the country and journal comparisons from <strong>Stat Report</strong> and surfaced them as <strong>By Country</strong> and <strong>By Journal</strong> in <strong>Performance</strong>. In the journal table, grouped column headers separate editorial measures from readership measures.</p>
      </Decision>
      <Decision id="client-review" title="What changed after client review">
        <p><strong>Added to Performance:</strong> EKB flagged a missing author count during review. The follow-up records that the team added it to the report.</p>
        <p><strong>Requested in review:</strong> EKB asked for a publication-timeliness filter to find new or delayed journals that might benefit from a call for papers.</p>
      </Decision>
    </>
  );
}
