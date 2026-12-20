import { ekb } from "@/lib/portfolio";

export function EkbContext({ label = "Egyptian Knowledge Bank" }: { label?: string }) {
  return (
    <aside className="ekb-context" aria-label="Egyptian Knowledge Bank platform context">
      <div>
        <p className="eyebrow">{label}</p>
        <p className="ekb-context__intro">{ekb.introduction}</p>
      </div>
      <div>
        <dl className="ekb-context__metrics">
          {ekb.scale.metrics.map(({ value, label, breakdown }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <strong>{value}</strong>
                {breakdown && <span>{breakdown}</span>}
              </dd>
            </div>
          ))}
        </dl>
        <p className="ekb-context__source">
          Platform totals and {ekb.scale.articles} articles reported by the{" "}
          <a href={ekb.scale.sourceUrl} className="text-link">{ekb.scale.sourceLabel}</a>.
        </p>
      </div>
    </aside>
  );
}
