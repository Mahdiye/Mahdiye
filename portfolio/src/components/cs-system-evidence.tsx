import tokens from "@/lib/cs-tokens.json";
import tokenUrl from "@/lib/cs-tokens.json?url";
import { ArrowRight, Copy, Download } from "lucide-react";
import { useState } from "react";
import { sitePath } from "@/lib/site-path";

const reviewSteps = [
  { role: "01 · Identify the variant", name: "Check the surface", note: "For a medium Primary button with a trailing icon and State set to Focused, read Surface before selecting the fill." },
  { role: "02 · Check the binding", name: "Default surface", note: "The fill stays on bg/brand/primary/solid/base. The focus rings change the outline." },
  { role: "03 · Check the binding", name: "onBrand surface", note: "Both fill and stroke use bg/brand/primary/subtle/hover. If Surface is missing, ask for the variant properties before suggesting a change." },
] as const;

const states = [
  { name: "Default", detail: "On the brand background, a neutral fill puts the brand color in the label." },
  { name: "Hover", detail: "The Default surface uses a solid hover fill. The onBrand surface uses a subtle one." },
  { name: "Focused", detail: "Both versions add the same two focus rings. On the brand background, the fill and border also change." },
  { name: "Disabled", detail: "Both versions use the same neutral fill, label and border." },
  { name: "Loading", detail: "Both versions use the solid hover fill. The spinner and progress label distinguish Loading from Hover." },
] as const;

const mediaPath = sitePath("/work-media/cs-design-system/");
const inputSource = "https://www.figma.com/design/Yx9bCVc9J9AzAHLVqKo3B3/CS-Design-System?node-id=126-2";

function FieldSample({ base = false, error, focused = false }: { base?: boolean; error: boolean; focused?: boolean }) {
  const border = error ? "input/border/error" : focused ? "border/brand/primary/on-subtle" : "input/border/base";
  const message = error ? "input/text/error" : "input/text/helper";
  return (
    <div className="cs-field-card">
      <h3 className="eyebrow">{base ? "01  ·  _Input field base" : "02  ·  Input field"}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{base ? "Shared structure · 18 variants" : "With interaction states · 74 variants"}</p>
      <div className="cs-field">
        Email
        <div className="cs-field__control" data-focused={focused} data-error={error} style={{ borderColor: tokens[border].Light.value }}>
          <img src={mediaPath + "mail.svg"} width="20" height="20" alt="" />
          <span className={base ? "text-[#9ca3af]" : "text-[#111827]"}>{base ? "Enter email" : error ? "sara@" : "sara@example.org"}</span>
          <img src={mediaPath + (error ? "alertcircle.svg" : "helpicon.svg")} width="16" height="16" alt="" />
        </div>
        <p style={{ color: tokens[message].Light.value }}>
          {error ? (base ? "Enter an email address." : "Add a domain after the @ sign.") : "We’ll send a confirmation to this address."}
        </p>
      </div>
      <dl className="cs-field__bindings">
        <div><dt>Border</dt><dd><code>{border}</code></dd></div>
        <div><dt>Message</dt><dd><code>{message}</code></dd></div>
      </dl>
    </div>
  );
}

