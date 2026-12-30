import { Pause, Play } from "lucide-react";
import { useId, useEffect, useRef, useState } from "react";
import { publicAsset, type Project, type ProjectImage, type ProjectVideo } from "@/lib/projects";

function imagePath(image: ProjectImage, width = image.width) {
  const file = image.file.endsWith(".webp") ? image.file : `${image.file}-${width}.webp`;
  return publicAsset(`/work-media/${file}`);
}

export function ProjectPicture({ image, priority = false, decorative = false }: {
  image: ProjectImage;
  priority?: boolean;
  decorative?: boolean;
}) {
  const sources = image.file.endsWith(".webp") ? undefined : [480, 800, 1200, image.width]
    .filter((width, index, widths) => width <= image.width && widths.indexOf(width) === index)
    .map((width) => `${imagePath(image, width)} ${width}w`)
    .join(", ");

  return (
    <picture>
      {sources && <source
        type="image/webp"
        srcSet={sources}
        sizes={decorative || priority ? "(min-width: 90rem) 720px, (min-width: 48rem) 51vw, 94vw" : "(min-width: 80rem) 1184px, 94vw"}
      />}
      <img
        src={imagePath(image)}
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
        <a href={image.originalFile ? publicAsset(`/work-media/${image.originalFile}`) : imagePath(image)} className="text-link">
          Open full-size image<span className="sr-only">: {image.alt}</span>
        </a>
        {image.sourceLabel && <>{" · "}<a href={image.source} className="text-link">{image.sourceLabel}</a></>}
      </figcaption>
    </figure>
  );
}

export function ProjectCover({ project, decorative = false, priority = false }: { project: Project; decorative?: boolean; priority?: boolean }) {
  return (
    <div className="project-cover" data-art={project.slug} aria-hidden={decorative || undefined}>
      <ProjectPicture image={project.cover} priority={priority} decorative={decorative} />
    </div>
  );
}

export function VideoEvidence({ video, title, descriptionLabel }: { video: ProjectVideo; title?: string; descriptionLabel?: string }) {
  const descriptionId = useId();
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
      {title && <h3 className="video-heading">{title}</h3>}
      <div className="project-player">
        <video
          ref={player}
          controls={!enhanced || !!video.captionsFile}
          playsInline
          loop
          muted
          preload="none"
          poster={publicAsset(video.poster)}
          aria-label={title ?? video.caption}
          aria-describedby={descriptionId}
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
          <button type="button" className="project-player__toggle" onClick={togglePlayback} aria-label={`${playing ? "Pause" : "Play"} video: ${title ?? video.caption}`}>
            <span className="project-player__chip">
              {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {playing ? "Pause" : "Play"}
            </span>
          </button>
        )}
      </div>
      <figcaption className="evidence-caption">{video.caption}</figcaption>
      <details className="video-transcript">
        <summary>{descriptionLabel ?? "Video transcript"}</summary>
        <p id={descriptionId}>{video.transcript}</p>
      </details>
    </figure>
  );
}
