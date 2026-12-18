import { ArrowRight } from "lucide-react";

const steps = [
  { role: "Component property", name: "Button fill", note: "Uses the role instead of picking a palette color." },
  { role: "Semantic variable", name: "color/action/primary", note: "Names the purpose: a primary action." },
  { role: "Primitive variable", name: "color/green/700", note: "Resolves to the sample value #285643." },
] as const;

export function CsTokenCover() {
  return (
    <div className="cs-cover">
      <p className="eyebrow">Portfolio illustration</p>
      <p className="cs-cover__title">From value<br />to purpose</p>
      <div className="cs-cover__trace">
        <span><i aria-hidden="true" />Palette</span>
        <ArrowRight size={16} aria-hidden="true" />
        <span>Semantic role</span>
      </div>
    </div>
  );
}

export function CsTokenModel() {
  return (
    <figure className="project-evidence">
      <div className="cs-token-model">
        <p className="eyebrow">Portfolio illustration · Example names</p>
        <ol className="cs-token-model__steps" role="list" aria-label="Trace from the button to the palette value">
          {steps.map(({ role, name, note }, index) => (
            <li key={role} className="cs-token-model__step">
              <span className="cs-token-model__role">{role}</span>
              <strong>{index === 0 ? name : <code>{name}</code>}</strong>
              <span>{note}</span>
              {index < steps.length - 1 && <ArrowRight className="cs-token-model__connector" size={18} aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="evidence-caption">
        Read from the button to the palette: the fill binds to a semantic variable, which aliases a primitive. This example was created for the portfolio and does not show the original CS bindings.
      </figcaption>
    </figure>
  );
}
