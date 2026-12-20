import type { ReactNode } from "react";
import { CaseNavigation } from "@/components/case-navigation";
import { CaseRecordings, CaseStudyVideo } from "@/components/super-admin-media";
import { publicAsset } from "@/lib/projects";

const mediaDirectory = "/work-media/ekb-super-admin";

const sections = [
  ["navigation", "Navigation"],
  ["journal-list", "Journal Management"],
  ["publisher-management", "Publisher Management"],
  ["subjects", "Subjects"],
  ["reporting", "Reporting"],
  ["client-review", "Client Review"],
] as const;

const navigationChanges = [
  ["Add a New Journal and List of Journals were separate links", "Add Journal sits beside the list in Journal Management"],
  ["Subjects and Assign Journals to Subjects were both top-level links", "Subjects stays in the main menu; assignments move to Journal Details → Subjects"],
  ["Reporting was split across several menu entries", "Reports & Analytics gives analytics topics a shared home"],
];

export function SuperAdminNavigation() {
  return <CaseNavigation sections={sections.map(([id, label], index) => ({ id, label: `${String(index + 1).padStart(2, "0")} — ${label}` }))} />;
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

function NavigationComparison() {
  return (
    <figure className="rounded-2xl border border-border bg-card p-3 sm:p-5">
      <table className="w-full table-fixed border-separate border-spacing-1 text-left text-sm sm:border-spacing-2">
        <thead>
          <tr>
            <th scope="col" className="px-2 py-1 sm:px-3">Before</th>
            <th scope="col" className="w-[53%] px-2 py-1 text-accent sm:px-3">After</th>
          </tr>
        </thead>
        <tbody>
          {navigationChanges.map(([before, after]) => (
            <tr key={before}>
              <td className="rounded-lg bg-[#f4f2f5] p-2 align-top wrap-break-word sm:p-3">{before}</td>
              <td className="rounded-lg bg-muted p-2 align-top wrap-break-word sm:p-3">{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption className="mt-2 px-2 pb-1 text-sm text-muted-foreground">Where each task starts before and after the redesign.</figcaption>
    </figure>
  );
}

function JournalWalkthrough() {
  const steps = [
    ["Journal List", "Scan and compare titles."],
    ["Quick View", "Inspect one journal in context."],
    ["Journal Details", "Edit and manage the full record."],
  ];
  return (
    <>
      <ol aria-label="Journal management walkthrough" className="grid gap-2 border-y border-border py-3 sm:grid-cols-3">
        {steps.map(([label, detail], index) => (
          <li key={label}>
            <strong className="text-sm"><span aria-hidden="true" className="mr-2 text-accent">{index + 1}.</span>{label}</strong>
            <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
          </li>
        ))}
      </ol>
      <div className="mt-5 grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,17rem)] lg:gap-6">
          <CaseStudyVideo
            name="journal-list-quick-view"
            caption="Quick View opens beside the list, keeping the selected journal in context."
            transcript="The Journal List shows Significantly Delayed under Publish Info, separate from Enabled under Status. Quick View opens alongside the list to show more about the selected journal."
          />
        <figure>
          <img className="rounded-md border border-border" src={publicAsset(`${mediaDirectory}/quick-view.png`)} alt="Quick View’s Publish Info shows the Next Issue Period marked Delayed, the Last Issue, the Number of Delayed Issue(s), Frequency, and View & Edit More Details." width={351} height={267} loading="lazy" />
          <figcaption className="evidence-caption">Publish Info shows the expected issue period, last issue and delayed-issue count. <strong>View &amp; Edit More Details</strong> opens the record.</figcaption>
        </figure>
      </div>
      <CaseStudyVideo
        name="journal-details"
        caption="Journal Details separates contact fields in General Info from controls in Settings &amp; Permissions."
        transcript="The record opens on General Info, with tabs for Subjects, Publisher, and Settings & Permissions. The walkthrough shows the contact fields in General Info and selected controls in Settings & Permissions."
      />
    </>
  );
}

function PublisherWorkflow() {
  const steps = ["General Information", "Subjects", "Publisher", "Users", "Settings & Permissions"];
  return (
    <div className="space-y-7">
      <div className="grid items-start gap-5 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] md:gap-10">
        <figure className="bg-muted px-5 py-4 text-sm">
          <figcaption className="mb-3 font-semibold">Publisher hierarchy · example branches</figcaption>
          <ul aria-label="Example publisher hierarchy">
            <li>
              <strong className="text-accent">Organization</strong>
              <ul className="ms-2 border-s border-primary/40">
                {["A", "B"].map(branch => (
                  <li key={branch} className="relative pt-2 ps-5 before:absolute before:start-0 before:top-[1.15rem] before:w-3 before:border-t before:border-primary/40">
                    <span className="font-semibold">Sub-Organization {branch}</span>
                    <ul className="ms-2 border-s border-primary/40">
                      <li className="relative ps-5 pt-1 text-muted-foreground before:absolute before:start-0 before:top-[0.9rem] before:w-3 before:border-t before:border-primary/40">Division {branch}1</li>
                    </ul>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </figure>
        <div className="space-y-2">
          <h3 className="font-semibold">Building the hierarchy incrementally</h3>
          <p>In <strong>Super Admin → Publishers</strong>, I designed a workflow for selecting an existing publisher or creating a record under its parent. Administrators could return to an organization to add child records later.</p>
          <dl className="space-y-1 border-s-2 border-primary ps-4 text-sm">
            <div><dt className="inline font-semibold">Save: </dt><dd className="inline">Store the current level and return later.</dd></div>
            <div><dt className="inline font-semibold">Save &amp; Next: </dt><dd className="inline">Store the current level and continue to the next level, where applicable.</dd></div>
          </dl>
        </div>
      </div>
      <div className="space-y-3">
        <h3 className="font-semibold">Assigning a publisher during journal setup</h3>
        <p className="max-w-[75ch]">I made <strong>Publisher</strong> the third step in journal creation, so administrators could establish the journal’s organizational relationship before configuring user access.</p>
        <ol aria-label="Journal creation steps" className="grid gap-1 text-sm md:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step} className={`flex items-baseline gap-2 border-s-2 px-3 py-2 md:border-s-0 md:border-t-2 ${step === "Publisher" ? "border-primary bg-muted font-semibold text-accent" : "border-border text-muted-foreground"}`}>
              <span aria-hidden="true">{index + 1}.</span>{step}
            </li>
          ))}
        </ol>
        <p className="max-w-[75ch]">For an existing journal, administrators could change its association in <strong>Journal Management → Journal Details → Publisher</strong>.</p>
      </div>
      <p className="evidence-caption"><strong>Workflow review:</strong> I reviewed the sequence with the team member who entered and maintained publisher records. They confirmed it matched how they worked.</p>
    </div>
  );
}

function ReportEvidence() {
  const table = publicAsset(`${mediaDirectory}/performance-review.png`);
  return (
    <figure className="project-evidence max-w-[810px]">
      <p className="mb-2 text-sm font-semibold">Performance → By Journal · Table header detail</p>
      <img className="h-auto w-full rounded-md border border-border" src={table} alt="By Journal table headers. Editorial Metrics: Acceptance Rate, Avg Time to First Response (days), No. of Editors, No. of Reviewers. Usage Metrics (Traffic): Total Articles, Article Views, PDF Download." width={810} height={127} loading="lazy" />
      <figcaption className="evidence-caption">
        <strong>Editorial Metrics</strong> groups acceptance rate and time to first response. <strong>Usage Metrics (Traffic)</strong> groups measures such as article views and PDF downloads.{" "}
        <a className="text-link" href={table}>View the full-size table crop</a>
      </figcaption>
    </figure>
  );
}

function ReportingNavigationComparison() {
  return (
    <figure>
      <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
        {([
          ["Before", "Legacy reporting structure", [
            ["Report", ["Submission Count", "Submission Details", "Published Articles Count", "Published Articles Details", "Editorial Board"]],
            ["Stat Report", ["Group By Country", "Group By Journal"]],
            ["User Activity Report", ["Users Action", "Submission History"]],
            ["Reviewers / Editors Report", []],
          ]],
          ["After", "Redesigned reporting structure", [
            ["Reports & Analytics", ["Performance", "Articles", "Submissions", "AI Usage"]],
            ["System Administration", ["Audit Logs"]],
          ]],
        ] as const).map(([label, title, groups]) => (
          <div key={label} className={label === "After" ? "text-primary" : "text-neutral-600"}>
            <h3 className="border-t-2 border-current pt-3 font-semibold">
              <span className="mb-1 block text-xs uppercase tracking-wide">{label}</span>
              {title}
            </h3>
            <ul className="mt-3 space-y-3 text-sm">
              {groups.map(([name, items]) => (
                <li key={name}>
                  <strong>{name}</strong>
                  {items.length > 0 && <ul className="mt-1 list-disc ps-5 text-neutral-700">
                    {items.map(item => <li key={item}>{item}</li>)}
                  </ul>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">A comparison of menu structure, not a one-to-one map of individual reports.</figcaption>
    </figure>
  );
}

export function SuperAdminDecisions() {
  return (
    <CaseRecordings>
      <Decision id="navigation" title="Put actions where the work happens" visual={
        <>
          <NavigationComparison />
          <CaseStudyVideo
            name="journal-navigation"
            caption="The animation follows Add Journal into the directory and expands the Reports & Analytics menu."
            transcript="Add Journal moves beside the Journal List. Reports & Analytics groups Performance, Articles, Submissions and AI Usage. Audit Logs sits under System Administration."
          />
        </>
      }>
        <p>I initiated a review of the legacy menu because destinations overlapped and their purposes were unclear. I examined established navigation patterns and competitor workflows, and worked with the product owner to understand how the menu behaved, the decisions behind it and what the client needed.</p>
        <p>I proposed reducing the main menu from 14 top-level entries to nine. Shared destinations stayed in the menu; actions moved to the journal list or the record they affected. We refined the proposal together.</p>
      </Decision>
      <Decision id="journal-list" title="Give journal management a workspace" visual={<JournalWalkthrough />}>
        <p>Most journals were already registered, so I made <strong>Journal Management</strong> the starting point for working with existing titles. I put <strong>Add Journal</strong> beside the directory, where admins could still find it when they needed to register a new title.</p>
        <p>The legacy list made admins hover to check publication timing. I put timing beside the latest issue date in <strong>Publish Info</strong> and kept journal <strong>Status</strong> separate. They describe different conditions: an <strong>Enabled</strong> journal can still be <strong>Significantly Delayed</strong>.</p>
        <p>I proposed <strong>Quick View</strong> so admins could investigate a delay without leaving the directory or crowding the table. Keeping delayed-issue counts in the preview leaves room to scan the list, but comparing counts means opening each journal’s preview.</p>
      </Decision>
      <Decision id="publisher-management" title="Supporting a new publisher hierarchy" visual={<PublisherWorkflow />}>
        <p>The legacy platform had no dedicated place to manage publishers. EKB defined three levels for associating journals with publishers: <strong>Organization → Sub-Organization → Division</strong>.</p>
        <p>I translated that requirement into workflows for maintaining publisher records and assigning journals. Readers could discover publishers under <strong>Publishers</strong> on EKB’s public landing page.</p>
      </Decision>
      <Decision id="subjects" title="Put subject management at the right level">
        <p>To maintain the system-wide catalog, admins start at <strong>Subjects</strong> in the main menu. I kept it there because those changes apply across journals.</p>
        <p>To assign subjects to one journal, admins start with that journal in <strong>Journal Management</strong> and open <strong>Journal Details → Subjects</strong>. I moved the old <strong>Assign Journals to Subjects</strong> action here so admins can see which title they’re changing.</p>
      </Decision>
      <Decision id="reporting" title="Make publishing reports easier to navigate and interpret" visual={
        <>
          <ReportingNavigationComparison />
          <ReportEvidence />
        </>
      }>
        <p><strong>In the menu:</strong> The legacy <strong>Report</strong> dropdown contained submission counts and details alongside published article and editorial board reports. I reorganized reporting around four topics — Performance, Articles, Submissions and AI Usage — giving administrators a recognizable starting point for each area.</p>
        <p><strong>In the report:</strong> The legacy <strong>Stat Report</strong> used a Group By dropdown to compare article views and PDF downloads by country or journal. I preserved both perspectives in <strong>Performance</strong> as <strong>By Country</strong> and <strong>By Journal</strong>.</p>
        <p>Within the journal table, I grouped related columns under <strong>Editorial Metrics</strong> and <strong>Usage Metrics (Traffic)</strong> so administrators could distinguish editorial performance from content usage while comparing journals.</p>
      </Decision>
      <Decision id="client-review" title="Client feedback and follow-up">
        <p><strong>Added to Performance:</strong> EKB flagged a missing author count. The review follow-up confirms that the team added it to the report.</p>
        <p><strong>Requested in review:</strong> EKB wanted to identify new or delayed journals that might benefit from a call for papers. They requested a publication-timeliness filter for that purpose.</p>
      </Decision>
    </CaseRecordings>
  );
}
