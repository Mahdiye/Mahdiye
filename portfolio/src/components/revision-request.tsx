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

export function RevisionRequest() {
  const [selected, setSelected] = useState(0);
  const state = states[selected];
  return (
    <div className="revision-states">
      <fieldset>
        <legend>Compare the mobile screens</legend>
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
