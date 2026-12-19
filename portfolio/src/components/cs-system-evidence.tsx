import { ArrowRight } from "lucide-react";
import { sitePath } from "@/lib/site-path";

const reviewSteps = [
  { role: "Input", name: "Supply approved references", note: "Include the screen, component spec, token bindings and expected state." },
  { role: "AI review", name: "Classify each finding", note: "Separate a rule violation, a UX suggestion and a question that needs evidence." },
  { role: "Designer review", name: "Verify before changing", note: "Check the evidence, approve the correction and decide whether to publish." },
] as const;

export function CsSystemCover() {
  return (
    <div className="cs-cover">
      <p className="eyebrow">Portfolio illustration</p>
      <p className="cs-cover__title">A system that<br />explains itself</p>
      <div className="cs-cover__trace">
        <span><i aria-hidden="true" />EKB</span>
        <ArrowRight size={16} aria-hidden="true" />
        <span>CS</span>
      </div>
    </div>
  );
}

export function CsQuickView() {
  const image = sitePath("/work-media/ekb-super-admin/quick-view.png");

  return (
    <figure className="project-evidence">
      <div className="cs-pattern-board">
        <div>
          <p className="eyebrow">EKB · Super Admin</p>
          <img className="mt-3 w-full rounded-md border border-border" src={image} alt="Quick View shows the next issue period marked Delayed, the last issue, delayed-issue count and frequency. The bottom action opens the editable record." width={351} height={267} loading="lazy" decoding="async" />
        </div>
        <div>
          <p className="eyebrow">Portfolio example · Usage guidance</p>
          <dl className="cs-pattern-board__guidance">
            <div><dt>Use it to check</dt><dd>Give an administrator the expected issue period, the last issue and the delayed-issue count without leaving the journal list.</dd></div>
            <div><dt>Don’t use it to edit</dt><dd>Open Journal Details to change the record. Keep the editing workflow out of the preview.</dd></div>
            <div><dt>Keep the two statuses distinct</dt><dd>Delayed describes publication timing. Enabled describes the journal’s availability. One does not replace the other.</dd></div>
          </dl>
        </div>
      </div>
      <figcaption className="evidence-caption">
        The EKB Quick View crop shows the existing pattern. The usage guidance was written for this case study; it isn’t a CS library export.{" "}
        <a className="text-link" href={image}>View the original crop</a>
      </figcaption>
    </figure>
  );
}

export function CsReviewLoop() {
  return (
    <figure className="project-evidence">
      <div className="cs-review-board">
        <p className="eyebrow">Proposed workflow · AI-assisted QA</p>
        <ol className="cs-review-board__steps" role="list" aria-label="Proposed review steps">
          {reviewSteps.map(({ role, name, note }, index) => (
            <li key={role} className="cs-review-board__step">
              <span className="cs-review-board__role">{role}</span>
              <strong>{name}</strong>
              <span>{note}</span>
              {index < reviewSteps.length - 1 && <ArrowRight className="cs-review-board__connector" size={18} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="evidence-caption">
        Record the issue, evidence, severity, affected component or token, recommended correction and whether designer approval is required.
      </figcaption>
    </figure>
  );
}
