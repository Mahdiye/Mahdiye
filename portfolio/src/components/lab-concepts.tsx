import { ArrowUpRight } from "lucide-react";
import { MobileSortDemo } from "./mobile-sort-demo";
import "./lab-concepts.css";

const studies = [
  { id: "publication-tracker", role: "Administrator", title: "Spot overdue issues" },
  { id: "article-search", role: "Researcher", title: "Shortlist articles" },
  { id: "peer-review", role: "Editor", title: "Select peer reviewers" },
  { id: "journal-fit", role: "Author", title: "Compare journal requirements" },
];

const lab = "https://mahdiye.github.io/vibe-coding-lab/";

export function LabConcepts() {
  return (
    <section className="shell journal-lab" id="vibe-coding" aria-labelledby="lab-title" tabIndex={-1}>
      <div className="lab-mast">
        <span>Vibe Coding Lab</span>
        <a href="https://github.com/Mahdiye/vibe-coding-lab">Code and tests <ArrowUpRight size={16} aria-hidden="true" /></a>
      </div>
      <div className="lab-lead">
        <div className="lab-copy">
          <h2 id="lab-title">Journal studies</h2>
          <p>I used AI to help build five prototypes around decisions I’ve worked on in academic publishing. The journals, articles and people are fictional.</p>
          <a className="study-link" href={lab + "#sorting"}><span>01</span> Mobile sorting <ArrowUpRight size={16} aria-hidden="true" /></a>
          <p>When a table becomes a mobile list, the column headers disappear. I kept the sort order on the button. Try sorting by ID to see where #9 lands.</p>
        </div>
        <MobileSortDemo />
      </div>
      <ul className="study-index" aria-label="More journal studies">
        {studies.map(({ id, title, role }, i) => (
          <li key={id}>
            <a href={lab + "#" + id}>
              <span>0{i+2}</span>
              <strong>{title}</strong>
              <small>{role}</small>
              <ArrowUpRight size={19} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
