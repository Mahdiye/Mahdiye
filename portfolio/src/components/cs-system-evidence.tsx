import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { sitePath } from "@/lib/site-path";

const reviewSteps = [
  { role: "Candidate binding", name: "Direct to the palette", note: "This example binds the Primary fill to brand/primary/500. In Light mode it matches the approved button exactly." },
  { role: "AI reading", name: "Correct color, wrong binding", note: "The CS fill role resolves to brand/primary/400 in Dark. A direct binding to 500 bypasses that switch." },
  { role: "Designer check", name: "Restore the semantic role", note: "Inspect the fill binding in Figma. If it points directly to 500, bind it to bg/brand/primary/solid/base and check both modes." },
] as const;

const colorModes = [
  { label: "Light", fill: "#703de5", text: "#ffffff", fillAlias: "brand/primary/500", textAlias: "base/white" },
  { label: "Dark", fill: "#8f63fa", text: "#030712", fillAlias: "brand/primary/400", textAlias: "grayscale/950" },
] as const;

const states = [
  { id: "default", name: "Default", width: 183, detail: "The resting appearance." },
  { id: "hover", name: "Hover", width: 183, detail: "The fill darkens on pointer hover." },
  { id: "focused", name: "Focused", width: 183, detail: "The design adds an outline around the button." },
  { id: "disabled", name: "Disabled", width: 183, detail: "The variant uses a muted foreground and fill." },
  { id: "loading", name: "Loading", width: 165, detail: "A spinner and “Submitting…” replace the default content." },
] as const;

export function CsTokenTrace() {
  return (
    <figure className="project-evidence">
      <div className="cs-pattern-board sm:grid-cols-2">
        {colorModes.map(({ label, fill, text, fillAlias, textAlias }) => (
          <div key={label} className="min-w-0 rounded-lg border border-border bg-card p-4 sm:p-5">
            <p className="eyebrow">{label} mode</p>
            <p className="mt-3 rounded-md px-4 py-3 font-semibold" style={{ background: fill, color: text }}>Primary action</p>
            <dl className="cs-pattern-board__guidance text-sm">
              <div><dt>Fill alias</dt><dd><code>{fillAlias}</code> · {fill}</dd></div>
              <div><dt>Label alias</dt><dd><code>{textAlias}</code> · {text}</dd></div>
            </dl>
          </div>
        ))}
      </div>
      <figcaption className="evidence-caption">Portfolio diagram using verified CS token values. The swatches show the resolved foreground and fill, not the full Figma component.</figcaption>
    </figure>
  );
}

export function CsButtonExplorer() {
  const [state, setState] = useState<(typeof states)[number]>(states[0]);

  return (
    <figure className="project-evidence">
      <div className="cs-review-board">
        <fieldset className="cs-state-picker">
          <legend className="eyebrow">Portfolio demo · Compare CS button states</legend>
          <div className="cs-state-picker__choices">
            {states.map((option) => (
              <label key={option.id}>
                <input name="cs-state" type="radio" checked={state.id === option.id} onChange={() => setState(option)} />
                {option.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="cs-state-picker__preview">
          <img src={sitePath(`/work-media/cs-design-system/${state.id}.webp`)} width={state.width} height={50} alt="" />
          <p aria-live="polite"><strong>{state.name}.</strong> {state.detail}</p>
        </div>
      </div>
      <figcaption className="evidence-caption">One medium Primary button on the Default surface. The controls switch between actual Figma variant crops; the sample is not a production component.</figcaption>
    </figure>
  );
}

export function CsReviewLoop() {
  return (
    <figure className="project-evidence">
      <div className="cs-review-board">
        <p className="eyebrow">Worked example · Primary button fill</p>
        <ol className="cs-review-board__steps" role="list" aria-label="Example binding review">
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
        Created for this case study using the documented CS aliases. The candidate is hypothetical; the original library button uses the semantic role.
      </figcaption>
    </figure>
  );
}
