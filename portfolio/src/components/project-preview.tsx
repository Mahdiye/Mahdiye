import { ArrowRight } from "lucide-react";
import { ProjectCover } from "@/components/project-media";
import { filterLabels, projectHref, projectLabel, type Project } from "@/lib/projects";

export function ProjectPreview({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <article className="project-preview">
      <div className="project-preview__frame">
        <ProjectCover project={project} decorative priority={priority} />
      </div>
      <div className="project-preview__content">
        <div className="project-preview__meta">
          <p className="project-format">{project.format}</p>
          <p className="project-category">{project.area}</p>
        </div>
        <h3><a href={projectHref(project.slug)} className="project-preview__link">{projectLabel(project)}</a></h3>
        <p className="project-preview__description">{project.finding.text}</p>
        <p className="project-preview__role">{project.role}</p>
      </div>
      <div className="project-preview__end">
        <ul className="project-tags" aria-label="Project tags">
          {project.tags.map((tag) => <li key={tag}>{filterLabels.get(tag) ?? tag}</li>)}
        </ul>
        <ArrowRight className="project-preview__arrow" size={20} aria-hidden="true" />
      </div>
    </article>
  );
}
