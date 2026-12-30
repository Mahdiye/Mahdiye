import { useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { scinito, scinitoUrl } from "@/lib/scinito";
import { sitePath } from "@/lib/site-path";
import "./scinito.css";

const figures = {
  result: [873, 184, "Result with paper title, venue, author, year, access indicators and citations"],
  scope: [575, 343, "The field selector offers All, Keyword, Title, Abstract and Author"],
  advanced: [567, 460, "Advanced search with multiple conditions and a choice of AND, NOT or OR"],
  mobile: [350, 410, "A narrow result card with a More control for additional authors"],
  source: [360, 284, "Numbered reference preview with the title, venue, author and year"],
  mode: [676, 134, "Quick and Deep choices next to Filter and Add Source"],
  steps: [949, 112, "A completion summary with a Show Steps control"],
  recovery: [869, 491, "Two options after a failed lookup, find similar papers or search again"],
} as const;

function Detail({ name }: { name: keyof typeof figures }) {
  const [width, height, alt] = figures[name];
  return <img src={sitePath("/work-media/scinito/" + name + ".png")} width={width} height={height}
    loading={name === "result" ? "eager" : "lazy"} alt={alt} />;
}

function QueryExamples() {
  const [view, setView] = useState<"scope" | "advanced">("scope");
  return (
    <figure>
      <div className="gallery-options" role="group" aria-label="Search examples">
        <button type="button" aria-pressed={view === "scope"} onClick={() => setView("scope")}>Field selector</button>
        <button type="button" aria-pressed={view === "advanced"} onClick={() => setView("advanced")}>Advanced search</button>
      </div>
      <div className="sci-art sci-query"><Detail name={view} /></div>
      <figcaption aria-live="polite">{view === "scope" ? "Choosing which part of the record to search." : "Combining conditions in the advanced search concept."}</figcaption>
    </figure>
  );
}

export default function ScinitoPage() {
  return (
    <article className="shell sci-case">
      <nav className="sci-nav" aria-label="Case study">
        <a href={sitePath("/#work")}><ArrowLeft size={16} aria-hidden="true" /> Selected work</a>
        <a href="#query">Search</a><a href="#sources">AI sources</a><a href="#deep">Deep Research</a>
      </nav>
      <div className="sci-intro">
        <p className="sci-label">{scinito.name} · {scinito.area}</p>
        <h1>{scinito.title}</h1>
        <p>{scinito.description}</p>
        <a className="sci-product" href={scinitoUrl} target="_blank" rel="noopener noreferrer">
          Open SCiNiTO <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <figure>
        <div className="sci-art sci-result"><Detail name="result" /></div>
        <figcaption>Search result detail from the design file. Examples use sample data and may differ from the live product.</figcaption>
      </figure>
      <div className="sci-role">
        <strong>{scinito.role}</strong>
        <p>{scinito.collaboration}</p>
      </div>
      <section id="query">
        <div>
          <p className="sci-label">Smart Search</p>
          <h2>Where should a term match?</h2>
          <p>One participant wanted to find papers with a particular word in the title. They couldn’t tell how to limit the search to that field.</p>
          <p>We placed a field selector beside the search term. A researcher could choose Title or Abstract there. For a question with several conditions, Advanced Search offered AND, OR and NOT.</p>
        </div>
        <QueryExamples />
      </section>
      <section>
        <div>
          <p className="sci-label">Result cards</p>
          <h2>What earns space on a small screen?</h2>
          <p>We kept the paper title, publication year and access indicators near the top. Authors, publication details and citation counts followed. Longer lists could continue behind More.</p>
          <p>That choice has a cost. An author’s name can help someone recognize a paper, but a long list of names pushes the next result farther down the screen.</p>
          <p>I’d test when people expand the list and whether they miss a relevant author while scanning.</p>
        </div>
        <figure>
          <div className="sci-art sci-compact"><Detail name="mobile" /></div>
          <figcaption>On mobile, additional names are available on demand.</figcaption>
        </figure>
      </section>
      <section id="sources">
        <div>
          <p className="sci-label">AI answer · Inline references</p>
          <h2>Who’s behind this source?</h2>
          <p>Another interview note pointed out that the AI cards lacked author or publisher information. That’s a problem when the person reading an answer wants to check its sources.</p>
          <p>In the design, a numbered reference opens a compact preview with the paper title, venue, author and year. The reader can inspect a source while the answer stays in view.</p>
          <p>A preview helps identify a paper. To assess whether it supports a claim, the reader still needs to check the relevant passage.</p>
        </div>
        <figure>
          <div className="sci-art sci-compact"><Detail name="source" /></div>
          <figcaption>Close-up of a numbered reference in the AI answer.</figcaption>
        </figure>
      </section>
      <section id="deep">
        <div>
          <p className="sci-label">Deep Research</p>
          <h2>What happened behind the answer?</h2>
          <p>We explored two moments when a reader might want more control. Before asking a question, they could choose Quick or Deep, filter the search or add a source. After a deep search, they could open Show Steps to inspect the process.</p>
          <p>I’d test whether the labels set clear expectations about scope and waiting time.</p>
        </div>
        <figure>
          <div className="sci-art"><Detail name="mode" /><Detail name="steps" /></div>
          <figcaption>Two states from the Figma file. The time and paper count are placeholder values.</figcaption>
        </figure>
      </section>
      <section>
        <div>
          <p className="sci-label">Recovery</p>
          <h2>When the paper won’t open</h2>
          <p>A missing DOI and a record that’s still processing can lead to the same empty result. The design leaves both possibilities open.</p>
          <p>Someone looking for a specific paper can try the title or author. Someone exploring a topic can ask for related research. Those are two different goals, even when the search failed in the same place.</p>
        </div>
        <figure>
          <div className="sci-art"><Detail name="recovery" /></div>
          <figcaption>Two recovery paths from the unavailable-article design.</figcaption>
        </figure>
      </section>
      <div className="sci-test">
        <p className="sci-label">What I’d test next</p>
        <h2>Can someone check the claim?</h2>
        <p>I’d give researchers a short AI answer and ask them to decide which paper to open, then point to the passage that supports the claim. I’d watch for two different problems. Did they pick the wrong paper, or did they find the right paper and still struggle to verify the answer?</p>
        <p>Evidence available · Interview notes and design explorations. Release status and post-launch results are unconfirmed.</p>
      </div>
      <a href={sitePath("/#work")} className="sci-back"><ArrowLeft size={16} aria-hidden="true" /> Back to selected work</a>
    </article>
  );
}
