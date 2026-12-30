import { useLayoutEffect, useRef, useState } from "react";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, Check, ChevronDown, RotateCcw, X } from "lucide-react";
import { options, orderJournals, type SortOption, journals } from "../lib/journal-sorting";
import { JournalCover } from "./journal-cover";
import "./ekb.css";
import "./mobile-sort-demo.css";

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

export function MobileSortDemo() {
  const [sort, setSort] = useState<SortOption>(options[0]);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const positions = useRef(new Map<Element, number>());
  const Direction = sort.descending ? ArrowDownWideNarrow : ArrowUpNarrowWide;
  const ordered = orderJournals(sort);

  useLayoutEffect(() => {
    if (!open) return;
    panel.current?.scrollIntoView({ block: "nearest" });
    selected.current?.focus({ preventScroll: true });
    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !panel.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);

  // Measure before React reorders the keyed rows, then animate from their old positions.
  function choose(option: SortOption) {
    if (option !== sort && list.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const row of list.current.children) positions.current.set(row, row.getBoundingClientRect().top);
    }
    setSort(option);
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  useLayoutEffect(() => {
    for (const [row, top] of positions.current) {
      const offset = top - row.getBoundingClientRect().top;
      if (offset) row.animate([{ transform: `translateY(${offset}px)` }, { transform: "none" }],
        { duration: 340, easing: "cubic-bezier(.22, .8, .32, 1)" });
    }
    positions.current.clear();
  }, [sort]);

  return (
    <div className="journal-desk">
      <div className="paper-stack" aria-hidden="true"><JournalCover journal={journals[1]} /><JournalCover journal={journals[0]} /></div>
      <div className="reading-list" role="group" aria-label="Journal list" ref={panel} onKeyDown={event => {
        if (open && event.key === "Escape") choose(sort);
      }}>
        <div className="reading-list__header">
          <p>Journal List</p>
          <button type="button" className="reading-list__reset" onClick={() => choose(options[0])}
            disabled={sort === options[0]}><RotateCcw size={15} aria-hidden="true" />Reset</button>
        </div>
        <button type="button" ref={trigger} className="sort-trigger" aria-expanded={open} aria-controls="sort-choices"
          onClick={() => setOpen(!open)}>
          <Direction size={18} aria-hidden="true" />
          <span className="sr-only">Sort by </span><span><strong>{sort.label}</strong></span>
          <ChevronDown size={17} aria-hidden="true" />
        </button>
        <p className="sr-only" role="status">Sorted by {sort.label}. First journal is {ordered[0].title}, ID {ordered[0].id}.</p>
        <ol ref={list} data-sort={sort.field} aria-label="Journals" className="journal-rows">
          {ordered.map(journal => (
            <li key={journal.id}>
              <JournalCover journal={journal} />
              <div>
                <strong>{journal.title}</strong>
                <p>Vol. {journal.volume}, Issue {journal.issue}</p>
                <div className="journal-meta">
                  <span>#{journal.id}</span><time dateTime={journal.date}>{dateFormat.format(new Date(journal.date))}</time>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="sort-overlay" hidden={!open} onClick={event => {
          if (event.target === event.currentTarget) choose(sort);
        }}>
          <div id="sort-choices" role="group" aria-label="Sort by" className="sort-sheet" onBlur={event => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}>
            <div className="reading-list__header">
              <strong>Sort by</strong>
              <button type="button" onClick={() => choose(sort)} aria-label="Close sort menu"><X size={19} aria-hidden="true" /></button>
            </div>
            {options.map(option => (
              <button type="button" key={option.label} aria-pressed={option === sort}
                ref={option === sort ? selected : undefined} onClick={() => choose(option)}>
                {option.label}{option === sort && <Check size={18} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
