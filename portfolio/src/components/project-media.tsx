import { useEffect, useRef } from "react";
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
        decoding="async"
      />
    </picture>
  );
}

export function ImageEvidence({ image }: { image: ProjectImage }) {
  return (
    <figure className="project-evidence">
      <div className="case-evidence__image">
        <ProjectPicture image={image} />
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

function JournalOperationsArtwork() {
  const cover = "/work-media/ekb-journal-operations-cover";

  return (
    <picture>
      <source media="(prefers-reduced-motion: reduce)" srcSet={publicAsset(`${cover}.webp`)} />
      <img src={publicAsset(`${cover}.gif`)} alt="" width={1600} height={1200} />
    </picture>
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

export function ProjectCover({ project, decorative = false }: { project: Project; decorative?: boolean }) {
  const artwork = typeof project.cover === "string" ? project.cover : undefined;

  return (
    <div className="project-cover" data-art={artwork ?? project.slug} aria-hidden={decorative || undefined}>
      {project.cover === "journal-operations" && <JournalOperationsArtwork />}
      {project.cover === "editorial" && <EditorialArtwork />}
      {typeof project.cover !== "string" && (
        <ProjectPicture image={project.cover} priority={project.featured} decorative={decorative} />
      )}
    </div>
  );
}

function CoverEvidence({ project }: { project: Project }) {
  if (project.cover === "journal-operations") return null;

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

export function VideoEvidence({ video, looping = false }: { video: ProjectVideo; looping?: boolean }) {
  const player = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = player.current;
    if (!looping || !element) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motion.matches) {
        element.pause();
      } else {
        void element.play().catch(() => {
          // Playback can still be started with the controls if autoplay is blocked.
        });
      }
    };

    syncPlayback();
    motion.addEventListener("change", syncPlayback);
    return () => motion.removeEventListener("change", syncPlayback);
  }, [looping]);

  return (
    <figure className="project-evidence">
      <video
        ref={player}
        controls
        playsInline
        loop={looping}
        muted={looping}
        preload="none"
        poster={publicAsset(video.poster)}
        aria-label={video.caption}
        className="project-video"
      >
        <source src={publicAsset(video.file)} type="video/mp4" />
        {video.captionsFile && <track kind="captions" src={publicAsset(video.captionsFile)} srcLang="en" label="English" />}
        <a href={publicAsset(video.file)}>Download the recording</a>
      </video>
      <figcaption className="evidence-caption">{video.caption}</figcaption>
      <details open={looping || undefined} className="video-transcript">
        <summary className={looping ? "text-sm font-semibold" : undefined}>Video transcript</summary>
        <p className={looping ? "text-sm leading-relaxed text-muted-foreground" : undefined}>{video.transcript}</p>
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
