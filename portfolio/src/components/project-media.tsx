import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CsSystemCover } from "@/components/cs-system-evidence";
import { publicAsset, type Project, type ProjectImage, type ProjectVideo } from "@/lib/projects";

export function ProjectPicture({ image, priority = false, decorative = false }: {
  image: ProjectImage;
  priority?: boolean;
  decorative?: boolean;
}) {
  const sources = [480, 800, 1200, image.width]
    .filter((width, index, widths) => width <= image.width && widths.indexOf(width) === index)
    .map((width) => `${publicAsset(`/work-media/${image.file}-${width}.webp`)} ${width}w`)
    .join(", ");

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={sources}
        sizes={decorative ? "(min-width: 90rem) 720px, (min-width: 48rem) 51vw, 94vw" : "(min-width: 80rem) 1184px, 94vw"}
      />
      <img
        src={publicAsset(`/work-media/${image.file}-${image.width}.webp`)}
        alt={decorative ? "" : image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

export function ImageEvidence({ image, priority }: { image: ProjectImage; priority?: boolean }) {
  return (
    <figure className="project-evidence">
      <div className="case-evidence__image">
        <ProjectPicture image={image} priority={priority} />
      </div>
      <figcaption className="evidence-caption">
        {image.caption}{" "}
        <a href={publicAsset(`/work-media/${image.originalFile ?? `${image.file}-${image.width}.webp`}`)} className="text-link">
          Open full-size image<span className="sr-only">: {image.alt}</span>
        </a>
        {" · "}<a href={image.source} className="text-link">{image.sourceLabel ?? "View in Notion"}</a>
      </figcaption>
    </figure>
  );
}

function JournalOperationsArtwork({ priority }: { priority: boolean }) {
  return (
    <img src={publicAsset("/work-media/ekb-journal-operations-cover.webp")} alt="" width={1600} height={1200} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} decoding="async" />
  );
}

function EditorialArtwork() {
  return (
    <div className="editorial-art">
      <p>Editorial workspaces</p>
      <div>
        <span>Journal Admin</span>
        <span>Editor-in-Chief</span>
        <span>Technical Editor</span>
        <span>Page Designer</span>
      </div>
    </div>
  );
}

export function ProjectCover({ project, decorative = false, priority = false }: { project: Project; decorative?: boolean; priority?: boolean }) {
  const artwork = typeof project.cover === "string" ? project.cover : undefined;

  return (
    <div className="project-cover" data-art={artwork ?? project.slug} aria-hidden={decorative || undefined}>
      {project.cover === "journal-operations" && <JournalOperationsArtwork priority={priority} />}
      {project.cover === "editorial" && <EditorialArtwork />}
      {project.cover === "cs-tokens" && <CsSystemCover />}
      {typeof project.cover !== "string" && (
        <ProjectPicture image={project.cover} priority={priority} decorative={decorative} />
      )}
    </div>
  );
}

function CoverEvidence({ project }: { project: Project }) {
  if (project.cover === "journal-operations" || project.cover === "cs-tokens") return null;

  if (project.cover === "editorial") {
    return (
      <figure className="project-evidence">
        <ProjectCover project={project} />
        <figcaption className="evidence-caption">
          Roles I designed for within the editorial and journal administration project.
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="project-evidence">
      <ProjectCover project={project} />
      <figcaption className="evidence-caption">
        {project.cover.caption}{" "}
        <a href={project.cover.source} className="text-link">View the original</a>
      </figcaption>
    </figure>
  );
}

export function VideoEvidence({ video, transcriptOpen = false }: { video: ProjectVideo; transcriptOpen?: boolean }) {
  const player = useRef<HTMLVideoElement>(null);
  const userInteracted = useRef(false);
  const [enhanced, setEnhanced] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setEnhanced(true);
    const element = player.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Start each demo once, when it enters view. Never retry over a manual pause.
    const start = () => {
      if (!userInteracted.current) void element.play().catch(() => undefined);
    };
    if (!("IntersectionObserver" in window)) {
      start();
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      start();
    }, { threshold: 0.25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function togglePlayback() {
    const element = player.current;
    if (!element) return;
    userInteracted.current = true;
    if (element.paused) void element.play().catch(() => undefined);
    else element.pause();
  }

  return (
    <figure className="project-evidence">
      <div className="project-player">
        <video
          ref={player}
          controls={!enhanced || !!video.captionsFile}
          playsInline
          loop
          muted
          preload="none"
          poster={publicAsset(video.poster)}
          aria-label={video.caption}
          className="project-video"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setPlaying(false)}
        >
          <source src={publicAsset(video.file)} type="video/mp4" />
          {video.captionsFile && <track kind="captions" src={publicAsset(video.captionsFile)} srcLang="en" label="English" />}
          <a href={publicAsset(video.file)}>Download the recording</a>
        </video>
        {enhanced && !video.captionsFile && (
          <button type="button" className="project-player__toggle" onClick={togglePlayback} aria-label={`${playing ? "Pause" : "Play"} video: ${video.caption}`}>
            <span className="project-player__chip">
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {playing ? "Pause" : "Play"}
            </span>
          </button>
        )}
      </div>
      <figcaption className="evidence-caption">{video.caption}</figcaption>
      <details open={transcriptOpen || undefined} className="video-transcript">
        <summary className={transcriptOpen ? "text-sm font-semibold" : undefined}>Video transcript</summary>
        <p className={transcriptOpen ? "text-sm leading-relaxed text-muted-foreground" : undefined}>{video.transcript}</p>
      </details>
    </figure>
  );
}

export function ProjectEvidence({ project }: { project: Project }) {
  return (
    <>
      <CoverEvidence project={project} />
      {project.video && <VideoEvidence video={project.video} />}
    </>
  );
}
