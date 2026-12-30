import { ArrowUpRight } from "lucide-react";
import { sitePath } from "@/lib/site-path";

const concepts = [
  { id: "ai-review", title: "Review an AI draft", detail: "Check a gallery guide against its source and correct the closing time before approval." },
  { id: "team-access", title: "Change team access", detail: "Select three people, see why only two roles change and undo the update." },
  { id: "contrast", title: "Test button colors", detail: "Check the contrast of a label, improve it and copy the color tokens as CSS." },
  { id: "cinema", title: "Find seats together", detail: "Try booking for a group that won’t fit on one side of the aisle." },
];

export function LabConcepts() {
  return (
    <section className="shell lab-concepts" aria-labelledby="concepts-title">
      <h2 id="concepts-title" className="section-title">Four more interactions to try</h2>
      <p>I built these concepts with AI assistance using fictional scenarios. Each example includes the code and tests.</p>
      <ul>
        {concepts.map(({ id, title, detail }) => (
          <li key={id}>
            <a href={`https://mahdiye.github.io/vibe-coding-lab/#${id}`}>
              <img loading="lazy" src={sitePath(`/lab/${id}.png`)} width={601} height={661} alt="" />
              <h3>{title}<ArrowUpRight size={18} aria-hidden="true" /></h3>
              <p>{detail}</p>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
