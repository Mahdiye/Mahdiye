import { useSyncExternalStore, type ReactNode } from "react";
import { workFilters, type Project, type WorkFilter } from "@/lib/projects";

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
        <h2 id="work-title">Selected work</h2>
        <p className="work-count" role="status">{count}</p>
      </div>
      <div className="work-tools">
        <div className="work-filters" role="group" aria-label="Filter projects">
          {workFilters.map(([id, label]) => (
            <button type="button" key={id} aria-pressed={id === current} onClick={() => selectFilter(id)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul className="work-grid" data-curated={current === "all"} aria-label="Selected projects">
        {items.map(({ slug, tags, featured, preview }) => (
          <li key={slug} data-featured={featured || undefined} hidden={current !== "all" && !tags.includes(current)}>
            {preview}
          </li>
        ))}
      </ul>
    </>
  );
}
