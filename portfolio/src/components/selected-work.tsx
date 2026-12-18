import { ArrowUpRight } from "lucide-react";
import { useSyncExternalStore, type ReactNode } from "react";
import { workFilters, type Project, type WorkFilter } from "@/lib/projects";
import { sitePath } from "@/lib/site-path";

const filterEvent = "portfolio-filter-change";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(filterEvent, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(filterEvent, onChange);
  };
}

function getFilter(): WorkFilter {
  const requested = new URLSearchParams(window.location.search).get("filter");
  return workFilters.find(([id]) => id === requested)?.[0] ?? "all";
}

function initialFilter(): WorkFilter {
  return "all";
}

function selectFilter(filter: WorkFilter) {
  if (filter === getFilter()) return;

  const url = new URL(window.location.href);
  if (filter === "all") url.searchParams.delete("filter");
  else url.searchParams.set("filter", filter);
  window.history.pushState(null, "", url);
  window.dispatchEvent(new Event(filterEvent));
}

type WorkItem = Pick<Project, "slug" | "tags" | "featured"> & { preview: ReactNode };

export function SelectedWork({ items }: { items: WorkItem[] }) {
  const current = useSyncExternalStore(subscribe, getFilter, initialFilter);
  const matchingCount = items.filter(({ tags }) => current === "all" || tags.includes(current)).length;
  const count = `${matchingCount} ${matchingCount === 1 ? "project" : "projects"}`;

  return (
    <>
      <div className="work-heading">
        <div className="work-heading__title">
          <h2 id="work-title" className="section-title">Selected work</h2>
          <p className="work-heading__description">Product decisions, prototypes and the work behind them.</p>
        </div>
        <a className="work-heading__collection" href={sitePath("/work/ekb/")}>Browse the EKB collection <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <div className="work-toolbar">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {workFilters.map(([id, label]) => (
            <button type="button" key={id} aria-controls="work-results" aria-pressed={id === current} onClick={() => selectFilter(id)}>
              {label}
            </button>
          ))}
        </div>
        <p className="work-count" role="status">{count}</p>
      </div>
      {matchingCount === 0 && <p className="lead">No matching projects. Select All to see the full portfolio.</p>}
      <ul id="work-results" className="work-grid" aria-label="Selected projects">
        {items.map(({ slug, tags, featured, preview }) => (
          <li key={slug} data-featured={current === "all" && featured ? "" : undefined} hidden={current !== "all" && !tags.includes(current)}>
            {preview}
          </li>
        ))}
      </ul>
    </>
  );
}
