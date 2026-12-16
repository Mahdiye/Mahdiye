import { ProjectCover } from "@/components/project-media";
import { filterLabels, projectHref, projectLabel, type Project } from "@/lib/projects";

export function ProjectPreview({ project }: { project: Project }) {
  const titleId = `project-${project.slug}`;

  return (
    <article className="project-preview">
      <a href={projectHref(project.slug)} aria-labelledby={titleId} className="project-preview__link">
        <div className="project-preview__frame">
          <ProjectCover project={project} decorative />
          <span className="project-preview__lens" aria-hidden="true">↗</span>
        </div>
        <div className="project-preview__heading">
          <p className="project-category">{project.area}</p>
          <p className="project-format">{project.format}</p>
          <h3 id={titleId}>{projectLabel(project)}</h3>
        </div>
        <p className="project-preview__description">{project.description}</p>
        <p className="project-preview__role">{project.role}</p>
        <ul className="project-tags" aria-label="Project tags">
          {project.tags.map((tag) => <li key={tag}>{filterLabels.get(tag) ?? tag}</li>)}
        </ul>
      </a>
    </article>
  );
}
