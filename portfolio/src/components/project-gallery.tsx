import { useRef, useState } from "react";
import { Expand, X } from "lucide-react";
import { sitePath } from "@/lib/site-path";

const galleries: Record<string, { label: string; file: string; alt: string }[]> = {
  "ekb-super-admin": [
    { label: "Journal list", file: "ekb-super-admin/journal-list-quick-view", alt: "Journal directory with the selected journal’s Quick View" },
    { label: "Record", file: "ekb-super-admin/journal-details", alt: "Journal record with subjects, publisher, settings and permissions" },
    { label: "Overview", file: "ekb-journal-operations-cover", alt: "Publishing dashboard illustration with submission stages and items needing attention" },
  ],
  scinito: [
    { label: "Search", file: "scinito/cover-1200", alt: "Field selector and source preview from two SCiNiTO design explorations" },
    { label: "Mobile result", file: "scinito/mobile.png", alt: "Paper result on mobile with more authors available on demand" },
    { label: "AI reference", file: "scinito/source.png", alt: "Numbered source preview inside an AI response" },
  ],
  "ai-powered-adaptive-learning": [
    { label: "Concept", file: "ai-topic-explorer-1600", alt: "AI Topic Explorer concept with four starting topics" },
    { label: "Live MVP", file: "adaptive-learning/heatmap-1500", alt: "Desktop click heatmap from the Persian MVP" },
    { label: "Iteration", file: "adaptive-learning/welcome-1776", alt: "Revised onboarding designs for the first session" },
  ],
};

export function ProjectGallery({ slug, name }: { slug: string; name: string }) {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const images = galleries[slug];
  const { file, alt, label } = images[index];
  const src = sitePath("/work-media/" + (file.endsWith(".png") ? file : file + ".webp"));
  return (
    <div className="gallery" data-project={slug}>
      <button className="gallery-art" type="button" onClick={() => modal.current?.showModal()}
        aria-label={"Enlarge " + alt} aria-haspopup="dialog" data-shot={label}>
        <span>
          {slug === "scinito" && label === "Search" ? (
            <>
              <img src={sitePath("/work-media/scinito/scope.png")} alt={alt} loading="lazy" />
              <img src={sitePath("/work-media/scinito/source.png")} alt="" loading="lazy" />
            </>
          ) : <img src={src} alt={alt} loading={slug === "ekb-super-admin" ? "eager" : "lazy"} />}
        </span>
        <Expand size={32} aria-hidden="true" />
      </button>
      <div className="gallery-options" role="group" aria-label={name + " images"}>
        {images.map(({ label }, i) => (
          <button key={label} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{label}</button>
        ))}
      </div>
      <dialog ref={modal} aria-label={name + " preview"} onClick={e => { if (e.target === modal.current) modal.current.close(); }}>
        <div>
          <a href={src} target="_blank" rel="noopener">Original size ↗</a>
          <button type="button" onClick={() => modal.current?.close()}>Close <X size={16} aria-hidden="true" /></button>
        </div>
        <img src={src} alt={alt} loading="lazy" />
      </dialog>
    </div>
  );
}

export const hasGallery = (slug: string) => Object.hasOwn(galleries, slug);