export function CsInputExplorer() {
  const [state, setState] = useState("Focused-Filled");
  const focused = state === "Focused-Filled";
  const [error, setError] = useState(true);
  return (
    <figure className="project-evidence">
      <div className="cs-review-board">
        <div className="cs-input-controls">
          <fieldset className="cs-state-picker">
            <legend className="eyebrow">State</legend>
            <div className="cs-state-picker__choices">
              {["Filled", "Focused-Filled"].map((option) => (
                <label key={option}>
                  <input type="radio" name="input-state" checked={state === option} onChange={() => setState(option)} />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="cs-state-picker">
            <legend className="eyebrow">Destructive</legend>
            <div className="cs-state-picker__choices">
              {[false, true].map((value) => (
                <label key={String(value)}>
                  <input type="radio" name="input-error" checked={error === value} onChange={() => setError(value)} />
                  {value ? "True" : "False"}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="cs-field-pair">
          <FieldSample base error={error} />
          <ArrowRight aria-hidden="true" size={22} />
          <FieldSample error={error} focused={focused} />
        </div>
        <p className="mt-5 text-sm" aria-live="polite">
          {error
            ? focused ? "Focus adds a ring. The error border and correction stay in place." : "The address is incomplete. The error icon and message explain what to fix."
            : focused ? "With the error cleared, the focused field uses the brand border and its regular hint." : "The address is complete. The neutral border and regular hint return."}
        </p>
      </div>
      <figcaption className="evidence-caption">
        Interactive reconstruction of four Default variants with sample email copy and the counter turned off.{" "}
        <a className="text-link" href={inputSource}>View Inputs in Figma (access required)</a>
      </figcaption>
    </figure>
  );
}

export function CsTokenTrace() {
  const [name, setName] = useState<keyof typeof tokens>("bg/brand/primary/solid/base");
  const token = tokens[name];
  const json = JSON.stringify({ [name]: token }, null, 2)
    .replace(/\[[^\[\]]*\]/g, (values) => JSON.stringify(JSON.parse(values)));
  const [copyStatus, setCopyStatus] = useState("");
  async function copyToken() {
    try {
      await navigator.clipboard.writeText(json);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the JSON below to copy it manually.");
    }
  }

  return (
    <figure className="project-evidence" id="token-examples">
      <div className="cs-token-board">
        <div className="min-w-0">
          <label className="eyebrow" htmlFor="cs-token">Explore a token</label>
          <select id="cs-token" value={name} onChange={(event) => {
            setName(event.target.value as keyof typeof tokens);
            setCopyStatus("");
          }}>
            {Object.entries(tokens).map(([key, item]) => (
              <option value={key} key={key}>{item.component} · {item.label}</option>
            ))}
          </select>
          <div aria-live="polite">
            <h3 className="cs-token-name"><code>{name}</code></h3>
            <p className="mt-2 text-sm">{token.usage}</p>
            {"alias" in token && <p className="cs-alias">References <code>{token.alias}</code></p>}
            <div className="cs-token-modes">
              {(["Light", "Dark"] as const).map((mode) => (
                <div key={mode} data-mode={mode}>
                  <span style={{ backgroundColor: token[mode].value }} />
                  <strong>{mode}</strong>
                  <code>{token[mode].primitive}</code>
                  <code>{token[mode].value}</code>
                </div>
              ))}
            </div>
          </div>
          <a className="text-link inline-flex items-center gap-2 mt-5" download="cs-tokens.json" href={tokenUrl}>
            <Download size={16} aria-hidden="true" /> Download all {Object.keys(tokens).length} tokens
          </a>
        </div>
        <div className="cs-json">
          <div className="flex flex-wrap items-center justify-between gap-x-3">
            <strong>JSON</strong>
            <button type="button" onClick={copyToken}><Copy size={15} aria-hidden="true" /> Copy JSON</button>
          </div>
          <span role="status">{copyStatus}</span>
          <pre><code>{json}</code></pre>
        </div>
      </div>
      <figcaption className="evidence-caption">These JSON examples pair verified CS bindings with my usage notes. The “when” section lists the variants covered by each example.</figcaption>
    </figure>
  );
}

const propertyOrder = ["fill", "label", "border", "inner ring", "outer ring"];
type Surface = "Default" | "onBrand";
type ButtonState = (typeof states)[number]["name"];

function ButtonSample({ surface, state }: { surface: Surface; state: ButtonState }) {
  const onBrand = surface === "onBrand";
  const file = state.toLowerCase();
  const background = tokens[onBrand ? "bg/brand/primary/solid/base" : "bg/neutral/surface/1/base"];
  const bindings = Object.entries(tokens).flatMap(([name, token]) => {
    if (!("statesBySurface" in token.when)) return [];
    const rows = [];
    const matchingStates: string[] = token.when.statesBySurface[surface];
    if (matchingStates.includes(state)) {
      rows.push({ property: token.property, name, color: token.Light });
    }
    if ("additionalBinding" in token && token.additionalBinding.Surface === surface && token.additionalBinding.State === state) {
      rows.push({ property: token.additionalBinding.property, name, color: token.Light });
    }
    return rows;
  }).sort((a, b) => propertyOrder.indexOf(a.property) - propertyOrder.indexOf(b.property));

  return (
    <div className="cs-button-sample">
      <h3>Surface · {surface}</h3>
      <div className="cs-button-sample__preview" style={{ backgroundColor: background.Light.value }}>
        <img src={mediaPath + (onBrand ? "on-brand-" + file + ".png" : file + ".webp")}
          alt={state + " Primary button on the " + surface + " surface"} />
      </div>
      <dl>
        {bindings.map(({ property, name, color }) => (
          <div key={property}>
            <dt><span style={{ backgroundColor: color.value }} />{property}</dt>
            <dd><code>{name}</code><small>{color.primitive} · {color.value}</small></dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function CsButtonExplorer() {
  const [state, setState] = useState<(typeof states)[number]>(states[0]);

  return (
    <figure className="project-evidence">
      <div className="cs-review-board">
        <fieldset className="cs-state-picker min-w-0">
          <legend className="eyebrow">Primary · Medium · Light mode</legend>
          <div className="cs-state-picker__choices">
            {states.map((option) => (
              <label key={option.name}>
                <input name="cs-state" type="radio" checked={state.name === option.name} onChange={() => setState(option)} />
                {option.name}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="cs-button-pair">
          <ButtonSample surface="Default" state={state.name} />
          <ButtonSample surface="onBrand" state={state.name} />
        </div>
        <p className="mt-4 text-sm" aria-live="polite">{state.detail}</p>
      </div>
      <figcaption className="evidence-caption">
        The buttons are CS Figma exports. The panels use CS surface and brand tokens to illustrate placement.{" "}
        <a href="#foundations" className="text-link">Inspect Light and Dark values</a>
      </figcaption>
    </figure>
  );
}

export function CsReviewLoop() {
  return (
    <figure className="project-evidence">
      <div className="cs-review-board">
        <p className="eyebrow">Sample review · Focused Primary button</p>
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
        I’d verify the suggested token against the original Figma variant before changing a shared component.
      </figcaption>
    </figure>
  );
}
