import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projectHref, sitePath } from "@/lib/site-path";
import { MobileSortDemo } from "./mobile-sort-demo";
import "./lab-concepts.css";

const studies = [
  {
    id: "sorting", title: "Mobile sorting", role: "Editor",
    text: "On EKB’s Featured Journals page, the active tab shows how the list is sorted. Here, the mobile button keeps that information visible. Try sorting by ID.",
    link: "See manuscript sorting in the Lab",
  },
  {
    id: "publication-tracker", title: "Track delayed issues", role: "Super Admin",
    text: "A journal can be active and still be late. Quick View shows the expected issue period beside the list so an administrator can check the schedule without opening the full record.",
    alt: "Journal list with a delayed issue and the selected journal’s publishing schedule in Quick View.",
  },
  {
    id: "article-search", title: "Explore matched articles", role: "Researcher",
    text: "After narrowing a search by keyword, readers can compare titles, authors and abstracts without losing sight of the active filter.",
    alt: "Product Design selected as a keyword alongside two matching articles.",
  },
  {
    id: "last-comment", title: "Keep the last comment in view", role: "Editor-in-Chief",
    text: "The old field mixed internal notes and messages to authors. I kept the last comment visible above a blank message without assuming who received it.",
    alt: "A saved comment above an empty Comments to Author field.",
  },
  {
    id: "similarity-check", title: "Verify the file before resending", role: "Journal administrator",
    text: "Each new submission uses another similarity check. Showing the filename in the confirmation gives the administrator a chance to catch the wrong revision.",
    alt: "Confirmation showing the revision filename before another similarity check is sent.",
  },
];
const lab = "https://mahdiye.github.io/vibe-coding-lab/";
const number = (n: number) => String(n).padStart(2, "0");

export function LabConcepts() {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDivElement>(null);
  const study = studies[index];

  useEffect(() => {
    const requested = new URLSearchParams(location.search).get("study");
    const match = studies.findIndex(({ id }) => id === requested);
    if (match >= 0) setIndex(match);
  }, []);

  function choose(i: number) {
    setIndex(i);
    if (window.matchMedia("(max-width: 55rem)").matches) {
      viewer.current?.scrollIntoView({ block: "start" });
      viewer.current?.querySelector("button")?.focus({ preventScroll: true });
    }
  }

  const move = (step: number) => setIndex((i) => (i + step + studies.length) % studies.length);

  return (
    <section className="shell journal-lab" id="vibe-coding" aria-labelledby="lab-title" tabIndex={-1}>
      <div className="lab-mast">
        <span>Vibe Coding Lab</span>
        <a href="https://github.com/Mahdiye/vibe-coding-lab">Code and tests <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <div className="lab-lead">
        <div className="lab-copy">
          <h2 className="section-title" id="lab-title">Journal studies</h2>
          <p>I used AI to explore five design questions from my publishing work. Try sorting the journal list, then browse four design previews with sample data.</p>
          <ol className="study-index" aria-label="Choose a study">
            {studies.map(({ id, title }, i) => (
              <li key={id}>
                <button type="button" aria-pressed={i === index} onClick={() => choose(i)} aria-controls="lab-preview">
                  <span>{number(i + 1)}</span>{title}
                  {i === index && <ArrowRight size={17} aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className="lab-viewer" ref={viewer}>
          <div className="study-pager">
            <button type="button" onClick={() => move(-1)} aria-controls="lab-preview"><ArrowLeft size={17} aria-hidden="true" />Previous</button>
            <span>{number(index + 1)} / {number(studies.length)}</span>
            <button type="button" onClick={() => move(1)} aria-controls="lab-preview">Next<ArrowRight size={17} aria-hidden="true" /></button>
          </div>
          <div id="lab-preview">
            <div className="study-intro" aria-live="polite" aria-atomic="true">
              <span className="sr-only">Study {index + 1} of {studies.length}.</span>
              <h3>{study.title}</h3>
              <p>{study.text}</p>
            </div>
            <div hidden={index !== 0}><MobileSortDemo /></div>
            {study.alt && (
              <a className="study-screen" href={lab + "#" + study.id} aria-label={`Open ${study.title} in the Lab`}>
                <img src={sitePath(`/lab/studies/${study.id}.png`)} alt={study.alt} />
              </a>
            )}
            <div className="study-links">
              <a href={lab + "#" + study.id}>{study.link ?? "Open study"} <ArrowUpRight size={16} aria-hidden="true" /></a>
              {index === 0 && <a href={projectHref("ekb-discovery")}>Featured Journals <ArrowRight size={16} aria-hidden="true" /></a>}
              {index !== 0 && <span>{study.role} · Design preview</span>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
