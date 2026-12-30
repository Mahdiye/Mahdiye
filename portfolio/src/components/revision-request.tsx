import { useState } from "react";
import { sitePath } from "@/lib/site-path";

export function LastComment() {
  return (
    <figure className="project-evidence">
      <div className="case-evidence__image">
        <img src={sitePath("/lab/studies/last-comment.png")} loading="lazy" width={660} height={523}
          alt="A saved note about sampling criteria appears above a blank Comments to Author field." />
      </div>
      <figcaption className="evidence-caption">Journal Lab prototype with sample text. Only the new message belongs in the author’s draft.</figcaption>
    </figure>
  );
}

const states = [
  {
    file: "mobile", width: 390, height: 840, label: "Draft",
    alt: "Major revision form for ADJC-2604-1759 with a 15-day deadline and Send email switched on.",
    detail: "The editor can set the deadline and write to the author while the request stays in draft.",
  },
  {
    file: "invalid", width: 390, height: 840, label: "Invalid deadline",
    alt: "The deadline field shows 121 with an inline error asking for 1 to 120 days.",
    detail: "At 121 days, the error appears beside the field and gives the valid range of 1 to 120 days.",
  },
  {
    file: "noemail", width: 390, height: 840, label: "Email off",
    alt: "Send email is off. The author comment remains and reviewer recommendations follow the switch.",
    detail: "Turning email off hides the message, CC, BCC and preview. The editor can still record the decision.",
  },
  {
    file: "confirm", width: 375, height: 812, label: "Confirmation",
    alt: "Confirm Decision asks whether to send a 15-day major revision request and notify the author by email.",
    detail: "With email on, the confirmation names the paper and says the author will get an email. Cancel returns to the draft.",
  },
  {
    file: "success", width: 390, height: 891, label: "After submission",
    alt: "The manuscript list shows a success message with a link to view the manuscript.",
    detail: "The editor returns to the remaining papers. The confirmation links back to the manuscript they just handled.",
  },
];

const mobileShare = [
  ["Editor", 27],
  ["Language Editor", 26],
  ["Section Editor", 21],
  ["Editorial Office", 20],
] as const;

function MobileComparison() {
  return (
    <div className="mobile-comparison">
      <aside aria-labelledby="mobile-share-title" className="mobile-share">
        <h3 id="mobile-share-title">Mobile share by role</h3>
        <dl>
          {mobileShare.map(([role, share]) => (
            <div key={role}><dt>{role}</dt><dd>{share}%</dd></div>
          ))}
        </dl>
        <p>Each percentage is the mobile share within that role. This comparison excludes authors and reviewers.</p>
      </aside>
      <figure>
        <h3>Editor-in-Chief</h3>
        <div className="decision-crop">
          <img src={sitePath("/work-media/ekb-editorial/confirm-375.webp")} width={375} height={812}
            loading="lazy" alt="Confirmation for a 15-day major revision with author notification enabled." />
        </div>
        <figcaption className="evidence-caption">The editor checks the paper, revision deadline and whether the author will receive an email.</figcaption>
      </figure>
      <figure>
        <h3>Page Designer</h3>
        <div className="decision-crop">
          <img src={sitePath("/work-media/ekb-editorial/page-designer-373.webp")} width={373} height={840}
            loading="lazy" alt="Confirmation that the decision, comments and attachments will go to the Editor-in-Chief or production manager." />
        </div>
        <figcaption className="evidence-caption">The Page Designer sends comments and files to the Editor-in-Chief or production manager. Language Editors and Technical Editors use the same handoff.</figcaption>
      </figure>
    </div>
  );
}

export function RevisionRequest() {
  return (
    <>
      <MobileComparison />
      <RevisionScreens />
    </>
  );
}

function RevisionScreens() {
  const [selected, setSelected] = useState(0);
  const state = states[selected];
  return (
    <div className="revision-states">
      <fieldset>
        <legend>Explore the Editor-in-Chief flow</legend>
        <div className="revision-options">
          {states.map(({ label, file }, index) => (
            <label key={file}>
              <input type="radio" name="revision-screen" checked={selected === index} onChange={() => setSelected(index)} />
              {label}
            </label>
          ))}
        </div>
        <p className="evidence-caption" aria-live="polite" aria-atomic="true">{state.detail}</p>
      </fieldset>
      <div className="revision-screen">
        <img src={sitePath(`/work-media/ekb-editorial/${state.file}-${state.width}.webp`)}
          width={state.width} height={state.height} alt={state.alt} loading="lazy" />
      </div>
    </div>
  );
}
