import { useLayoutEffect, useRef, useState } from "react";
import { ArrowDownWideNarrow, ArrowUpNarrowWide, Check, ChevronDown, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import "./mobile-sort-demo.css";

const stories = [
  { id: 42, title: "The last ferry", date: "2026-06-24", cover: "sea" },
  { id: 103, title: "A walk through Kyoto", date: "2026-06-18", cover: "sun" },
  { id: 9, title: "Windows of Lisbon", date: "2026-06-12", cover: "city" },
  { id: 17, title: "Beyond the pines", date: "2026-06-05", cover: "forest" },
] as const;

const options = [
  { field: "date", label: "Date (Newest first)", descending: true },
  { field: "date", label: "Date (Oldest first)", descending: false },
  { field: "title", label: "Title (A–Z)", descending: false },
  { field: "title", label: "Title (Z–A)", descending: true },
  { field: "id", label: "ID (Low → High)", descending: false },
  { field: "id", label: "ID (High → Low)", descending: true },
] as const;
type SortOption = (typeof options)[number];

const dateFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function StoryCover({ cover }: { cover: (typeof stories)[number]["cover"] }) {
  const art = {
    sea: <>
      <path fill="#9ed1d9" d="M0 0h56v68H0z"/>
      <circle fill="#fff2c6" cx="39" cy="17" r="9"/>
      <path fill="#266981" d="M0 31l14-6 26 12 16-2v33H0z"/>
      <path fill="#163e58" d="M0 42q18 5 56-3v29H0z"/>
      <path fill="#ffefe0" d="M11 41h24l-4 4H15zm4-3 10-17v17z"/>
      <path stroke="#8dc9c8" d="M14 48h20M5 55h16m5 4h19"/>
    </>,
    sun: <>
      <path fill="#f9d995" d="M0 0h56v68H0z"/>
      <circle fill="#dd5938" cx="26" cy="24" r="17"/>
      <path fill="#945052" d="M0 48l32-22 24 16v26H0z"/>
      <path fill="#fff4dc" d="M20 34l12-8 10 7-9-1-4 3-2-3z"/>
      <path fill="#4c3544" d="M0 39l56 18v11H0z"/>
      <path fill="#281e30" d="M0 65l56-22v25H0z"/>
    </>,
    city: <>
      <path fill="#fab588" d="M0 0h56v68H0z"/>
      <path fill="#b54533" d="M0 15L34 3v65H0z"/>
      <path fill="#f5dfae" d="M22 30l34-12v50H22z"/>
      <path fill="#2f525b" d="M7 33V23a5 5 0 0110 0v10zm0 22V45a5 5 0 0110 0v10zm21-10v-9a4 4 0 018 0v9zm15 0V32a4 4 0 018 0v13zM30 68V57a8 8 0 0116 0v11z"/>
    </>,
    forest: <>
      <path fill="#dce6bd" d="M0 0h56v68H0z"/>
      <circle fill="#fffae0" cx="20" cy="16" r="10"/>
      <path fill="#8db196" d="M0 34l18-11 38 13v32H0z"/>
      <path fill="#4b8066" d="M0 47l56-23v44H0z"/>
      <path fill="#143f38" d="M-7 61L6 25l9 28 7-16 7 16 12-41 12 42 3-8v22H0z"/>
    </>,
  };
  return <svg className="story-cover" aria-hidden="true" viewBox="0 0 56 68">{art[cover]}</svg>;
}

export function MobileSortDemo({ standalone = false }: { standalone?: boolean }) {
  const [sort, setSort] = useState<SortOption>(options[0]);
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const selected = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const positions = useRef(new Map<Element, number>());
  const Heading = standalone ? "h1" : "h2";
  const Direction = sort.descending ? ArrowDownWideNarrow : ArrowUpNarrowWide;
  const ordered = [...stories].sort((a, b) => {
    const diff = sort.field === "id" ? a.id - b.id : a[sort.field].localeCompare(b[sort.field], "en");
    return sort.descending ? -diff : diff;
  });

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
    <section className="shell sort-demo" id="vibe-coding" aria-labelledby="sort-title" tabIndex={-1}>
      <div className="sort-demo__copy">
        <p className="home-kicker">Vibe coding · Interactive prototype</p>
        <Heading id="sort-title">Sorting on a <em>small screen</em></Heading>
        <p>On mobile, the list lost its column headers. How could people tell which way it was sorted?</p>
        <p>I used AI to help code a menu that shows the current order even when closed. I also made sorting by ID follow the numbers people see on screen.</p>
        <p className="sort-demo__tip">Try sorting by ID, low to high. Watch where #9 lands.</p>
        <p className="sort-demo__note">I recreated this interaction with fictional stories to keep the original project private.</p>
        <div className="sort-demo__links">
          <a className="text-link" href="https://github.com/Mahdiye/vibe-coding-lab">Code and AI workflow ↗</a>
          <a className="text-link" href="https://mahdiye.github.io/vibe-coding-lab/">Open standalone demo ↗</a>
        </div>
      </div>
      <div className="sort-demo__stage">
        <div className="reading-list" role="group" aria-label="Reading list demo" ref={panel} onKeyDown={event => {
          if (open && event.key === "Escape") choose(sort);
        }}>
          <div className="reading-list__header">
            <p>Reading list</p>
            <button type="button" className="reading-list__reset" onClick={() => choose(options[0])}
              disabled={sort === options[0]}><RotateCcw size={15} aria-hidden="true" />Reset</button>
          </div>
          <Button ref={trigger} className="sort-trigger" aria-expanded={open} aria-controls="sort-choices"
            onClick={() => setOpen(!open)}>
            <Direction size={18} aria-hidden="true" />
            <span>Sort by <strong>{sort.label}</strong></span>
            <ChevronDown size={17} aria-hidden="true" />
          </Button>
          <p className="sr-only" role="status">Sorted by {sort.label}. First story is {ordered[0].title}, ID {ordered[0].id}.</p>
          <ol ref={list} data-sort={sort.field} aria-label="Stories" className="stories">
            {ordered.map(story => (
              <li key={story.id}>
                <StoryCover cover={story.cover} />
                <div>
                  <strong>{story.title}</strong>
                  <div className="story-meta">
                    <span>#{story.id}</span><time dateTime={story.date}>{dateFormat.format(new Date(story.date))}</time>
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
    </section>
  );
}
