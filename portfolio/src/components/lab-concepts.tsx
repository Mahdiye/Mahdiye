import { ArrowUpRight } from "lucide-react";
import { projectHref, sitePath } from "@/lib/site-path";
import { MobileSortDemo } from "./mobile-sort-demo";
import "./lab-concepts.css";

const studies = [
  { id: "publication-tracker", role: "Administrator", title: "Track delayed issues" },
  { id: "article-search", role: "Researcher", title: "Find and save articles" },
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
          <p>I used AI to help turn five design questions from my publishing work into interactive prototypes. Each one pairs a public EKB design with a new example using fictional data.</p>
          <a className="study-link" href={lab + "#sorting"}><span>01</span> Mobile sorting <ArrowUpRight size={16} aria-hidden="true" /></a>
          <p>On EKB’s Featured Journals page, the active tab shows how the list is sorted. On mobile, I kept the same information on the button. Try sorting by ID.</p>
          <a className="lab-original" href={projectHref("ekb-discovery")}>
            <img src={sitePath("/work-media/ekb-discovery-featured-480.webp")} width={480} height={334}
              alt="EKB journal cards with sorting tabs" loading="lazy" />
            <span>My EKB design<strong>Featured Journals <ArrowUpRight size={15} aria-hidden="true" /></strong></span>
          </a>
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
