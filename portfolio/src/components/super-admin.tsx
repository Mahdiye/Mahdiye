import type { ReactNode } from "react";
import { StakeholderFeedback } from "@/components/stakeholder-feedback";

const navigationChanges = [
  ["Add a New Journal and List of Journals were separate links", "Journal Management includes Add Journal"],
  ["Assign Journals to Subjects had its own link", "Journal Details includes subject assignment for that journal"],
  ["Report and Stat Report were separate entry points", "Reports are grouped by topic"],
];

function Decision({ id, title, children, visual }: {
  id: string;
  title: string;
  children: ReactNode;
  visual: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-5 border-t border-border py-10 sm:py-14">
      <div className="grid gap-5 md:grid-cols-2 md:gap-10">
        <h2 className="section-title">{title}</h2>
        <div className="lead space-y-4">{children}</div>
      </div>
      <div className="mt-7">{visual}</div>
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
      <figcaption className="mt-2 px-2 pb-1 text-sm text-muted-foreground">Where administrators find journal actions and reports.</figcaption>
    </figure>
  );
}

function EvidenceSummary({ items, caption, ordered = false }: {
  items: ReadonlyArray<readonly [string, string]>;
  caption: string;
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <figure>
      <List className="grid gap-2 sm:grid-cols-3">
        {items.map(([label, detail]) => (
          <li key={label} className="rounded-xl bg-muted p-4">
            <strong className="text-sm">{label}</strong>
            <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
          </li>
        ))}
      </List>
      <figcaption className="mt-3 text-sm text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

export function SuperAdminDecisions() {
  return (
    <>
      <Decision id="navigation" title="Put actions where the work happens" visual={<NavigationComparison />}>
        <p>The legacy menu gave equal weight to workspace destinations, one-off actions and reports with overlapping labels.</p>
        <p>I moved <strong>Add Journal</strong> into Journal Management and put journal-specific subject assignment in <strong>Journal Details</strong>. I grouped reports by topic to make their purpose clearer from the menu.</p>
      </Decision>
      <Decision
        id="journal-list"
        title="Make publication timing visible in the list"
        visual={
          <EvidenceSummary
            ordered
            items={[
              ["Journal list", "Scan publication timing across rows."],
              ["Quick View", "Check the schedule, last issue and delayed issues."],
              ["Journal Details", "Open the full record when changes are needed."],
            ]}
            caption="How administrators move from scanning to investigating a specific journal."
          />
        }
      >
        <p>In the legacy list, administrators hovered to see timing. The redesigned list makes timing visible on each row.</p>
        <p>Quick View shows the expected issue period, the last issue and the delayed-issue count while keeping the list in view. Administrators edit the record in Journal Details.</p>
      </Decision>
      <Decision
        id="reporting"
        title="Keep both reporting questions visible"
        visual={
          <EvidenceSummary
            items={[
              ["By country", "Compare article views and PDF downloads within a date range."],
              ["By journal", "Scan grouped editorial and usage measures."],
              ["Client review", "Author count added in follow-up."],
            ]}
            caption="Reporting perspectives and the recorded revision from client review."
          />
        }
      >
        <p>The legacy Stat Report could group article views and PDF downloads by journal or country. I carried both into <strong>Performance</strong>. The country view supports comparisons over a chosen date range, and the journal view groups editorial and usage measures under separate headers.</p>
        <StakeholderFeedback><p>At client review, EKB flagged a missing author count. The follow-up records its addition. EKB also asked for a timeliness filter for new and delayed journals. The directory shows timing in each row, and Quick View provides the schedule and issue count for individual follow-up.</p></StakeholderFeedback>
      </Decision>
    </>
  );
}
