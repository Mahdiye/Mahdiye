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

function LearningLoopArtwork() {
  return (
    <div className="learning-art">
      <p>Lernito</p>
      <strong>Adaptive learning</strong>
      <ol aria-label="Learning workflow">
        <li>Learn</li>
        <li>Practice</li>
        <li>Progress</li>
      </ol>
    </div>
  );
}

export function ProjectCover({ project, decorative = false }: { project: Project; decorative?: boolean }) {
  const artwork = typeof project.cover === "string" ? project.cover : undefined;

  return (
    <div className="project-cover" data-art={artwork ?? project.slug} aria-hidden={decorative || undefined}>
      {project.cover === "journal-operations" && <JournalOperationsArtwork />}
      {project.cover === "editorial" && <EditorialArtwork />}
      {project.cover === "learning-loop" && <LearningLoopArtwork />}
      {typeof project.cover !== "string" && (
        <ProjectPicture image={project.cover} priority={project.featured} decorative={decorative} />
      )}
    </div>
  );
}

function CoverEvidence({ project }: { project: Project }) {
  if (project.cover === "journal-operations") return null;

  if (project.cover === "editorial" || project.cover === "learning-loop") {
    return (
      <figure className="project-evidence">
        <ProjectCover project={project} />
        <figcaption className="evidence-caption">
          {project.cover === "editorial"
            ? "Roles I designed for within the editorial and journal administration project."
            : "The proposed navigation groups tools around the learner’s goals. Progress leads back to what to study next."}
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

function VideoEvidence({ video }: { video: ProjectVideo }) {
  return (
    <figure className="project-evidence">
      <video
        controls
        playsInline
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
      <details className="video-transcript">
        <summary>Video transcript</summary>
        <p>{video.transcript}</p>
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
